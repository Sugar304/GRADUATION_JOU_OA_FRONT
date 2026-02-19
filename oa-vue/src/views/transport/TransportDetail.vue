<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/transport' }">
          运管视图
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/home/transport/detail/project/${data.projectId}`,
        query: $route.query}">
          <div style="font-weight: bolder; color: #41b883">项目: {{ data.projectName }} -- {{
              date?.getFullYear()
            }}年{{ date?.getMonth() + 1 }}月数据
          </div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div style="display: flex; flex-direction: column; width: 100%; height: 500px">
      <el-table :data="data.users" v-loading="dialogLoading" :row-style="getRowStyle"
                fit style="width: 100%; flex: 1">
        <el-table-column prop="username" label="工号" width="100"/>
        <el-table-column prop="realName" label="姓名" sortable width="80"/>
        <el-table-column prop="createdTime" label="日期" sortable width="150"
                         :formatter="(row: any, column: any, cellValue: any, index: any) => CommonUtil.formatUTCDateString(cellValue).slice(0, -3)"/>
        <el-table-column prop="invest" label="本日项目投入" width="120"/>
        <el-table-column prop="totalInvest" label="本日总投入" width="120"/>
        <el-table-column prop="absence" label="请假" min-width="100">
          <template v-slot:default="scope">
            <el-row v-if="scope.row.absence && scope.row.absence.absenceId" :gutter="10"
                    style="width: 100%; justify-content: start; align-items: start">
              <span>{{ CommonUtil.formatUTCDateString(scope.row.absence.startTime).slice(0, -3) }} - {{
                  CommonUtil.formatUTCDateString(scope.row.absence.endTime).slice(0, -3)
                }}</span>
              <el-tag style="margin-left: 5px">{{
                  absenceTypeOptions.find(
                      option => option.absenceType === scope.row.absence.absenceType
                  ).absenceName
                }}
              </el-tag>
            </el-row>
            <span v-else> N/A </span>
          </template>
        </el-table-column>
        <el-table-column label="投入比例" min-width="100">
          <template v-slot:default="scope">
              <span v-if="isWorkDay(scope.row.createdTime)">
                              {{ scope.row.invest }} / {{ (scope.row.totalInvest > 1) ? scope.row.totalInvest : 1 }} =
              {{ scope.row.invest / ((scope.row.totalInvest > 1) ? scope.row.totalInvest : 1) }}
              </span>
            <span v-else>
                周末(不计入)
              </span>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-form inline>
          <!--          <el-form-item label="当前项目总计实际投入">-->
          <!--            {{-->
          <!--              data.users.reduce((sum, obj) => {-->
          <!--                return sum + obj.invest;-->
          <!--              }, 0)-->
          <!--            }}-->
          <!--          </el-form-item>-->

          <!--          <el-form-item label="总计实际投入">-->
          <!--            {{-->
          <!--              data.users.reduce((sum, obj) => {-->
          <!--                return sum + obj.totalInvest;-->
          <!--              }, 0)-->
          <!--            }}-->
          <!--          </el-form-item>-->

          <!--          <el-form-item label="人力拆分比例">-->
          <!--            {{ (getTotalInvestRadio() / getWorkDays()).toFixed(4)}}-->
          <!--          </el-form-item>-->
        </el-form>

      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {useRoute, useRouter} from "vue-router";
import {onMounted, reactive, ref} from "vue";
import {listSampleAttendanceByProject} from "@/api/AttendanceApi";
import CommonUtil from "@/utils/CommonUtil";

const $router = useRouter()
const $route = useRoute()
const data = reactive<{
  projectId: string,
  projectName: string,
  users: any[]
}>({
  projectId: '',
  projectName: '',
  users: []
})
const date = ref<Date | null>(new Date($route.query.date as string))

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
  let _data = data.users
  _data = _data.filter(val => isWorkDay(val.createdTime))
  return _data.reduce((sum, obj) => {
    return sum + obj.invest / obj.totalInvest;
  }, 0)
}

function getRowStyle({row}) {
  if (row.createdTime) {
    if (!isWorkDay(row.createdTime)) {
      return {
        color: '#676767',
        backgroundColor: '#e8e6e6'
      }
    }
  }
}

function getData() {
  const param: {
    extra: any[]
  } = {
    extra: []
  }
  param.extra.push({
    type: "equal",
    field: "projectId",
    value: $router.currentRoute.value.params.projectId
  })

  // if (userId) {
  //   param.extra.push({
  //     type: "equal",
  //     field: "userId",
  //     value: userId,
  //   })
  // }
  //
  if (date.value) {
    const startTime = new Date(date.value.getFullYear(), date.value.getMonth(), 1, 0, 0, 0, 0);
    const endTime = new Date(date.value.getFullYear(), date.value.getMonth() + 1, 1, 0, 0, 0, -1);
    param.extra.push({
      type: "between",
      field: "date",
      value1: startTime,
      value2: endTime,
    })
  }
  listSampleAttendanceByProject(param).then((res) => {
    if (res.code === 200) {
      if (res.list && res.list.length == 1) {
        data.projectId = res.list[0].divisionId;
        data.projectName = res.list[0].projectName;
        data.users = res.list[0].users
      }
    }
  })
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
}
</style>