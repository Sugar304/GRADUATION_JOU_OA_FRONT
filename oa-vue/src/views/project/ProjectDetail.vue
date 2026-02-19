<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project' }">
          <div style="font-weight: bolder; color: black">项目管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project/detail' }">
          <div style="font-weight: bolder; color: #41b883">项目详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-container class="content-detail" style="display: flex; flex-direction: column; flex: 1">
      <el-row style="padding-left: 10px; padding-bottom: 10px; width: 100%; height: 42px; align-items: center">
        <span style="font-weight: bold; min-width: 80px; text-align: center; color: black">{{
            form.projectName
          }}
        </span>
        <el-icon color="black">
          <ArrowRight/>
        </el-icon>
        <el-select
            placeholder="请选择版本"
            style="width: 200px"
            v-model="divisionId"
            @change="selectChange(divisionId)"
            :disabled="divisionOptions.length === 1"
        >
          <el-option
              v-for="item in divisionOptions"
              :key="item.divisionId"
              :label="item.divisionName"
              :value="item.divisionId"
          >
          </el-option>
          <!--          <template #header>
                      <el-button
                          style="width: 80px; height: 20px; font-size: 12px"
                          type="primary"
                          @click=""
                      >新建分支
                      </el-button>
                    </template>-->
        </el-select>
<!--        <el-button style="margin-left: 10px"-->
<!--                   @click="newDivision()"-->
<!--        >创建分支-->
<!--        </el-button>-->
        <el-button style="margin-left: 10px"
                   @click="showUnimplementedDialog()"
        >创建分支
        </el-button>
      </el-row>
      <el-tabs
          v-model="activeTab"
          type="border-card"
          tab-position="left"
      >
        <el-tab-pane label="项目信息" name="info">
          <ProjectInfo :form="form" :enable="false" @getData="getData"></ProjectInfo>
        </el-tab-pane>
        <el-tab-pane label="项目评估" name="evaluation" style="color: #41b883;">
            <ProjectEvaluation  :divisionId="divisionId"  :divisionStatus="form.division.divisionStatus" :evaluationId="form.division.evaluateId" :active-tab="activeTab" @getData="getData"/>
<!--            <EvaluateProject :divisionId="divisionId" @getData="getData"/>-->
        </el-tab-pane>
        <el-tab-pane label="项目成员" name="member" style="color: #41b883;">
          <ProjectMember :divisionId="divisionId" :active-tab="activeTab"></ProjectMember>
        </el-tab-pane>
        <el-tab-pane label="项目考勤" name="attendance" style="color: #41b883;">
          <ProjectAttendance :divisionId="divisionId" :divisionStatus="form.division.divisionStatus" :active-tab="activeTab"></ProjectAttendance>
        </el-tab-pane>
        <el-tab-pane label="项目进展" name="summary" style="color: #41b883;">
          <ProjectSummary :divisionId="divisionId" :active-tab="activeTab"></ProjectSummary>
        </el-tab-pane>

        <el-tab-pane label="项目文档" name="document" style="height: 100%">
          <ProjectDocumentList :divisionId="divisionId" :active-tab="activeTab" ></ProjectDocumentList>
        </el-tab-pane>
        <el-tab-pane label="飞书文档" name="feishuDocument" style="height: 100%">
          <ProjectFeishuDocument :divisionId="divisionId" :active-tab="activeTab"></ProjectFeishuDocument>
        </el-tab-pane>
      </el-tabs>
    </el-container>
  </el-col>
  <!-- AI小助手 -->
  <AiAssistant :projectId="divisionId" />
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {ArrowRight} from "@element-plus/icons-vue";
import {getDivisionsByDivision, infoProject} from "@/api/ProjectApi";
import ProjectInfo from "./components/ProjectInfo.vue";
import ProjectEvaluation from "./components/ProjectEvaluation.vue"
import ProjectAttendance from "@/views/project/components/ProjectAttendance.vue";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import ProjectSummary from "@/views/project/components/ProjectSummary.vue";
import CommonUtil from "@/utils/CommonUtil";
import ProjectDocumentList from "@/views/project/components/ProjectDocumentList.vue";
import ProjectMember from "@/views/project/components/ProjectMember.vue";
import { showUnimplementedDialog } from '@/utils/AirDialog';
import ProjectFeishuDocument from "@/views/project/components/ProjectFeishuDocument.vue";
import AiAssistant from "@/views/project/components/AiAssistant.vue"


const $router = useRouter();

const activeTab = ref<string>("info");

const divisionId = ref<string>($router.currentRoute.value.params.projectId as string);

const form = ref<ProjectInfoEntity>({
  projectId: '',
  projectSerial: '',
  projectName: '',
  lobId: '',
  divisionNum: 0,
  division: {
    divisionId: '',
    divisionName: '',
    divisionManager: 0,
    deptId: '',
    customerId: '',
    tmpId: '',
    platform: [],
    osProgram: '',
    oh: '',
    evaluateId:'',
    exposure: 0,
    delivery: 0,
    nre: 0,
    totalWorkLoad: 0,
    currentWorkLoad: 0,
    startTime: null,
    endTime: null,
    archive: false,
    createdTime: null,
    createdUser:{},
    updateTime: null,
    divisionType: 0,
    divisionStatus: 0,
    summary: {
      summaryId: '',
      summary: '',
      delivery: 0,
      exposure: false,
      exposureType: [],
      exposureLevel: 0,
      exposureStatement: '',
      solution: '',
      createdTime: (new Date()).toUTCString()
    },
    brief: '',
    contractStatus: 0,
    contractType: 0,
    paymentProgress: 0,
    sale: '',
    // 加权工作量阈值（加权人月）
    presetWorkLoad: 0,
    enableConvert: false,
    presetTmp: '',
    platformWorkLoad: 0,
    rawInvest: 0
  }
});

const divisionOptions = ref<
    {
      divisionId: string;
      divisionName: string
    }[]
>([])

function selectChange(value: any) {
  divisionId.value = value as string
  getData();
}

function newDivision(){

}

function getData() {
  if (divisionId.value != null) {
    getDivisionsByDivision(divisionId.value).then((res) => {
      if (res.code == 200) {
        divisionOptions.value = res.list;
        console.log(divisionOptions.value)
      }
    })
    infoProject(divisionId.value).then((res) => {
      if (res.code == 200) {
        console.log(res.project)
        form.value = {
          ...form.value, // 保留现有的响应式状态
          ...res.project, // 合并新数据
        };
        // form.value = res.project
        form.value.division.startTime = res.project.division.startTime ? CommonUtil.transferUTCDate(res.project.division.startTime) : null
        form.value.division.endTime = res.project.division.startTime ? CommonUtil.transferUTCDate(res.project.division.endTime) : null
        console.log(form.value)
      }
    });
  }
}

// 监听 URL Hash 变化
const updateTab = () => {
  activeTab.value = window.location.hash.replace("#", "") || "info";
};

watch(activeTab, (newTab: string) => {
  window.location.hash = newTab;
});

onMounted(() => {
  getData();
  updateTab();
  window.addEventListener("hashchange", updateTab);
});
</script>

<style scoped lang="scss">

.container {
  .content-fixed {
    width: 100%;
    height: 36px;
    padding-right: 12px;
    padding-left: 12px;
    padding-top: 12px;
    background-color: #ffffff;

    .text-title {
      font-size: 16px;
      font-weight: bolder;
      color: #000000;
      text-align: start;
      width: 100%;

      .text-content {
        font-size: 15px;
        margin-left: 5px;
        font-weight: bold;
        text-align: start;
      }
    }
  }
  .content-detail {
    width: 100%;
    height: calc(100% - 36px);
    display: flex;
    flex-direction: column;

    .el-tabs {
      display: flex;
      width: 100%;
      height: 0;
      flex: 1
    }

    :deep(.el-tabs__content) {
      //width: 500px;
      width: calc(100% - 106.52px);
      height: calc(100%) !important;
      display: flex;
      flex-direction: column;
    }

    :deep(.el-tab-pane) {
      width: 100%;
      height: 100%;
      overflow-y: auto;
    }
  }
}

.el-card {
  border-radius: 10px; /* 卡片圆角 */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); /* 添加阴影 */
  overflow: hidden; /* 确保内容不会超出卡片边界 */
}

.el-form {
  width: 100%;
  max-width: 800px; /* 限制表单的最大宽度 */
  margin: 0 auto; /* 水平居中 */
  .div {
    .el-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-around;
    }
  }
}

.vertical-tabs {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.vertical-tabs .el-tabs--left {
  height: 100%;
}

.vertical-tabs .el-tabs--left .el-tab-pane__content {
  height: calc(100% - 40px); /* 减去标签的高度 */
  overflow-y: auto; /* 允许内容垂直滚动 */
}

/* 确保 .el-tabs 内的元素不限制高度 */
.vertical-tabs .el-tabs__content {
  height: 100%;
}
</style>
