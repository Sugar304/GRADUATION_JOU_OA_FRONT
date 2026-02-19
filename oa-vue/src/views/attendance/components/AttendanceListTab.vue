<template>
  <div class="container">
    <el-form
        :inline="true"
        :model="form"
        class="form-search"
        style="height: 32px; display: flex; justify-content: space-between; margin-top: 12px"
    >
      <el-row>
        <el-form-item>
          <el-select
              v-model="userId"
              placeholder="请选择用户"
              style="width: 120px"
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
              v-model="depts"
              class="fixed-select"
              placeholder="请选择用户分组"
              :data="deptOptions"
              multiple
              filterable
              clearable
              show-checkbox
              :render-after-expand="false"
              :default-expand-all="true"
              :check-strictly="true"
              :check-on-click-node="true"
              :collapse-tags="true"
              :collapse-tags-tooltip="true"
              :teleported="true"
              popper-class="popper"
              style="min-width: 130px; line-height: 20px; margin-left: 8px"
              ref="deptTreeSelectRef"
              @check="handleDeptCheck"
          >
            <template v-slot="data">
              <div style="font-size: 13px">
                {{ data.data.label }}
              </div>
            </template>
          </el-tree-select>
        </el-form-item>
        <el-form-item>
          <el-tree-select
              v-model="projectIds"
              class="fixed-select"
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
              style="width: 130px; line-height: 50px"
          />
        </el-form-item>
        <el-form-item>
          <el-select
              v-model="moduleIds"
              class="fixed-select"
              placeholder="请选择模块"
              style="width: 200px; height: 32px; line-height: 10px; display: flex; flex-direction: row"
              multiple
              clearable
              filterable
              :collapse-tags="true"
              :fit-input-width="true"
              :check-on-click-node="true"
          >
            <el-option
                v-for="item in moduleOptions"
                :key="item.moduleId"
                :label="item.moduleName"
                :value="item.moduleId"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <!--          {{lobIds}}-->
          <el-select
              v-model="lobIds"
              class="fixed-select"
              placeholder="请选择业务线"
              style="width: 160px; height: 32px; line-height: 10px; display: flex; flex-direction: row"
              multiple
              clearable
              filterable
              :collapse-tags="true"
              :fit-input-width="true"
              :check-on-click-node="true"
          >
            <el-option
                v-for="item in lobOptions"
                :key="item.lobId"
                :label="item.lobName"
                :value="item.lobId"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-date-picker
              v-model="date"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 200px"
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
            <span style="font-size: 13px; margin-left: 4px">搜索</span>
          </el-button>
        </el-form-item>
        <el-form-item v-show="!showTransfer && !showReplace">
          <el-button type="warning" @click="openDialog()" style="width: 70px; height: 32px"
          >
            <el-icon>
              <Download/>
            </el-icon>
            <span style="font-size: 13px; margin-left: 4px">导出</span>
          </el-button
          >
        </el-form-item>
        <el-form-item>
          <el-button
              :type="showReplace ? 'primary' : ''"
              @click="toggleReplace()"
              style="width: 70px; height: 32px"
          >补卡
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-button
              :type="showTransfer ? 'primary' : ''"
              @click="toggleTransfer()"
              style="width: 70px; height: 32px"
          >借调
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="toOverView()" style="width: 70px; height: 32px"
          >总览
          </el-button
          >
        </el-form-item>

      </el-row>
    </el-form>
    <div class="fixed-height-container">
      <AttendanceListTable
          :form="form"
          :height="tableHeight"
          style="height: 100%; width: 100%"
          :pageInfo="pageInfo"
          :loading="loading"
          @getData="getData"
          @toDetail="toDetail"
          :showReplace="showReplace"
          :showTransfer="showTransfer"
      ></AttendanceListTable>

    </div>
    <ExportDialog
        :table-options="tableOptions"
        :dialog-visible="dialogVisible"
        @close="closeDialog()"
        @exportDaily="exportDaily()"
    ></ExportDialog>
  </div>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, nextTick, watch} from "vue";
import {ArrowRight} from "@element-plus/icons-vue";
import {listAttendance, listAttendanceInfo} from "@/api/AttendanceApi";
import {listLob} from "@/api/lobApi"
import {getSampleUser} from "@/api/UserApi";
import {getSampleProject} from "@/api/ProjectApi";
import AttendanceListTable from "@/views/attendance/components/AttendanceListTable.vue";
import {buildTable_Attendance_batch, exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import {useRouter} from "vue-router";
import ExportDialog from "@/views/components/ExportDialog.vue";
import {AttendanceField} from "@/model/enum/AttendanceField";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {getAllModule} from "@/api/ModuleApi";
import {getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions, collectAllSubDeptIds} from "@/utils/TreeBuilder";
import CommonUtil from "@/utils/CommonUtil";

const activeTab = ref<string>('')
const props = defineProps<{
  active: string,

}>()
const $router = useRouter();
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
const tableHeight = ref('500')
const userId = ref("");
const projectIds = ref<string[]>([]);
const date = ref<Date[]>([]);
const moduleIds = ref<string[]>([]);
const depts = ref<string[]>([])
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
const pageInfoReplace = reactive<{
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
    timeOptions: 1
  }
]);
const moduleOptions = ref<ModuleEntity[]>([])
const deptOptions = ref<any[]>([])
const allDepts = ref<any[]>([])
const showReplace = ref(false);
const showTransfer = ref(false)
const deptTreeSelectRef = ref<any>(null);
const lobIds = ref<string[]>([]);
const lobOptions = ref<ModuleEntity[]>([])
const divisionStatus = ref('')
function transformToTree(data: any[]) {
  const tree: Record<number, any> = {};
  const statusKey = 'divisionStatus'
  data.forEach((item: any) => {
    const status = item[statusKey];
    if (!tree[status]) {
      tree[status] = {
        //label: `${status}`, // 根据实际需求设置状态的显示名称
        label: formatProjectStatus(status), // 根据实际需求设置状态的显示名称
        value: status ? status.toString() : '未知类型',
        extra: '',
        children: []
      };
    }
    tree[status].children.push({
      label: item.projectDivisionName, // 树节点的显示名称，可以根据需求调整
      value: item.divisionId,
      extra: item.projectManager
    });
  });
  return Object.values(tree);
}

function getUserOptions() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [0, 1, 2]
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
  if (lobIds.value.length != 0) {
    form.extra.push({
      field: "lobId",
      value: lobIds.value,
    })
  }
  if (projectIds.value && projectIds.value.length != 0) {
    form.extra.push({
      field: "projectId",
      value: projectIds.value,
    });
  }
  if (moduleIds.value.length != 0) {
    form.extra.push({
      field: "moduleId",
      value: moduleIds.value,
    })
  }
  if (date.value && date.value.length === 2) {
    form.extra.push({
      field: "date",
      value1: `${date.value[0].getFullYear()}-${(date.value[0].getMonth() + 1).toString().padStart(2, '0')}-${date.value[0].getDate().toString().padStart(2, '0')}`,
      value2: `${date.value[1].getFullYear()}-${(date.value[1].getMonth() + 1).toString().padStart(2, '0')}-${date.value[1].getDate().toString().padStart(2, '0')}`
    });
  }
  if (depts.value.length != 0) {
    form.extra.push({
      field: 'deptId',
      value: depts.value
    })
  }
  if (showReplace.value) {
    form.extra.push({
      field: 'absence',
      value: null
    })
    listAttendance("replace", form).then((res) => {
      if (res.code === 200) {
        pageInfo.currPage = res.page.currPage;
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.list = res.page.list;

      }
      loading.value = false;
    });
  } else if (showTransfer.value) {
    form.extra.push({
      field: 'transfer',
      value: null
    })
    listAttendance("transfer", form).then((res) => {
      if (res.code === 200) {
        pageInfo.currPage = res.page.currPage;
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.list = res.page.list.map(item => {
          // 如果是借调模式，只有 project，就转成 projects 数组,为了模板渲染的一致性 ，后端接收数据格式不一致
          if (item.project && !item.projects) {
            item.projects = [ { ...item.project, divisionStatus: 10 }];
          }
          return item;
        });
        console.log(res)
      }
      loading.value = false;
    });
  } else {
    listAttendance("normal", form).then((res) => {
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
  if (data.userId) {
    userId.value = data.userId;
  }
  if (data.projectIds) {
    projectIds.value = data.projectIds;
  }
  if (data.modules) {
    moduleIds.value = data.modules;
  }
  if (data.lobs) {
    lobIds.value = data.lobs;
  }
  if (data.date) {
    date.value = data.date.map((val: any) => new Date(val));
  }
  if (data.depts) {
    depts.value = data.depts;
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

async function exportDaily() {
  const res = await listAttendanceInfo(form)
  let data = buildTable_Attendance_batch(
      TableConstants.TABLE_HEADER_ATTENDANCE_BATCH,
      res.page.list
  );
  exportExcel(TableConstants.TABLE_NAME_ATTENDANCE_BATCH, [{
        sheet: TableConstants.TABLE_NAME_ATTENDANCE_BATCH,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_ATTENDANCE_BATCH.length,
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
    case 10:
      return "借调";
    default:
      return projectStatus;
  }
}

const toDetail = (attendanceId: string) => {
  storage.set(Constants.STORAGE_ATTENDANCE_LIST, {
    userId: userId.value,
    projectIds: projectIds.value,
    modules: moduleIds.value,
    date: date.value,
    depts: depts.value,
    form: form,
    lobs: lobIds.value,
  });
  $router.push({
    path: `/home/attendance/detail/${attendanceId}`,
    query: {
      field: AttendanceField.ALL
    }
  });
};

const toOverView = () => {
  storage.set(Constants.STORAGE_ATTENDANCE_LIST, {
    userId: userId.value,
    projectIds: projectIds.value,
    modules: moduleIds.value,
    date: date.value,
    depts: depts.value,
    form: form,
    lobIds: lobIds.value,
  });
  $router.push(`/home/attendance/overview`);
};

function getModules() {
  getAllModule().then((res) => {
    if (res.code == 200) {
      moduleOptions.value = res.list
    }
  })
}
function getlobs() {
  listLob().then((res) => {
    if (res.code == 200) {
      lobOptions.value = res.list
    }
  })
}
function getDepts() {
  // getRelativeDept(storage.get(Constants.STORAGE_USER).deptId).then(res => {
  //   if (res.code === 200) {
  //     deptOptions.value = buildDeptTreeOptions(res.list)
  //   }
  // })
  getAllDepts({extra: []}).then((res) => {
    allDepts.value = res.list
    if (res.code === 200) {
      deptOptions.value = buildDeptTreeOptions(res.list)
    }
  })
}

function toggleReplace() {
  if (showTransfer.value) {
    showTransfer.value = false;
  }
  showReplace.value = !showReplace.value;
  getData();
}
function toggleTransfer() {
  if (showReplace.value) {
    showReplace.value = false;
  }
  showTransfer.value = !showTransfer.value;
  getData();
}
const handleDeptCheck = () => {
  nextTick(() => {
    if (deptTreeSelectRef.value) {
      const checkedNodes = deptTreeSelectRef.value.getCheckedNodes(false);
      depts.value = checkedNodes.map((node: any) => node.value);
    }
  });
};
const calculateTableHeight = () => {
  nextTick(() => {
    const windowHeight = window.innerHeight;
    tableHeight.value = windowHeight - 426;
  });
};

watch([() => props.active], () => {
  if (props.active == 'attendanceListTab') {
    const restored = getStorage();
    if (!restored) getData()
  }
}, {
  immediate: true
})
onMounted(() => {
  const restored = getStorage();
  if (!restored) getData()//防止watch(setup的时候触发，这个时候是空条件)和onMounted两次并发请求，一般空条件返回的数据更多、更慢，所以请求会出现先闪现筛选结果 → 再变回全部数据的情况，加上这个判断，少一次getData.
  // getStorage()
  // getData()
  getUserOptions();
  getProjectOptions();
  getModules();
  getDepts();
  getlobs();
  calculateTableHeight()
});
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

  .tabs-view {
    margin: 0;

    :deep(.el-tabs__header) {
      margin: 0;
      display: flex;
      flex-direction: row;
      justify-content: end;

      :deep(.el-tabs__nav-wrap) {
        margin-right: 20px;
      }
    }
  }

  .el-form {

    .el-form-item {
      margin-right: 18px;
    }

    .el-range-input {
      font-size: 12px;
    }

    .fixed-select {
      :deep(.el-select__wrapper) {
        width: 100%;
        height: 100%;

        .el-select__selection {
          flex-wrap: nowrap;
        }
      }
    }
  }
}

.fixed-height-container {
  height: v-bind(tableHeight + 'px'); /* Vue的v-bind绑定CSS变量 */
  width: 100%;
  margin-top: 20px;
}
</style>
