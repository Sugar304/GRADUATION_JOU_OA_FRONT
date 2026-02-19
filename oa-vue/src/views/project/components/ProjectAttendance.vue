<template>
  <div class="content" style="position: relative;">
    <el-form
        :inline="true"
        :model="form"
        class="form-search"
        style="display: flex; justify-content: space-between"
    >
      <el-row v-if="viewModel == 'list'" style="width: 100%; justify-content: space-between; align-items: center">
        <el-row>
          <el-form-item>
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
            <el-date-picker
                v-model="date"
                type="date"
                placeholder="Pick a day"
                :disabled-date="disabledTime"
                clearable
                @change="getData"
            />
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
          <el-form-item v-if="date">
            <el-button
                v-if="flag"
                type="warning"
                style="width: 70px; height: 32px"
            >
              <span style="margin-left: 4px">已确认</span>
            </el-button>
            <el-button
                v-else
                type="primary"
                @click="confirm()"
                style="width: 70px; height: 32px"
            >
              <!--                :disabled="(divisionStatus != 5 && divisionStatus != 2 && divisionStatus != 3 &&divisionStatus != 9)"-->

              <span style="margin-left: 4px">确认</span>
            </el-button>
          </el-form-item>
        </el-row>
        <el-row>
          <el-tooltip content="日历视图" effect="customized">
            <el-icon size="20" style="margin-right: 20px"
                     @click="viewModel = 'calendar'">
              <Calendar/>
            </el-icon>
          </el-tooltip>
        </el-row>
      </el-row>
    </el-form>

    <el-table v-if="viewModel == 'list'" :data="pageInfo.list" v-loading="loading" border style="width: 100%; flex: 1"
              :span-method="tableSpanMethod" highlight-current-row :stripe="true">
      <template v-slot:empty="empty">
        <el-empty/>
      </template>
      <el-table-column prop="username" label="工号" width="100" align="center"/>
      <el-table-column prop="realName" label="姓名" width="80" align="center"/>
      <el-table-column prop="totalInvest" label="投入(人天)" width="120" align="center"/>
      <el-table-column prop="createdTime" label="打卡时间" width="130" align="center">
        <template v-slot:default="scope">
          {{ `${scope.row?.date} ${scope.row?.time?.slice(0, -7)}` }}
        </template>
      </el-table-column>
      <el-table-column prop="task" label="任务" align="center"/>
      <el-table-column prop="tracker" label="任务详情" width="240" align="center"/>
      <el-table-column prop="progress" label="任务进度" width="100" align="center"/>
      <el-table-column prop="startTime" label="开始时间" width="130" align="center"/>
      <el-table-column prop="endTime" label="结束时间" width="130" align="center"/>
      <el-table-column label="任务状态" width="100" align="center">
        <template #default="scope">
          <span>{{ scope.row.status == 0 ? '进行中' : '已完成' }}</span>
        </template>
      </el-table-column>
    </el-table>

    <el-row v-if="viewModel == 'list'">
      <el-pagination :current-page="pageInfo.currPage" :page-size="form.limit" :page-sizes="pageSizes"
                     :page-count="pageInfo.totalPage"
                     :total="pageInfo.totalCount" size="small"
                     layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                     @size-change="handleSizeChange"/>
    </el-row>
    <el-col v-else style="width: 100%; height: 0; flex: 1;">
      <ProjectAttendanceCalendar :view-model="viewModel" :division-id="props.divisionId" :date-picked="date"
                                 @update:view-model="viewModel = $event"
                                 @attendanceDetail="attendanceDetail"
      ></ProjectAttendanceCalendar>
    </el-col>

    <div class="preDay" v-if="viewModel == 'list'" @click="preDay" title="上一天">
      <div style="display: flex;align-items: center;justify-content: center;width: 100%;height: 100%;">
        <el-icon style="color: white;font-size: 32px;">
          <ArrowLeftBold/>
        </el-icon>
      </div>
    </div>

    <div class="nextDay" v-if="viewModel == 'list' && haveNextDay" @click="nextDay" title="下一页/下一天">
      <div style="display: flex;align-items: center;justify-content: center;width: 100%;height: 100%;">
        <el-icon style="color: white;font-size: 32px;">
          <ArrowRightBold/>
        </el-icon>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {overviewAttendance} from "@/api/AttendanceApi";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleUser} from "@/api/UserApi";
import {att, getSampleProject, isAtt} from "@/api/ProjectApi";
import type {SampleProject} from "@/model/entity/SampleProject";
import {ElMessage} from "element-plus";
import {AttendanceField} from "@/model/enum/AttendanceField";
import {ArrowLeftBold, ArrowRightBold, Calendar} from "@element-plus/icons-vue";
import ProjectAttendanceCalendar from "@/views/project/components/ProjectAttendanceCalendar.vue";

const props = defineProps<{
  activeTab: string;
  divisionId: string;
  divisionStatus: number;
}>();

const pageSizes = ref([
  10, 20, 30, 40, 50
])

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageInfo = reactive<{
  totalCount: number
  pageSize: number
  totalPage: number
  currPage: number
  list: any[]
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const loading = ref(false)

const flag = ref(true)

const haveNextDay = ref(false)

const userId = ref("");

const viewModel = ref("calendar");

const today = (): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // 将时间设置为当天的开始
  return today.toISOString();
};
const yesterday = () => {
  const date = new Date(today());
  date.setDate(date.getDate() - 1); // 减去一天
  return date.toISOString();
};

const date = ref<Date>(new Date());

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const projectOptions = ref<SampleProject[]>([]);

const tableSpanMethod = ({row, rowIndex, columnIndex}: any) => {
  if (columnIndex <= 3) {
    if (rowIndex >= 0 && pageInfo.list[rowIndex - 1] && pageInfo.list[rowIndex - 1].attendanceId == row.attendanceId) {
      return {
        rowspan: 0,
        colspan: 0
      }
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < pageInfo.list.length; i++) {
        const nextRow = pageInfo.list[i];
        if (nextRow && nextRow.attendanceId === row.attendanceId) {
          rowspan++;
        } else {
          break;
        }
      }
      return {
        rowspan: rowspan,
        colspan: 1
      }
    }
  }
  // 对于其他列，不合并
  return {
    rowspan: 1,
    colspan: 1
  };
};

function disabledTime(time: Date) {
  return time.getTime() > Date.now()
}

function handleCurrentChange(val: number) {
  form.page = val
  getData()
  console.log('asd')
}

function handleSizeChange(val: number) {
  form.limit = val
  getData()
}

const preDay = () => {
  handleCurrentChange(1)
  const datepickerDate = new Date(date.value)
  const previousDay = new Date(datepickerDate);
  previousDay.setDate(previousDay.getDate() - 1);
  previousDay.setHours(0, 0, 0, 0)
  date.value = previousDay
  getData()

  const currentDate = new Date();
  if (currentDate.getFullYear() == date.value.getFullYear()
      && currentDate.getMonth() == date.value.getMonth()
      && currentDate.getDate() == date.value.getDate()) {

    haveNextDay.value = false
  } else {
    haveNextDay.value = true
  }
}

const nextDay = () => {
  if (pageInfo.currPage < pageInfo.totalPage) {
    handleCurrentChange(pageInfo.currPage + 1)
  } else {
    handleCurrentChange(1)
    const datepickerDate = new Date(date.value)
    const previousDay = new Date(datepickerDate)
    previousDay.setDate(previousDay.getDate() + 1)
    previousDay.setHours(0, 0, 0, 0)
    date.value = previousDay
    getData()

    const currentDate = new Date();
    if (currentDate.getFullYear() == date.value.getFullYear()
        && currentDate.getMonth() == date.value.getMonth()
        && currentDate.getDate() == date.value.getDate()) {

      haveNextDay.value = false
    } else {
      haveNextDay.value = true
    }
  }
}

const attendanceSpanMethod = ({
                                row,
                                column,
                                rowIndex,
                                columnIndex,
                              }: any) => {
  if (columnIndex >= 0 && columnIndex <= 2) {
    if (rowIndex >= 1 && pageInfo.list[rowIndex - 1].userId == row.userId) {
      return {rowspan: 0, colspan: 0};
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < pageInfo.list.length; i++) {
        if (pageInfo.list[i].userId === row.userId) {
          rowspan++;
        } else {
          break;
        }
      }
      return {rowspan: rowspan, colspan: 1}; //
    }
  }
  return {rowspan: 1, colspan: 1}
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
    console.log('getUserOptions')
    console.log(res)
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

    console.log('getProjectOptions')
    console.log(res)
    if (res.code === 200) {
      projectOptions.value = res.list;
    }
  });
}

function initDate() {
  getUserOptions();
  getProjectOptions();
}

function confirm() {
  const datetime = new Date(date.value)
  const current = new Date();
  datetime.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0)
  if (datetime.getTime() >= current.getTime()) {
    ElMessage.warning(`仅可确认${datetime.getFullYear()}-${datetime.getMonth() + 1}-${datetime.getDate()}前的日报`);
    return
  }
  att(props.divisionId, datetime).then(res => {
    if (res.code == 200) {
      flag.value = true;
    }
  })
}

function attendanceDetail(data: any) {
  let tempDate: Date = new Date(data.day);
  tempDate.setHours(0, 0, 0, 0);
  date.value = tempDate;
  form.limit = 10;
  haveNextDay.value = true
  getData();
}

function getData() {
  loading.value = true
  const params: {
    page: number,
    limit: number,
    projectId: string,
    extra: any[]
  } = {
    page: form.page,
    limit: form.limit,
    projectId: props.divisionId,
    extra: []
  }
  if (userId.value && userId.value != "") {
    params.extra.push({
      field: "userId",
      value: userId.value
    })
  }
  if (date.value) {
    params.extra.push({
      field: 'createdTime',
      value1: new Date(date.value),
      value2: new Date(date.value.getFullYear(), date.value.getMonth(), date.value.getDate() + 1, 0, 0, 0, -1)
    })
    const datetime = new Date(date.value)
    datetime.setHours(0, 0, 0, 0);
    isAtt(props.divisionId, datetime).then(res => {
      if (res.code == 200) {
        flag.value = res.flag
      }
    })
  }
  overviewAttendance('project', params).then(res => {
    if (res.code === 200) {
      pageInfo.currPage = res.page.currPage
      pageInfo.pageSize = res.page.pageSize
      pageInfo.totalPage = res.page.totalPage
      pageInfo.totalCount = res.page.totalCount
      // 存储 flatMap 操作的结果到临时变量
      const tempList = res.page.list.flatMap((user:any) =>
          user.attendances.flatMap((attendance:any) => {
            if (attendance.tasks) {
              return attendance.tasks.map((task: any) => ({
                userId: user.userId,
                username: user.username,
                realName: user.realName,
                totalInvest: user.totalInvest,
                attendanceId: attendance.attendanceId,
                date: attendance.date,
                time: attendance.time,
                createdTime: attendance.createdTime,
                task: task.task,
                tracker: task.tracker,
                progress: task.progress,
                startTime: task.startTime,
                endTime: task.endTime,
                status: task.status
              }))
            } else {
              return {
                userId: user.userId,
                username: user.username,
                realName: user.realName,
                totalInvest: user.totalInvest,
                attendanceId: attendance.attendanceId,
                date: attendance.date,
                time: attendance.time,
                createdTime: attendance.createdTime,
                task: undefined,
                tracker: undefined,
                progress: undefined,
                startTime: undefined,
                endTime: undefined,
                status: undefined
              }
            }
          })
      );

      // 打印临时变量
      console.log(tempList);
      tempList.reverse()
      pageInfo.list = tempList;
    }
    loading.value = false
  })

}

watch(() => props.activeTab, (newValue: string) => {
  if (props.activeTab == 'attendance') {
    getData()
  }
}, {
  immediate: true
})

onMounted(() => {
  initDate();
});
</script>

<style scoped lang="scss">
.content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;

  .el-popper.is-customized {
    /* Set padding to ensure the height is 32px */
    padding: 6px 12px;
    background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
  }

  .preDay {
    position: absolute;
    left: 0;
    background: rgba(0, 0, 0, 0.3);
    width: 40px;
    height: 80px;
    z-index: 99;
    bottom: 50%;
    border-radius: 0 5px 5px 0;
    cursor: pointer;
  }

  .nextDay {
    position: absolute;
    right: 0;
    background: rgba(0, 0, 0, 0.3);
    width: 40px;
    height: 80px;
    z-index: 99;
    bottom: 50%;
    border-radius: 5px 0 0 5px;
    cursor: pointer;
  }
}
</style>