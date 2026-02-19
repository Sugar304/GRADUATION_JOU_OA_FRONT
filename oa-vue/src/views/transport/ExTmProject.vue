<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/tmp' }">
          <div style="font-weight: bolder; color: black">运管项目管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/transport/ExTmProject/detail' }">
          <div style="font-weight: bolder; color: #41b883">项目详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-container class="content-detail" style="display: flex; flex-direction: column; flex: 1">
      <el-row style="padding-left: 10px; padding-bottom: 10px; width: 100%; height: 42px; align-items: center">
        <span style="font-weight: bold; min-width: 80px; text-align: center; color: black">{{
            form.tmpName
          }}
        </span>
      </el-row>
      <ExTmProjectInfo :form="form" @getData="getData"></ExTmProjectInfo>
<!--      <el-tabs-->
<!--          v-model="activeTab"-->
<!--          type="border-card"-->
<!--          tab-position="left"-->
<!--      >-->
<!--        <el-tab-pane label="项目信息" name="info">-->
<!--          <ExTmProjectInfo :form="form" @getData="getData"></ExTmProjectInfo>-->
<!--        </el-tab-pane>-->
<!--        <el-tab-pane label="项目评估" name="evaluation" style="color: #41b883;">-->
<!--          <ExTmProjectInfo :form="form" @getData="getData"></ExTmProjectInfo>/-->
<!--        </el-tab-pane>-->
<!--        <el-tab-pane label="项目考勤" name="attendance" style="color: #41b883;">-->
<!--&lt;!&ndash;          <ProjectAttendance :divisionId="tmpId" :divisionStatus="form.division.divisionStatus" :active-tab="activeTab"></ProjectAttendance>&ndash;&gt;-->
<!--        </el-tab-pane>-->
<!--        <el-tab-pane label="项目统计" name="summary" style="color: #41b883;">-->
<!--          <ProjectSummary :divisionId="tmpId" :active-tab="activeTab"></ProjectSummary>-->
<!--        </el-tab-pane>-->

<!--        &lt;!&ndash; 更多标签页 &ndash;&gt;-->
<!--      </el-tabs>-->
    </el-container>
  </el-col>
</template>

<script setup lang="ts">
import {onMounted, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {ArrowRight} from "@element-plus/icons-vue";
import {infoExTmProject} from "@/api/ExTmProjectApi";
import ExTmProjectEntity from "@/model/entity/ExTmProjectEntity";
import ExTmProjectInfo from "@/views/transport/ExTmProjectInfo.vue";
import {json} from "node:stream/consumers";


const $router = useRouter();

const activeTab = ref<string>("info");

const tmpId = ref<string>($router.currentRoute.value.params.tmpId as string);

const form = ref<ExTmProjectEntity>({
  tmpId: '',
  lob: {
    lobId: '0',
    lobSerial: '',
    lobName: '',
    lobDirection: '',
  },
  sale: {
    userId: '',
    username: '',
    realName: '',
  },
  customer: {
    customerId: '',
    customerName: '',
  },
  tmpSerial: '',
  tmpName: '',
  projectType: {
    projectType: 0,
    projectTypeName: ''
  },
  projectManager: {
    userId: '',
    username: '',
    realName: '',
  },
  startTime: new Date(),
  endTime: new Date(),
  projectStatus: '',
  amount: 0,
  manpower: 0,
  personMonth: 0,
  personMonthUnit: 0,
  manpowerCost: 0,
  procureCost: 0,
  impleCost: 0,
  subcontractCost: 0,
  division:0,
  createdUser:'',
  createdTime:''
});

function getData() {
  if (tmpId.value != null) {
    infoExTmProject(tmpId.value).then((res) => {
      if (res.code == 200) {
        form.value = {
          ...form.value, // 保留现有的响应式状态
          ...Object.entries(res.project).reduce((acc, [key, value]) => {
            if (value !== null) {
              acc[key] = value;
            }
            return acc;
          }, {})
        }
      }
    });
  }
}
function getStartTime() {


  // 检查 startTime 和 endTime 是否存在且不相等
  if (form.value.startTime !== form.value.endTime) {
    // 将 startTime 字符串转换为 Date 对象
    const startTime = new Date(form.value.startTime);

    // 验证 startTime 是否有效
    if (isNaN(startTime.getTime())) {
      console.error('Invalid start time format');
      return;
    }
    // 创建一个新的 Date 对象并增加8小时
    const adjustedStartTime = new Date(startTime);
    adjustedStartTime.setHours(adjustedStartTime.getHours() + 8);
    form.value.startTime= adjustedStartTime;
  }
}

function getEndTime() {
  // 检查 endTime 是否存在且不等于 startTime
  if (form.value.endTime && form.value.startTime !== form.value.endTime) {
    // 将 endTime 字符串转换为 Date 对象
    let endTime = new Date(form.value.endTime);

    // 验证 endTime 是否有效
    if (isNaN(endTime.getTime())) {
      console.error('Invalid end time format');
      return;
    }

    // 创建一个新的 Date 对象并增加8小时
    const adjustedEndTime = new Date(endTime);
    adjustedEndTime.setHours(adjustedEndTime.getHours() + 8);

    // 更新表单中的 endTime
    form.value.endTime = adjustedEndTime;
  }
}

watch(() => form.value, () => {
getEndTime()
  getStartTime()
}, {
  immediate: true
})
onMounted(() => {
  getData();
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
      flex-direction: row;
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