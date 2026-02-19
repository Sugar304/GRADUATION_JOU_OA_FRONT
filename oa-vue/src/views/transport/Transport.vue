<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/transport' }">
          <div style="font-weight: bolder; color: #41b883">人力视图</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <div class="content">
      <!-- 搜索筛选 -->
      <el-form
          :inline="true"
          style="height: 32px; display: flex; justify-content: space-between; align-items: start; flex-direction: row; margin-top: 12px"
          @submit.native.prevent
      >
        <div style="height: 100%">
          <div style="display: inline; justify-content: start; width: 100%; height: 100%">
<!--            <el-form-item label="运管项目" style="width: 200px">-->
<!--              <el-input-->
<!--                  size="large"-->
<!--                  v-model="searchName"-->
<!--                  placeholder="输入项目名"-->
<!--                  clearable-->
<!--                  style="width: 100%;"-->
<!--                  @clear="clearSearch"-->
<!--                  @keyup.enter="getData()"-->
<!--              ></el-input>-->
<!--            </el-form-item>-->

<!--            <el-form-item label="OA项目" style="width: 300px">-->
<!--              <el-input-->
<!--                  size="large"-->
<!--                  v-model="searchName"-->
<!--                  placeholder="输入项目名"-->
<!--                  clearable-->
<!--                  style="width: 100%"-->
<!--                  @clear="clearSearch"-->
<!--                  @keyup.enter="getData()"-->
<!--              ></el-input>-->
<!--            </el-form-item>-->

<!--            <el-form-item label="用户" style="width: 200px">-->
<!--              <el-input-->
<!--                  size="large"-->
<!--                  v-model="searchName"-->
<!--                  placeholder="输入项目名"-->
<!--                  clearable-->
<!--                  style="width: 100%"-->
<!--                  @clear="clearSearch"-->
<!--                  @keyup.enter="getData()"-->
<!--              ></el-input>-->
<!--            </el-form-item>-->

            <el-form-item label="日期" style="width: 200px">
              <el-date-picker
                  v-model="date"
                  type="month"
                  placeholder="选择日期"
                  style="width: 100%;"
              />
            </el-form-item>
            <el-form-item style="width: 100px">
              <el-button
                  type="primary"
                  icon="Search"
                  @click="getData()"
                  style="width: 100%;"
              >搜索
              </el-button>
            </el-form-item>

            <el-form-item>
              <el-button type="warning" @click="showDialog_export()" style="width: 70px; height: 32px"
              >
                <el-icon><Download /></el-icon>
                <span style="font-size: 13px; margin-left: 4px">导出</span>
              </el-button
              >
            </el-form-item>

            <el-form-item style="width: 100px">
              <a @click="downloadTool()">离线工具</a>
<!--              <a @click="downloadOffline">离线工具</a>-->
            </el-form-item>
          </div>
        </div>
      </el-form>
      <!--列表-->
      <el-table
          :data="pageInfo.list"
          highlight-current-row
          v-loading="loading"
          :border=true
          size="small"
          element-loading-text="拼命加载中"
          table-layout="fixed"
          style="width: 100%; flex: 1; margin-top: 20px"
          :stripe=true
          :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}"
          :scrollbar-always-on="true" :cell-border="true"
      >
        <el-table-column
            label="运管项目编号"
            align="center"
            min-width="60"
            prop="tmpSerial"
        >
        </el-table-column>

        <el-table-column
            label="运管项目名称"
            align="center"
            min-width="60"
            prop="tmpName"
        >
        </el-table-column>

        <el-table-column
            label="OA项目编号"
            align="center"
            min-width="90"
            prop="projectSerial"
        >
        </el-table-column>

        <el-table-column
            label="OA项目名称"
            align="center"
            min-width="90"
            prop="projectName"
        >
        </el-table-column>

        <el-table-column
            label="投入用户"
            align="center"
            min-width="120"
            prop="users"
        >
          <template v-slot:default="scope">
            <el-row :gutter="10" style="width: 100%; justify-content: start; align-items: start">
              <el-col :span="12" v-for="(item, index) in scope.row.users" style="margin-bottom: 5px;">
                <a style="display: flex; height: 32px" @click="showDialog(scope.row.projectId, item.userId)">
                  <el-row style="width: 100px; height: 100%">
                    {{ item.realName }}
                    <el-tag style="margin-left: 10px">{{ item.invest }}</el-tag>
                  </el-row>
                </a>
              </el-col>
            </el-row>

          </template>
        </el-table-column>

        <el-table-column
            label="总投入(人天)"
            align="center"
            min-width="90"
            prop="totalInvest"
        >
          <template #header>
            <el-row>
              总投入
<!--              (<el-checkbox label="仅工作日" size="small" style="height: 24px; margin-left: 8px"></el-checkbox>)-->
            </el-row>
          </template>
        </el-table-column>

        <el-table-column
            align="center"
            prop="operation"
            label="详情"
            min-width="100"
            fixed="right"
        >
          <template v-slot:default="scope">
            <el-button
                size="small"
                type="primary"
                @click="toProjectInvest(scope.row.divisionId)"
                style="width: 40%"
            >详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页组件 -->
      <el-row class="pagination-container">
        <el-pagination
            :current-page="form.page"
            :page-size="form.limit"
            :page-sizes="pageSizes"
            :total="pageInfo.totalCount"
            size="small"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"
        />
      </el-row>
    </div>
    <el-dialog v-model="dialogVisible" width="80%">
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <a style="font-size: 14px" @click="toProjectInvest(userData.projectId)">{{
              `当前项目: ${userData.projectName}`
            }}</a>
          <span style="font-size: 12px">({{ date.getFullYear() }}年 {{ date.getMonth() + 1 }}月)</span>
          <a style="display: inline-block; margin-left: 20px"
             @click="toUserInvest(userData.users[0].userId)">{{ userData.users[0]?.realName }}</a>
        </div>
      </template>
      <div style="display: flex; flex-direction: column; width: 100%; height: 500px">
        <el-table :data="userData.users" v-loading="dialogLoading" :row-style="getRowStyle"
                  fit style="width: 100%; flex: 1">
          <el-table-column prop="username" label="工号" width="100"/>
          <el-table-column prop="realName" label="姓名" width="80"/>
          <el-table-column prop="date" label="日期" width="150"/>
          <el-table-column prop="invest" label="本日项目投入" width="120"/>
          <el-table-column prop="absence" label="请假" min-width="100">
            <template v-slot:default="scope">
              <el-row v-if="scope.row.absence && scope.row.absence.absenceId" :gutter="10"
                      style="width: 100%; justify-content: start; align-items: start">
              <span>{{ CommonUtil.formatUTCDateString(scope.row.absence.startTime).slice(0, -3).slice(10) }} - {{
                  CommonUtil.formatUTCDateString(scope.row.absence.endTime).slice(0, -3).slice(10)
                }}</span>
                <el-tag style="margin-left: 5px">{{
                    absenceTypeOptions.find(
                        option => option.absenceType === scope.row.absence.absenceType
                    )?.absenceName
                  }}
                  (人天: {{ scope.row.absence.invest }})
                </el-tag>
              </el-row>
              <span v-else> N/A </span>
            </template>
          </el-table-column>
          <el-table-column prop="dailyInvest" label="本日总投入" width="120"/>
          <el-table-column label="投入比例" min-width="100">
            <template v-slot:default="scope">
              <el-tooltip v-if="isWorkDay(scope.row.createdTime)"
                          :content="`${ scope.row.invest + (scope.row.absence ? scope.row.absence.invest : 0) } / ${scope.row.dailyInvest} = ${(scope.row.invest + (scope.row.absence ? scope.row.absence.invest : 0)) / scope.row.dailyInvest}`">
                <span>{{
                    scope.row.invest / (scope.row.dailyInvest)
                  }}</span>
              </el-tooltip>
              <span v-else>
                周末(不计入)
              </span>
            </template>
          </el-table-column>
        </el-table>
        <el-row>
          <el-form inline>
            <el-form-item label="当前项目总计实际投入">
              {{
                userData.users.reduce((sum, obj) => {
                  return sum + obj.invest;
                }, 0)
              }}
            </el-form-item>

            <el-form-item label="总计实际投入">
              {{
                userData.users.reduce((sum, obj) => {
                  return sum + obj.totalInvest;
                }, 0)
              }}
            </el-form-item>

            <el-form-item label="人力拆分比例">
              {{ (getTotalInvestRadio() / getWorkDays()).toFixed(4) }}
            </el-form-item>
          </el-form>

        </el-row>
      </div>
    </el-dialog>

    <ExportDialog
        :table-options="tableOptions"
        :dialog-visible="visible_export"
        @close="closeDialog_export()"
    ></ExportDialog>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, reactive, ref} from "vue";
import {listSampleAttendanceByProject, listTmpAttendance} from "@/api/AttendanceApi";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";
import {download} from "@/api/FileApi";
import ExportDialog from "@/views/components/ExportDialog.vue";
import Constants from "@/model/constants/Constants";

const $router = useRouter();

const offline_hide = ref<any>();

const pageSizes = ref([
  10, 20, 30, 40, 50
])

const loading = ref(false);
const dialogVisible = ref(false)
const dialogLoading = ref(false)
const visible_export = ref(false)
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageInfo = reactive({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const userData = reactive<{
  projectId: string | null;
  projectName: string | null;
  users: any[]
}>({
  projectId: null,
  projectName: null,
  users: []
})

const projectId = ref<string>('')

const userId = ref<string>('')

const date = ref<Date>(new Date())

const currentUserId = ref<string>('')

const absenceTypeOptions = ref<{
  absenceType: number;
  absenceName: string;
}[]>([
  {absenceType: 1, absenceName: "年假"},
  {absenceType: 2, absenceName: "事假"},
  {absenceType: 3, absenceName: "病假"},
  {absenceType: 4, absenceName: "护理假"},
  {absenceType: 5, absenceName: "婚嫁"},
  {absenceType: 6, absenceName: "产假"},
  {absenceType: 7, absenceName: "丧假"},
  {absenceType: 8, absenceName: "工伤假"},
  {absenceType: 9, absenceName: "调休假"},
]);

const tableOptions = ref([
  {
    index: 2,
    label: "项目人力拆分底表",
    timeOptions: 2
  },
  {
    index: 3,
    label: "人力成本配置(offline)",
    timeOptions: -1
  },
  {
    index: 4,
    label: "月度人力成本信息",
    timeOptions: 3
  },
]);

function isWorkDay(time: string) {
  const date = new Date(`${time}z`);
  return !(date.getDay() == 6 || date.getDay() == 0);
}

function getWorkDays() {
  const year = date.value.getFullYear();
  const month = date.value.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  let workingDaysCount = 0;

  for (let day = firstDayOfMonth; day <= lastDayOfMonth; day.setDate(day.getDate() + 1)) {
    const weekDay = day.getDay();
    if (weekDay !== 0 && weekDay !== 6) {
      workingDaysCount++;
    }
  }
  return workingDaysCount;
}

function getTotalInvestRadio() {
  let data = userData.users
  data = data.filter(val => isWorkDay(val.createdTime))
  return data.reduce((sum, obj) => {
    return sum + obj.invest / obj.totalInvest;
  }, 0)
}

function showDialog(projectId: string, userId: string) {
  dialogVisible.value = true;
  userData.projectId = null
  userData.projectName = null
  userData.users = []
  currentUserId.value = userId;
  const dates = CommonUtil.buildDateWrapper(date.value)
  getUserSampleAttendance(projectId, userId, dates)
}

function showDialog_export() {
  visible_export.value = true;
}

function closeDialog_export() {
  visible_export.value = false;
}

function getRowStyle({row}: any) {
  if (row.createdTime) {
    if (!isWorkDay(row.createdTime)) {
      return {
        color: '#676767',
        backgroundColor: '#e8e6e6'
      }
    }
  }
}

function handleCurrentChange(val: number) {
  form.page = val
  getData()
}

function handleSizeChange(val: number) {
  form.limit = val
  getData()
}

function getData() {
  loading.value = true;
  form.extra = []
  if (projectId.value && projectId.value.length) {
    form.extra.push({
      type: "equal",
      field: "projectId",
      value: projectId.value
    })
  }
  const dates = CommonUtil.buildDateWrapper(date.value)
  if (dates) {
    form.extra.push({
      type: "between",
      field: "date",
      value1: dates[0],
      value2: dates[1],
    })
  }
  listTmpAttendance(form).then(res => {
    if (res.code === 200) {
      pageInfo.currPage = res.page.currPage;
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
    }
    loading.value = false
  })
}

function getUserSampleAttendance(projectId?: string, userId?: string | number, dates?: Date[]) {
  dialogLoading.value = true;
  const param: {
    extra: any[]
  } = {
    extra: []
  }
  if (projectId && projectId.length) {
    param.extra.push({
      type: "equal",
      field: "projectId",
      value: projectId
    })
  }

  if (userId) {
    param.extra.push({
      type: "equal",
      field: "userId",
      value: userId,
    })
  }

  if (dates && dates.length == 2) {
    param.extra.push({
      type: "between",
      field: "date",
      value1: dates[0],
      value2: dates[1],
    })
  }
  listSampleAttendanceByProject(param).then((res) => {
    if (res.code === 200) {
      if (res.list && res.list.length == 1) {
        userData.projectId = res.list[0].divisionId;
        userData.projectName = res.list[0].projectName;
        userData.users = res.list[0].users
      }
      dialogLoading.value = false;
    }
  })
}

function toProjectInvest(projectId: string | null) {
  $router.push({
    path: `/home/transport/detail/project/${projectId}`,
    query: {
      date: date.value.toLocaleString()
    }
  })
}

function toUserInvest(userId: string) {
  $router.push(`/home/attendance/transport/detail/user/${userId}`)
}

const downloadTool = () => {
  const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
    detail: {
      fileId: '400051'
    }
  });
  window.dispatchEvent(event_download);
}

onMounted(() => {
  getData()
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  padding-left: 12px;
  padding-right: 12px;
  flex-direction: column;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    padding-bottom: 12px;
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

  .content {
    width: 100%;
    height: calc(100% - 36px);
    display: flex;
    flex-direction: column;

    .pagination-container {
      width: 100%;
      padding: 12px 20px;
      justify-content: end;
    }
  }
}
</style>