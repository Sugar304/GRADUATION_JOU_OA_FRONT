<template>
  <div class="container">
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/clock' }">
        工作日报
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/clock/list' }">
        <div style="font-weight: bolder; color: #41b883">考勤记录</div>
      </el-breadcrumb-item>
    </el-breadcrumb>
    <el-tabs
        class="tabs-type"
        v-model="mode"
        type="card"
        @tab-change="handleTabChange"
    >
      <el-tab-pane label="我的考勤记录" :name="AttendanceField.MINE"></el-tab-pane>
      <el-tab-pane label="考勤记录(抄送)" :name="AttendanceField.CARBON"></el-tab-pane>
    </el-tabs>
    <el-form
        v-if="mode == AttendanceField.CARBON || viewModel != 'calendar'"
        :inline="true"
        :model="form"
        class="form-search"
        style="width: 100%; display: flex; justify-content: space-between"
    >
      <el-row style="width: 100%; justify-content: space-between; align-items: center">
        <el-row style="display: inline">
          <el-form-item v-if="mode != AttendanceField.MINE">
            <el-select
                v-model="userId"
                placeholder="请选择用户"
                style="width: 200px"
                clearable
                filterable
            >
              <el-option
                  v-for="item in userOptions"
                  :key="item.userId"
                  :label="`${item.realName}(${item.username})`"
                  :value="item.userId"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-tree-select
                v-model="projectIds"
                placeholder="请选择项目"
                :data="projectOptions"
                multiple
                filterable
                clearable
                show-checkbox
                :render-after-expand="false"
                :check-strictly="false"
                :check-on-click-node="true"
                :collapse-tags="true"
                :collapse-tags-tooltip="true"
                style="width: 300px; line-height: 50px"
            />
          </el-form-item>
          <el-form-item>
            <el-date-picker
                v-model="date"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 240px"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button
                type="primary"
                @click="getData()"
                style="width: 70px; height: 32px"
            >
              <el-icon>
                <Search/>
              </el-icon>
              <span style="margin-left: 4px">搜索</span>
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button @click="openDialog()" style="width: 70px; height: 32px"
            >导出
            </el-button
            >
          </el-form-item>
          <el-form-item>
            <el-button @click="toOverView()" style="width: 70px; height: 32px"
            >总览
            </el-button
            >
          </el-form-item>
        </el-row>

        <el-tooltip content="日历视图" effect="customized">
          <el-icon v-if="mode == AttendanceField.MINE && viewModel == 'list'" size="20" style="margin-right: 20px"
                   @click="viewModel = 'calendar'">
            <Calendar/>
          </el-icon>
        </el-tooltip>
      </el-row>
    </el-form>
    <div v-if="mode == AttendanceField.MINE" class="tabs-view">
      <AttendanceListCalendar v-if="viewModel== 'calendar'"
                              :view-model="viewModel"
                              @update:view-model="viewModel = $event">
      </AttendanceListCalendar>
      <AttendanceListTable
          v-else
          :form="form"
          :pageInfo="pageInfo"
          :loading="loading"
          @getData="getData"
          @toDetail="toDetail"
          style="margin-top: 20px"
      ></AttendanceListTable>
    </div>
    <div v-if="mode == AttendanceField.CARBON">
      <AttendanceListTable
          :form="form"
          :pageInfo="pageInfo"
          :loading="loading"
          @getData="getData"
          @toDetail="toDetail"
      ></AttendanceListTable>
    </div>
  </div>
  <ExportDialog
      :table-options="tableOptions"
      :dialog-visible="dialogVisible"
      @close="closeDialog()"
      @exportDaily="exportDaily()"
  ></ExportDialog>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {ArrowRight} from "@element-plus/icons-vue";
import {listCarbonAttendance, listMyAttendance,} from "@/api/AttendanceApi";
import {getSampleUser} from "@/api/UserApi";
import type {SampleProject} from "@/model/entity/SampleProject";
import {getSampleProject} from "@/api/ProjectApi";
import AttendanceListTable from "@/views/attendance/components/AttendanceListTable.vue";
import AttendanceListCalendar from "@/views/attendance/components/AttendanceCalendar.vue";
import {buildTable_Attendance_batch, exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import {useRouter} from "vue-router";
import ExportDialog from "@/views/components/ExportDialog.vue";
import {AttendanceField} from "@/model/enum/AttendanceField";

const $router = useRouter();
const mode = ref<AttendanceField>(AttendanceField.MINE);
const viewModel = ref("calendar");
const loading = ref(false);
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});
const userId = ref("");
const projectIds = ref<string[]>([]);
const date = ref<Date[]>([]);
const pageInfo = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[],
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);
const projectOptions = ref<[]>([]);
const dialogVisible = ref(false);
const tableOptions = ref([
  {
    index: 1,
    label: "日报汇总",
    timeOptions: 1,
  }
]);


function handleTabChange(pane: AttendanceField, ev: Event) {
  userId.value = "";
  projectIds.value = [];
  date.value = [];
  mode.value = pane as AttendanceField;
  form.page = 1;
  form.limit = 10;
  form.extra = [];
  pageInfo.list = [];
  getData();
}

function transformToTree(data: any) {
  const tree: Record<number, any> = {};
  const statusKey = 'divisionStatus'
  data.forEach((item: any) => {
    const status = item[statusKey];
    if (!tree[status]) {
      tree[status] = {
        //label: `${status}`, // 根据实际需求设置状态的显示名称
        label: formatProjectStatus(status), // 根据实际需求设置状态的显示名称
        value: status ? status.toString() : '未知类型',
        children: []
      };
    }
    tree[status].children.push({
      label: item.projectDivisionName, // 树节点的显示名称，可以根据需求调整
      value: item.divisionId,
    });
  });
  return Object.values(tree);
}

function getUserOptions() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

function getProjectOptions() {
  getSampleProject({
    extra: [
      {
        type: "ne",
        field: "divisionStatus",
        value: -1,
      },
    ],
  }).then((res) => {
    if (res.code === 200) {
      projectOptions.value = res.list;
      projectOptions.value = transformToTree(projectOptions.value) as [];
    }
  });
}

function getData() {
  loading.value = true;
  form.extra = [];
  if (userId.value && userId.value != "") {
    form.extra.push({
      field: "userId",
      value: userId.value,
    });
  }
  if (projectIds.value && projectIds.value.length != 0) {
    form.extra.push({
      field: "projectId",
      value: projectIds.value,
    });
  }
  if (date.value && date.value.length === 2) {
    form.extra.push({
      field: "date",
      value1: `${date.value[0].getFullYear()}-${(date.value[0].getMonth() + 1).toString().padStart(2, '0')}-${date.value[0].getDate().toString().padStart(2, '0')}`,
      value2: `${date.value[1].getFullYear()}-${(date.value[1].getMonth() + 1).toString().padStart(2, '0')}-${date.value[1].getDate().toString().padStart(2, '0')}`
    })
  }
  if (mode.value == AttendanceField.MINE) {
    listMyAttendance(form).then((res) => {
      if (res.code === 200) {
        pageInfo.currPage = res.page.currPage;
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.list = res.page.list;
      }
      loading.value = false;
    });
  }
  if (mode.value == AttendanceField.CARBON) {
    listCarbonAttendance(form).then((res) => {
      if (res.code === 200) {
        pageInfo.currPage = res.page.currPage;
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.list = res.page.list;
      }
      loading.value = false;
    });
  }
}

function getStorage() {
  let data = storage.get(Constants.STORAGE_ATTENDANCE_LIST);
  if (!data) {
    return;
  }
  if (data.mode) {
    mode.value = data.mode;
  }
  if (data.viewModel) {
    viewModel.value = data.viewModel;
  }
  if (data.userId) {
    userId.value = data.userId;
  }
  if (data.projectIds) {
    projectIds.value = data.projectIds;
  }
  if (data.date) {
    date.value = data.date.map((val: any) => new Date(val));
  }
  if (data.form) {
    form.limit = data.form.limit;
    form.page = data.form.page;
  }
  storage.remove(Constants.STORAGE_ATTENDANCE_LIST);
}

function openDialog() {
  dialogVisible.value = true;
}

function closeDialog() {
  dialogVisible.value = false;
}

function exportDaily() {
  let data = buildTable_Attendance_batch(
      TableConstants.TABLE_HEADER_ATTENDANCE_BATCH,
      pageInfo.list
  );
  exportExcel(TableConstants.TABLE_NAME_ATTENDANCE_BATCH, [{
        sheet: TableConstants.TABLE_NAME_ATTENDANCE_BATCH,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_NAME_ATTENDANCE_BATCH.length,
        headerColor: [{
          color: "D3D3D3",
          scope: [[0, 0], [2, 10]]
        }],
        merges: data.merges
      }]
  );
}

function formatProjectStatus(projectStatus: number) {
  switch (projectStatus) {
    case 0:
      return "未立项";
    case 1:
      return "已立项";
    case 2:
      return "评估中";
    case 3:
      return "已评估";
    case 4:
      return "待启动";
    case 5:
      return "执行";
    case 6:
      return "暂停";
    case 7:
      return "完成";
    case 8:
      return "预研中";
    case 9:
      return "维保";
    case -1:
      return "废弃";
    default:
      return projectStatus;
  }
}

const toDetail = (attendanceId: string) => {
  storage.set(Constants.STORAGE_ATTENDANCE_LIST, {
    mode: mode.value,
    viewModel: viewModel.value,
    userId: userId.value,
    projectIds: projectIds.value,
    date: date.value,
    form: form,
  });
  $router.push({
    path: `/home/attendance/detail/${attendanceId}`,
    query: {
      field: mode.value
    }
  });
};

const toOverView = () => {
  storage.set(Constants.STORAGE_ATTENDANCE_LIST, {
    mode: mode.value,
    userId: userId.value,
    projectIds: projectIds.value,
    date: date.value,
    form: form,
  });
  $router.push(`/home/attendance/overview`);
};

onMounted(() => {
  getStorage();
  getUserOptions();
  getProjectOptions();
  getData();
});
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  padding: 12px;
  display: flex;
  flex-direction: column;

  .form-search {
    .el-form-item {
      margin-bottom: 0;
    }
  }

  .tabs-type {
    margin-top: 20px;
    // 样式调整为未选中的标签页
    .el-tabs__item {
      color: #666; // 未选中标签的字体颜色
      border-bottom: 2px solid transparent; // 未选中标签下方的透明下划线
      background-color: transparent; // 默认背景颜色（可选）
      &.is-active {
        background-color: #007bff; // 选中标签的背景颜色
        color: #fff; // 选中标签的字体颜色
        font-weight: bold; // 选中标签的字体加粗
        border-radius: 4px; // 选中标签的圆角效果（可选）
        border-bottom: 2px solid #007bff; // 选中标签下方的下划线颜色
      }
    }
  }

  .el-form {
    .el-range-input {
      font-size: 12px;
    }
  }

  .tabs-view {
    width: 100%;
    height: 0;
    flex: 1;
  }

  .el-popper.is-customized {
    /* Set padding to ensure the height is 32px */
    padding: 6px 12px;
    background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
  }

  .el-popper.is-customized .el-popper__arrow::before {
    background: linear-gradient(45deg, #b2e68d, #bce689);
    right: 0;
  }
}
</style>
