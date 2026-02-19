<template>
  <el-col class="container">
    <el-breadcrumb class="content-fixed" :separator-icon="ArrowRight">
      <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/attendance' }">
        工作日报
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/attendance/overview' }">
        <div style="font-weight: bolder; color: #41b883">考勤总览</div>
      </el-breadcrumb-item>
    </el-breadcrumb>

    <div style="width: 100%; padding-left: 12px; padding-right: 12px">
      <el-card style="margin-top: 42px">
        <el-row style="width: 100%; height: 100%; justify-content: space-around;">
          <div class="statistic-card">
            <el-statistic :value="common.dailyNum">
              <template #title>
                <div style="display: inline-flex; align-items: center">
                  昨日考勤人数
                  <el-tooltip
                      content="昨日提交日报总人数"
                      effect="dark"
                      placement="top"
                  >
                    <el-icon :size="12" style="margin-left: 4px">
                      <Warning/>
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-statistic>
            <div class="statistic-footer">
              <div v-if="common.dailyRadio >= 1" class="footer-item">
                <span>相较前天 </span>
                <span class="green">
              {{ ((common.dailyRadio - 1) * 100).toFixed(2) }} %
              <el-icon>
                <CaretTop/>
              </el-icon>
              </span>
              </div>
              <div v-else class="footer-item">
                <span>相较前天 </span>
                <span class="red">
              {{ common.dailyRadio ? ((common.dailyRadio - 1) * 100).toFixed(2) : 0 }} %
              <el-icon>
                <CaretBottom/>
              </el-icon>
              </span>
              </div>
            </div>
          </div>
          <div class="statistic-card">
            <el-statistic :value="common.dailyInvest">
              <template #suffix>
                <span style="font-size: 15px">人天</span>
              </template>
              <template #title>
                <div style="display: inline-flex; align-items: center">
                  昨日人力投入
                  <el-tooltip
                      content="昨日提交日报总投入(人天)"
                      effect="dark"
                      placement="top"
                  >
                    <el-icon :size="12" style="margin-left: 4px">
                      <Warning/>
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-statistic>
            <div class="statistic-footer">
              <div v-if="common.dailyInvestRadio >= 1" class="footer-item">
                <span>相较前天 </span>
                <span class="green">
              {{ ((common.dailyInvestRadio - 1) * 100).toFixed(2) }} %
              <el-icon>
                <CaretTop/>
              </el-icon>
            </span>
              </div>
              <div v-else class="footer-item">
                <span>相较前天 </span>
                <span class="red">
              {{ common.dailyInvestRadio ? ((common.dailyInvestRadio - 1) * 100).toFixed(2) : 0 }} %
              <el-icon>
                <CaretBottom/>
              </el-icon>
              </span>
              </div>
            </div>
          </div>
          <div class="statistic-card">
            <el-statistic :value="(common.monthInvest/22).toFixed(2)">
              <template #suffix>
                <span style="font-size: 15px">人月</span>
              </template>
              <template #title>
                <div style="display: inline-flex; align-items: center">
                  {{ month() }} 月投入详情
                  <el-tooltip
                      :content="`${month()}月投入总计`"
                      effect="dark"
                      placement="top"
                  >
                    <el-icon :size="12" style="margin-left: 4px">
                      <Warning/>
                    </el-icon>
                  </el-tooltip>
                </div>
              </template>
            </el-statistic>
            <div class="statistic-footer">
              <div v-if="common.monthInvestRadio >= 1" class="footer-item">
                <span>相较上月</span>
                <span class="green">
              {{ ((common.monthInvestRadio - 1) * 100).toFixed(2) }} %
              <el-icon>
                <CaretTop/>
              </el-icon>
            </span>
              </div>
              <div v-else class="footer-item">
                <span>相较上月</span>
                <span class="red">
              {{ ((common.monthInvestRadio - 1) * 100).toFixed(2) }} %
              <el-icon>
                <CaretBottom/>
              </el-icon>
            </span>
              </div>
            </div>
          </div>
          <div class="statistic-card">
            <el-statistic :value="common.todayNum" title="New transactions today">
              <template #title>
                <div style="display: inline-flex; align-items: center">
                  今日已考勤人数
                </div>
              </template>
            </el-statistic>
            <div class="statistic-footer">
              <div class="footer-item">
                <span>今日人力投入</span>
                <span class="green">
                {{ common.todayInvest }}
              </span>
                <span>人天</span>
              </div>
            </div>
          </div>
        </el-row>
      </el-card>
      <CustomTitle color="#000000" title="">
      </CustomTitle>
      <el-row style="width: 100%; height: 700px;justify-content: space-between">
        <el-card style="width: 44%; height: 100%; min-width: 600px">
          <ECharts ref="eCharts_lob_ref" :option="options_invest_lob" element="chart_lob" height="640px" width="100%"></ECharts>
        </el-card>
        <el-card style="width: 54%; height: 100%; min-width: 600px">
          <ECharts :option="options_invest_project" element="chart_project" height="640px" width="100%"></ECharts>
        </el-card>
      </el-row>
      <CustomTitle color="#000000" title="">
      </CustomTitle>
      <el-row style="width: 100%; height: 600px;justify-content: space-between">
        <el-card style="width: 44%; min-width: 400px">
          <ECharts :option="options_invest_module" element="chart_module" height="550px" width="100%"></ECharts>
        </el-card>

        <el-card style="width: 54%; height: 100%; min-width: 600px">
          <ECharts :option="options_invest_human" element="chart_human" height="550px" width="100%"></ECharts>
        </el-card>

      </el-row>
      <CustomTitle color="#000000" title=""/>
      <el-row style="width: 100%; justify-content: space-between; padding-bottom: 20px; height: 680px;">
        <el-card style="width: 44%; min-width: 500px">
          <el-row style="width: 100%; height: 100%;">
            <ECharts :option="options_invest_user" element="chart_user" height="500px" width="100%"></ECharts>
          </el-row>
          <el-row>
            <el-form>
              <el-form-item label="平均加班强度" prop="assetName">
                <el-input v-model="average_intensity" disabled></el-input>
              </el-form-item>
              <el-form-item label="投入前列人员">
                <el-row style="width: 100%;flex-wrap: wrap">
                  <el-row v-for="(item) in sortedUsers" style="align-items: center;margin-right: 20px">
                    <el-text style="margin-right: 10px">{{ item.realName }}</el-text>
                    <el-tag style="width: 50px">{{ item.adjustedInvest }}</el-tag>
                  </el-row>
                </el-row>
              </el-form-item>
            </el-form>
          </el-row>
        </el-card>
        <el-card class="count-card" style="width: 54%; min-width: 500px; height: 100%;">
          <el-carousel :motion-blur="true" interval="5000" :autoplay="!dialogVisible" indicator-position="outside"
                       style="width: 100%; height: 100%">
            <el-carousel-item style="width: 100%; height: 100%">
              <el-col
                  style="width: 100%; height: 100%; justify-content: start; background-color: #ffffff; border-radius: 20px;">
                <el-row style="width: 100%; justify-content: space-between">
                  <h4 style="font-weight: bolder; height: 30px; color: #ff7744">
                    昨日未打卡用户
                    <!--时间-->
                    <span>
                      ({{ CommonUtil.formatDate(date_user_no).slice(0, -8) }})
                    </span>
                  </h4>
                  <!--                  <el-switch-->
                  <!--                      v-model="mode_user_no"-->
                  <!--                      class="ml-2"-->
                  <!--                      inline-prompt-->
                  <!--                      style="&#45;&#45;el-switch-on-color: #8de4b2; &#45;&#45;el-switch-off-color: #73bdcb"-->
                  <!--                      active-text="每日"-->
                  <!--                      inactive-text="每月"-->
                  <!--                      active-value="day"-->
                  <!--                      inactive-value="month"-->
                  <!--                  />-->
                  <svg @click="setDate(AttendanceOverViewMode.USERNOTATTENDANCE)" width="18" height="18"
                       viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16"
                        fill="none" stroke="black"/>
                  </svg>
                </el-row>


                <el-divider style="height: 20px; margin: 10px 0;"></el-divider>

                <div class="content-scrollbar" v-infinite-scroll="load"
                     style="overflow: auto; list-style: none; height: 550px">
                  <div class="grid-container">
                    <div class="grid-item" v-for="item in users" :key="item.userId">
                      {{ item.realName }}
                    </div>
                    <!--                    <div class="grid-item" v-for="item in users" :key="item.userId">-->
                    <!--                      {{ item.deptName }}-->
                    <!--                    </div>-->
                  </div>
                </div>
              </el-col>
            </el-carousel-item>

            <el-carousel-item style="width: 100%; height: 100%">
              <el-col
                  style="width: 100%; height: 100%; justify-content: start; background-color: #ffffff; border-radius: 20px;">
                <el-row style="width: 100%; justify-content: space-between">
                  <h4 style="font-weight: bolder; height: 30px; color: #ff7744">
                    补打卡人员Top10
                    <!--时间-->
                    <span>
                      ({{options_replace_attendance_top_subtext}})
                    </span>
                  </h4>
                  <svg @click="setDate(AttendanceOverViewMode.USERREPLACEATTENDANCETOP)" width="18" height="18"
                       viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16"
                        fill="none" stroke="black"/>
                  </svg>
                </el-row>
                <el-divider style="height: 20px; margin: 10px 0;"></el-divider>

                <div class="content-scrollbar" v-infinite-scroll="load"
                     style="overflow: auto; list-style: none; height: 550px;display: flex;align-items: center;justify-content: center;">
                  <div style="width: 90%;height: 90%;" id="replaceAttendanceTop"></div>
                </div>

              </el-col>
            </el-carousel-item>

            <el-carousel-item style="width: 100%; height: 100%">
              <el-col
                  style="width: 100%; height: 100%; justify-content: start; background-color: #ffffff; border-radius: 20px;">
                <el-row style="width: 100%; justify-content: space-between">
                  <h4 style="font-weight: bolder; height: 30px; color: #ff7744">
                    日报未确认项目
                    <!--日期-->
                    <span>
                      ({{ CommonUtil.formatDate(date_project_no).slice(0, -8) }})
                    </span>
                  </h4>
                  <svg @click="setDate(AttendanceOverViewMode.PROJECTNOATT)" width="18" height="18" viewBox="0 0 24 24"
                       xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16"
                        fill="none" stroke="black"/>
                  </svg>
                </el-row>
                <el-divider style="height: 20px; margin: 10px 0;"></el-divider>
                <div class="content-scrollbar" v-infinite-scroll="load"
                     style="overflow: auto; list-style: none; height: 550px">
                  <div v-for="project in projects" :key="project.projectId" style="font-size: 13px;">
                    {{ project.projectDivisionName }} —— {{ project.projectManagerName }}
                  </div>
                </div>
              </el-col>
            </el-carousel-item>
          </el-carousel>
        </el-card>
      </el-row>

    </div>

    <el-dialog
        v-model="dialogVisible"
        style="border-radius: 20px"
        title="Warning"
        width="640"
        center
    >
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header" style="display: flex; flex-direction: row; justify-content: center">
          <h4 v-if="mode == AttendanceOverViewMode.INVEST_HUMAN" :id="titleId" :class="titleClass">
            请选择人力资源项目投入日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_MODULE" :id="titleId" :class="titleClass">
            请选择模块开发投入日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_USER" :id="titleId" :class="titleClass">
            请选择人员工作饱和度日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_PROJECT" :id="titleId" :class="titleClass">
            请选择业务线投入日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_LOB" :id="titleId" :class="titleClass">
            请选择业务线投入日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.USERNOTATTENDANCE" :id="titleId" :class="titleClass">
            筛选日期与部门查看未打卡用户</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.PROJECTNOATT" :id="titleId" :class="titleClass">
            请选择未确认日报项目筛选日期</h4>
          <h4 v-else-if="mode == AttendanceOverViewMode.USERREPLACEATTENDANCETOP" :id="titleId" :class="titleClass">
            筛选日期与部门查看补打卡用户</h4>
        </div>
      </template>
      <div style="width: 640px; display: flex; flex-direction: column; justify-content: center; align-items: center">
        <el-date-picker
            v-if="mode == AttendanceOverViewMode.INVEST_HUMAN"
            v-model="date_human"
            :shortcuts="shortcuts"
            end-placeholder="End date"
            range-separator="To"
            size="large"
            start-placeholder="Start date"
            type="daterange"
            unlink-panels
            style="width: 500px"
        />
        <el-date-picker
            v-else-if="mode == AttendanceOverViewMode.INVEST_MODULE"
            v-model="date_module"
            :shortcuts="shortcuts"
            end-placeholder="End date"
            range-separator="To"
            size="large"
            start-placeholder="Start date"
            type="daterange"
            unlink-panels
        />
        <el-date-picker
            v-else-if="mode == AttendanceOverViewMode.INVEST_USER"
            v-model="date_user"
            :shortcuts="shortcuts"
            end-placeholder="End date"
            range-separator="To"
            size="large"
            start-placeholder="Start date"
            type="daterange"
            unlink-panels
        />
        <el-date-picker
            v-if="mode == AttendanceOverViewMode.INVEST_PROJECT"
            v-model="date_project"
            :shortcuts="shortcuts"
            end-placeholder="End date"
            range-separator="To"
            size="large"
            start-placeholder="Start date"
            type="daterange"
            unlink-panels
        />
        <el-col v-if="mode == AttendanceOverViewMode.INVEST_LOB">
          <el-date-picker
              clearable
              v-model="date_lob_template"
              type="month"
              placeholder="请选择月份"
              style="margin-right: 20px"
              @change="handleDateChange"
          >

          </el-date-picker>
        </el-col>
        <div v-if="mode == AttendanceOverViewMode.USERNOTATTENDANCE" style="display: flex;flex-direction: column;">
          <el-date-picker
              v-model="date_user_no"
              :shortcuts="shortcuts"
              end-placeholder="End date"
              range-separator="To"
              size="large"
              start-placeholder="Start date"
              type="date"
              unlink-panels
          />
          <el-form-item style="margin-top: 20px;">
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
                style="min-width: 250px; line-height: 20px;"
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
        </div>

        <div v-if="mode == AttendanceOverViewMode.USERREPLACEATTENDANCETOP" style="display: flex;flex-direction: column;">
          <el-date-picker
              v-model="data_replace"
              :shortcuts="shortcuts"
              end-placeholder="End date"
              range-separator="To"
              size="large"
              start-placeholder="Start date"
              type="daterange"
              unlink-panels
          />
          <el-form-item style="margin-top: 20px;">
            <el-tree-select
                v-model="replaceDepts"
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
                style="min-width: 250px; line-height: 20px;"
                ref="replaceDeptTreeSelectRef"
                @check="handleDeptCheck"
            >
              <template v-slot="data">
                <div style="font-size: 13px">
                  {{ data.data.label }}
                </div>
              </template>
            </el-tree-select>
          </el-form-item>
        </div>
        <el-date-picker
            v-if="mode == AttendanceOverViewMode.PROJECTNOATT"
            v-model="date_project_no"
            :shortcuts="shortcuts"
            end-placeholder="End date"
            range-separator="To"
            size="large"
            start-placeholder="Start date"
            type="date"
            unlink-panels
        />
      </div>
      <template #footer>
        <div class="dialog-footer"
             style="display: flex; flex-direction: row; justify-content: space-between; padding-left: 33%; padding-right: 33%">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="hideDialog()">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
  </el-col>
</template>

<script lang="ts" setup>
import {ArrowRight, CaretBottom, CaretTop, Warning,} from '@element-plus/icons-vue'
import CustomTitle from "@/views/components/CustomTitle.vue";
import ECharts from "@/components/ReEcharts/index.vue"
import {onMounted, reactive, ref, nextTick} from "vue";
import {
  listProjectNoAtt,
  listUserNotAttendance,
  listUserReplaceAttendance,
  overviewAttendance
} from "@/api/AttendanceApi";
import CommonUtil from "@/utils/CommonUtil";
import {AttendanceOverViewMode} from "@/model/enum/AttendanceOverViewMode";
import {getLastWorkDay} from "@/api/SysDateApi";
import {getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions, collectAllSubDeptIds} from "@/utils/TreeBuilder";
import * as echarts from 'echarts';

const users = ref<{
  userId: string;
  username: string;
  realName: string;
  // deptName: string;
}[]>([])

const projects = ref<any[]>([])

const projectInvest = ref<{
  projectId: string,
  projectName: string,
  invest: number
}[]>([])

const userInvest = ref([])

const mode = ref<AttendanceOverViewMode | null>(null)

const mode_user_no = ref<string>('day')

const colors = ['#5470C6', '#91CC75', '#EE6666'];

const dialogVisible = ref(false)

const date_user_no = ref<Date>(new Date())
const date_project_no = ref<Date>(new Date())
const date_human = ref<Date[]>([])
const date_project = ref<Date[]>([])
const date_module = ref<Date[]>([])
const date_user = ref<Date[]>([])
const data_replace = ref<Date[]>([])
const date_replace_top = ref<Date[]>([])
const date_lob = ref<Date[]>([])
const date_lob_template = ref<Date>(new Date())

const shortcuts = ref<any[]>([])

const options_replace_attendance_top_subtext = ref('')
const average_intensity = ref("0.58")
const sortedUsers = ref<any[]>([])

// const dept = ref<any[]>([])

const depts = ref<string[]>([])
const replaceDepts = ref<string[]>([])
const deptOptions = ref<any[]>([])
const allDepts = ref<any[]>([])
const eCharts_lob_ref = ref<any>()
const common = reactive<{
  todayNum: number,
  todayInvest: number,
  dailyNum: number,
  dailyRadio: number,
  dailyInvest: number,
  dailyInvestRadio: number,
  monthInvest: number,
  monthInvestRadio: number
}>({
  todayNum: 0,
  todayInvest: 0,
  dailyNum: 0,
  dailyRadio: 0,
  dailyInvest: 0,
  dailyInvestRadio: 0,
  monthInvest: 0,
  monthInvestRadio: 0
})
const options_invest_user = reactive({
  title: {
    text: '人员工作饱和度',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  tooltip: {
    trigger: 'axis',
    formatter: function (params: any[]) {
      return ` <div style="display: flex; flex-direction: column;align-items: start;">
                    <div style="display: flex; align-items: center;">
                        <div style="font-size: 14px; font-weight: bold;">${params[0].name}(${params[0].data[1]})</div>
                    </div>
                    <div style="display: flex; align-items: center;">
                        <div style="width: 12px; height: 12px; background-color: ${params[0].color}; margin-right: 8px;"></div>
                        <div style="font-size: 12px">饱和度: ${params[0].data[4].slice(0, -4)}%</div>
                    </div>
                                                <div style="display: flex; align-items: center;">
                        <div style="width: 12px; height: 12px; background-color: ${params[1].color}; margin-right: 8px;"></div>
                    <div style="font-size: 12px">实际投入: ${params[1].data[3].slice(0, -4)}人天</div>
                    </div>
                  </div>`
    },
    axisPointer: {
      type: 'cross',
      crossStyle: {
        color: '#999'
      }
    }
  },
  toolbox: {
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_USER)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      magicType: {show: true, type: ['line', 'bar'], title: {line: '折线视图', bar: '柱状视图'}},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  legend: {
    data: ['饱和度', '实际投入']
  },
  dataset: {
    source: [
      ['userId', 'username', 'realName', 'realInvest', 'adjustedInvest'],
      ...[userInvest]
    ]
  },
  dataZoom: [
    {
      type: 'slider',
      xAxisIndex: 0,
      // yAxisIndex: 0,
      show: false,
      width: 10,      // 设置滚动条的宽度
      right: 0,       // 将滚动条固定在右边
      startValue: 0,
      endValue: 10,
      handleSize: 10,
      handleStyle: {
        color: '#a6c84c',
        borderColor: '#ffffff',
        borderWidth: 1
      },
      textStyle: {
        color: '#333'
      },
      zoomLock: true,
      disabled: true
    },
    {
      // 没有下面这块的话，只能拖动滚动条，
      // 鼠标滚轮在区域内不能控制外部滚动条
      type: "inside",
      xAxisIndex: 0,
      // yAxisIndex: 0,
      zoomOnMouseWheel: false,
      moveOnMouseMove: true,
      moveOnMouseWheel: true,
    }
  ],
  grid: {containLabel: true, top: 100},
  xAxis: {
    type: 'category', axisLabel: {
      rotate: 90 // 将 x 轴标签旋转 90 度
    }
  },
  yAxis: [
    {
      name: '人力饱和度(%)', type: 'value', position: 'left', axisLabel: {
        formatter: '{value} %'

      },
      min: 0, // 纵坐标最小值
      max: 150, // 纵坐标最大值
      interval: 20, // 纵
      nice: true
    },
    {
      name: '人力投入(人天)', type: 'value', position: 'right',
      min: 0, // 纵坐标最小值
      max: 10, // 纵坐标最大值
      interval: 1, // 纵
      nice: true
    }
  ],
  series: [
    {
      name: '饱和度',
      type: 'line',
      yAxisIndex: 0,
      encode: {
        x: 'realName',
        y: 'adjustedInvest'
      }
    },
    {
      name: '实际投入',
      type: 'bar',
      yAxisIndex: 1,
      encode: {
        x: 'realName',
        y: 'realInvest'
      },
      barGap: '20%',  // 控制柱状图之间的间距
      barCategoryGap: '30%'
    }
  ]
})

const options_invest_human = reactive({
  title: {
    text: '人力资源项目分布图',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  legend: {
    type: 'scroll',
    orient: 'vertical',
    itemWidth: 5,
    right: 0,
    top: 40,
    bottom: 20,
    textStyle: {
      width: 130, // 设置图例文字区域的宽度
      overflow: 'truncate' // 当文字超出宽度时显示省略号
    }
  },
  toolbox: {
    show: true,
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_HUMAN)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  tooltip: {
    trigger: 'item',
    formatter: '{b}</br>总投入: {c} ({d}%)'
  },
  series: [
    {
      name: 'Module Chart',
      type: 'pie',
      radius: [20, 180],
      center: ['40%', '50%'],
      roseType: 'area',
      itemStyle: {
        borderRadius: 8
      },
      data: []
    }
  ]
})

const options_invest_module = reactive({
  title: {
    text: '模块开发投入图',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    }
  },
  tooltip: {
    trigger: 'item',
  },
  toolbox: {
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_MODULE)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  legend: {
    top: 'bottom',
    // bottom: 10,
    left: 'left'
  },
  series: [
    {
      type: 'pie',
      radius: '65%',
      center: ['50%', '40%'],
      selectedMode: 'single',
      top: '20',
      data: []
    }
  ]
})

const options_invest_project = reactive<any>({
  title: {
    text: '项目-业务线投入分布图',
    subtext: '',
    textStyle: {
      fontSize: 14,
      align: 'center'
    },
    subtextStyle: {
      align: 'center',
    },
  },
  visualMap: {
    type: 'continuous',
    min: 0,
    max: 200,
    inRange: {
      color: ['#ee6666', '#ffdc60', '#9edf7f', '#00bcc4', '#5c7bd9']
    }
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params: any) {
      const color = params.color;
      const name = params.name;
      const lobInvest = params.data.lobInvest
      if (lobInvest) {
        const lobRadio = params.data.lobRadio
        return ` <div style="display: flex; flex-direction: column;align-items: start;">
                    <div style="display: flex; align-items: center;">
                        <div style="width: 12px; height: 12px; background-color: ${color}; margin-right: 8px;"></div>
                        <div style="font-size: 14px; font-weight: bold;">${name}</div>
                    </div>
                    <div style="font-size: 12px">业务线投入: ${lobInvest}人天</div>
                    <div style="font-size: 12px">投入占比: ${lobRadio}%</div>
                  </div>`
      } else {
        const value = params.value;
        const radioOfLob = params.data.radioOfLob
        const radioOfProject = params.data.radioOfProject
        return ` <div style="display: flex; flex-direction: column; align-items: start;">
                    <div style="display: flex; align-items: center;">
                        <div style="width: 12px; height: 12px; background-color: ${color}; margin-right: 8px;"></div>
                        <div style="font-size= 14px;font-weight: bold;">${name}</div>
                    </div>
                    <div style="font-size: 12px">项目投入: ${value}人天</div>
                    <div style="font-size: 12px">业务线投入占比: ${radioOfLob}%</div>
                    <div style="font-size: 12px">总投入占比: ${radioOfProject}%</div>
                  </div>`
      }
    }
  },
  toolbox: {
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_PROJECT)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  series: {
    type: 'sunburst',
    data: [],
    center: ['50%', '50%'],
    radius: [0, '95%'],
    sort: undefined,
    emphasis: {
      focus: 'ancestor'
    },
    levels: [
      {},
      {
        r0: '15%',
        r: '35%',
        itemStyle: {
          borderWidth: 2
        },
        label: {
          rotate: 'tangential'
        }
      },
      {
        r0: '35%',
        r: '80%',
        label: {
          align: 'right'
        }
      },
      {
        r0: '80%',
        r: '82%',
        label: {
          position: 'outside',
          padding: 3,
          silent: false
        },
        itemStyle: {
          borderWidth: 3
        }
      }
    ]
  }
})

const options_invest_lob = reactive<any>({
  title: {
    text: '业务线投入分布图',
    subtext: '',
    textStyle: {
      fontSize: 14,
      align: 'center'
    },
    subtextStyle: {
      align: 'center',
    },
  },
  legend: {
    top: 'bottom',
    bottom: 10,
    left: 'left'
  },
  /*  visualMap: {
      show: false,
      min: 80,
      max: 600,
      inRange: {
        color: ['#ee6666', '#ffdc60', '#9edf7f', '#00bcc4', '#5c7bd9']
      }
    },*/
  tooltip: {
    trigger: 'item',
    show: true,
    // alwaysShowContent: true,
    formatter: function (params: any) {
      let lobName = params.data.name;
      let invest = params.data.value;
      let radio = params.data.radio;

      return ` <div style="display: flex; flex-direction: column; align-items: start;">
                    <div style="font-size: 12px">业务线: ${lobName}</div>
                    <div style="font-size: 12px">业务线投入: ${invest}人月</div>
                    <div style="font-size: 12px">投入占比: ${radio}%</div>
                  </div>`
    }
  },
  toolbox: {
    feature: {
      myAllYear: {
        show: true,
        title: '年度工时',
        icon: 'path://M10,10 A40,40 0 1,1 90,10 A40,40 0 1,1 10,10 M50,10 L50,50 L90,50', // 圆形表示循环，L 代表线条
        onclick: function (){
          showLobByYear();
        }
      },
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_LOB)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  series: {
    name: '业务线投入',
    type: 'pie',
    data: [],
    center: ['50%', '50%'],
    radius: '40%',
    selectedMode: 'series ',
    // roseType: 'radius',
    label: {
      formatter: function (params: any) {
        return ` {name|${params.data.name}}\n{hr1|}\n投入：{value|${params.data.value}}人月\n{hr2|}\n占比：{radio|${params.data.radio}}%`
      },
      show: true,
      color: 'rgba(0, 0, 0, 0.5)',
      fontSize: 15,
      borderWidth: 1,
      borderRadius: 4,
      borderColor: '#777',
      align: 'left',
      width: 120,
      fontsize: 10,
      rich: {
        name: {
          fontSize: 12,
          lineHeight: 20, // 设置行高
          align: 'center', // 文本居中对齐
          fontWeight: 'bold',
          padding: [0, 5, 0, 5], // 文本内边距
          width: 'auto',
        },
        value: {
          fontSize: 10,
          lineHeight: 20,
          align: 'left',
          fontWeight: 'bold',
          padding: [0, 5, 0, 0],
          width: '150px',
        },
        radio: {
          fontSize: 10,
          lineHeight: 20,
          align: 'left',
          padding: [0, 5, 0, 10],
          width: 'auto',
        },
        hr1: {
          borderColor: '#777',
          width: '100%',
          borderWidth: 0.5,
          height: 0
        },
        hr2: {
          borderColor: '#777',
          width: '100%',
          borderWidth: 0.2,
          height: 0
        },
      },
    },
    labelLine: {
      show: true,
      showAbove: true,
      lineStyle: {
        width: 1,
        type: 'solid',
      },
      minTurnAngle: 90,
      // smooth: 0.6,
      length: 25,  // 修改线条长度
      length2: 25  // 修改线条第二段长度
    },
  },
})

const options_replace_attendance_top = reactive<any>({
  title: {
    text: '',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  tooltip: {
    trigger: 'axis',
    formatter: function (params: any[]) {
      // 重点修复：通过 params[0].data 访问数据项
      const dataItem = params[0].data;
      return `
        <div style="display: flex; flex-direction: column;align-items: start;">
          <div style="display: flex; align-items: center;">
            <div style="font-size: 14px; font-weight: bold;">
              ${dataItem.realName} (${dataItem.username})
            </div>
          </div>
          <div style="display: flex; align-items: center;">
            <div style="width: 12px; height: 12px; background-color: #91CC75; margin-right: 8px;"></div>
            <div style="font-size: 12px">补打卡次数: ${dataItem.replaceCount} 次</div>
          </div>
        </div>
      `;
    },
  },
  dataset: [
    {
      dimensions: [],
      source: [],
    },
    {
      transform: {
        type: 'sort',
        config: { dimension: 'replaceCount', order: 'desc' }
      }
    }
  ],
  xAxis: {
    type: 'category',
    axisLabel: { interval: 0, rotate: 90 }
  },
  yAxis: {
    name: '补打卡次数', type: 'value', position: 'left',
  },
  series: {
    type: 'bar',
    encode: { x: 'realName', y: 'replaceCount' },
    datasetIndex: 1,
    itemStyle: {
      color: '#91CC75'
    }
  }
})

const load = () => {
}

const month = () => {
  const date = new Date()
  date.setMonth(date.getMonth() - 1)
  return (date.getMonth() + 1)
}

interface DataValue {
  text: string;
  value: () => Date[];
}

// const handleNodeClick = () => {
//   // 保存当前状态作为“旧值”
//   const previousDeptIds = [...depts.value]
//
//   nextTick().then(() => {
//     const currentDeptIds = depts.value
//
//     // 找出新增的 deptId（current 中有但 previous 没有的）
//     const addedDeptIds = currentDeptIds.filter(id => !previousDeptIds.includes(id))
//
//     if (addedDeptIds.length > 0) {
//       console.log('新增的 deptId:', addedDeptIds[0]) // 或者处理多个新增的情况
//       const result = collectAllSubDeptIds(allDepts.value, addedDeptIds[0])
//       depts.value = [...new Set([...depts.value, ...result])]
//     }
//   })
// }

function handleDateChange(value: any){
  const currentDate = new Date(value);
  // 获取当前日期的年和月
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  date_lob.value[0] = new Date(year, month, 1);
  date_lob.value[1] = new Date(year, month + 1, 0);
}
function setDate(type: AttendanceOverViewMode) {
  mode.value = type
  shortcuts.value = []
  const date = new Date()
  switch (type) {
    case AttendanceOverViewMode.INVEST_HUMAN:
      for (let i = date.getMonth(); i >= 0; i--) {
        shortcuts.value.push({
          text: (i == date.getMonth()) ? '本月' : `${(new Date()).getFullYear()}年${i + 1}月`,
          value: () => {
            const date = new Date()
            const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
            const end = new Date(date.getFullYear(), (i == date.getMonth()) ? i : (i + 1), (i == date.getMonth()) ? date.getDate() : 0, 0, 0, 0, 0)
            return [start, end]
          }
        })
      }
      break
    case AttendanceOverViewMode.INVEST_MODULE:
      for (let i = date.getMonth(); i >= 0; i--) {
        shortcuts.value.push({
          text: (i == date.getMonth()) ? '本月' : `${(new Date()).getFullYear()}年${i + 1}月`,
          value: () => {
            const date = new Date()
            const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
            const end = new Date(date.getFullYear(), (i == date.getMonth()) ? i : (i + 1), (i == date.getMonth()) ? date.getDate() : 0, 0, 0, 0, 0)
            return [start, end]
          }
        })
      }
      break
    case AttendanceOverViewMode.INVEST_USER:
      shortcuts.value.push({
        text: '上周',
        value: () => {
          const date = new Date()
          const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() - 6)
          const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay())
          return [start, end]
        }
      })
      break
    case AttendanceOverViewMode.INVEST_LOB:
      for (let i = date.getMonth(); i >= -1; i--) {
        const dataArr: DataValue = {
          text: '',
          value: () => {
            return []
          },
        }
        if (i == date.getMonth()) {
          dataArr.text = '本月';
          dataArr.value = () => {
            const date = new Date()
            const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
            const end = new Date(date.getFullYear(), date.getMonth(), date.getDate())
            return [start, end]
          }
        } else if (i == -1) {
          dataArr.text = '本年度';
          dataArr.value = () => {
            const date = new Date()
            const start = new Date(date.getFullYear(), 0, 1, 0, 0, 0, 0)
            const end = new Date(date.getFullYear(), date.getMonth(), date.getDate())
            return [start, end]
          }
        } else {
          dataArr.text = `${(new Date()).getFullYear()}年${i + 1}月`;
          dataArr.value = () => {
            const date = new Date()
            const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
            const end = new Date(date.getFullYear(), (i == date.getMonth()) ? i : (i + 1), (i == date.getMonth()) ? date.getDate() : 0, 0, 0, 0, 0)
            return [start, end]
          }
        }
        shortcuts.value.push(dataArr)
      }
      break

    case AttendanceOverViewMode.USERREPLACEATTENDANCETOP:
  }
  dialogVisible.value = true
}

function hideDialog() {
  if (mode.value) {
    getData(mode.value)
  }
  dialogVisible.value = false
}

function getUsers() {
  const date = date_user_no.value
  date.setHours(0, 0, 0, 0)
  const data = {
    date: date,
    depts: depts.value
  }
  listUserNotAttendance(data).then(res => {
    if (res.code === 200) {
      users.value = res.list
    }
  })
}
function getReplaceUsers() {
  data_replace.value[0].setHours(0, 0, 0, 0)
  data_replace.value[1].setHours(0, 0, 0, 0)
  const data = {
    dateStart: data_replace.value[0],
    dateEnd: data_replace.value[1],
    depts: replaceDepts.value
  }
  console.log(data)
  listUserReplaceAttendance(data).then(res => {
    console.log(res)
    options_replace_attendance_top_subtext.value = `${CommonUtil.formatDate(data_replace.value[0], '-').slice(0, -8)} - ${CommonUtil.formatDate(data_replace.value[1], '-').slice(0, -8)}`
    options_replace_attendance_top.dataset[0].dimensions = ['userId', 'userName', 'realName', 'replaceCount']
    options_replace_attendance_top.dataset[0].source = res.list

    if (res.list.length > 0) {
      let Chart = echarts.init(document.getElementById("replaceAttendanceTop"));

      Chart.setOption(options_replace_attendance_top);
    } else {
      if (document.getElementById("replaceAttendanceTop")) {
        document.getElementById("replaceAttendanceTop").innerHTML = `
      <span>${CommonUtil.formatDate(data_replace.value[0], '-').slice(0, -8)} - ${CommonUtil.formatDate(data_replace.value[1], '-').slice(0, -8)} 时间段无补打卡人员</span>`
      }
   }
  })
}

function getProjects() {
  const date = date_project_no.value
  date.setHours(0, 0, 0, 0)
  listProjectNoAtt(date).then(res => {
    if (res.code === 200) {
      projects.value = res.list
    }
  })
}



function showLobByYear(){
  const date = new Date()

  const startTime = new Date(date.getFullYear(), 0, 1)
  const endTime = new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999);

  date_lob.value[0] = startTime;
  date_lob.value[1] = endTime;

  getData(AttendanceOverViewMode.INVEST_LOB);
}

function getData(mode: AttendanceOverViewMode) {
  switch (mode) {
    case AttendanceOverViewMode.INVEST_PROJECT:
      let endTime_project = new Date(date_project.value[1]);
      endTime_project.setHours(23, 59, 59, 999);
      overviewAttendance(AttendanceOverViewMode.INVEST_PROJECT, {
        value1: date_project.value[0],
        value2:  endTime_project
      }).then(res => {
        if (res.code === 200) {
          options_invest_project.title.subtext = `${CommonUtil.formatDate(date_project.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_project.value[1], '/').slice(0, -8)}`
          const temp: any[] = []
          let totalInvest: number = res.list.reduce((accumulator: number, currentItem: any) => {
            // 计算当前项的 children 中所有 value 的总和
            const childrenSum = currentItem.projects.reduce((childAcc: number, child: any) => {
              return childAcc + child.invest;
            }, 0)
            return accumulator + childrenSum;
          }, 0)
          for (let lob of res.list) {
            let lobInvest: number = lob.projects.reduce((accumulator: number, currentItem: any) => {
              return accumulator + currentItem.invest;
            }, 0)
            let children: any[] = []
            for (let project of lob.projects) {
              children.push({
                name: project.projectName,
                value: project.invest,
                radioOfLob: ((project.invest / lobInvest) * 100).toFixed(2),
                radioOfProject: ((project.invest / totalInvest) * 100).toFixed(2)
              })
            }
            temp.push({
              name: lob.lobName,
              lobInvest: lobInvest,
              lobRadio: ((lobInvest / totalInvest) * 100).toFixed(2),
              children: children
            })
          }
          options_invest_project.series.data = temp
        }
      })
      break;
    case AttendanceOverViewMode.INVEST_LOB:
      let endTime_lob = new Date(date_lob.value[1]);
      endTime_lob.setHours(23, 59, 59, 999);
      overviewAttendance(AttendanceOverViewMode.INVEST_LOB, {
        value1: date_lob.value[0],
        value2: endTime_lob
      }).then(res => {
        if (res.code == 200) {
          let totalInvest: number = 0;
          res.list.forEach((item: any) => {
            totalInvest = totalInvest + item.invest;
          })
          options_invest_lob.series.data = res.list.map((item: any) => (item.lobId ? {
            value: item.invest.toFixed(2),
            name: item.lobName,
            radio: ((item.invest / totalInvest) * 100).toFixed(2),
          } : undefined))
          options_invest_lob.title.subtext = `${CommonUtil.formatDate(date_lob.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_lob.value[1], '/').slice(0, -8)}`
        }
      });
      break;
    case AttendanceOverViewMode.INVEST_HUMAN:
      overviewAttendance(AttendanceOverViewMode.INVEST_HUMAN, {
        value1: date_human.value[0],
        value2: date_human.value[1]
      }).then(res => {
        if (res.code === 200) {
          projectInvest.value = res.list
          options_invest_human.title.subtext = `${CommonUtil.formatDate(date_human.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_human.value[1], '/').slice(0, -8)}`
          options_invest_human.series[0].data = res.list.map((item: any) => ({
            value: item.invest ? item.invest : 0,
            name: item.projectName
          }))
        }
      })
      break;
    case AttendanceOverViewMode.INVEST_MODULE:
      overviewAttendance(AttendanceOverViewMode.INVEST_MODULE, {
        value1: date_module.value[0],
        value2: date_module.value[1]
      }).then(res => {
        if (res.code === 200) {
          options_invest_module.title.subtext = `${CommonUtil.formatDate(date_module.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_module.value[1], '/').slice(0, -8)}`
          options_invest_module.series[0].data = res.list.map((item: any) => (item.moduleId ? {
            value: item.invest,
            name: item.moduleName
          } : undefined))
        }
      })
      break;
    case AttendanceOverViewMode.INVEST_USER:
      overviewAttendance(AttendanceOverViewMode.INVEST_USER, {
        value1: date_user.value[0],
        value2: date_user.value[1]
      }).then(res => {
        if (res.code === 200) {
          let total_saturation: number = 0
          res.list.forEach((item: any) => {
            total_saturation += Number(item.adjustedInvest)
          })
          const usersCopy = [...res.list]
          usersCopy.sort((a, b) => b.adjustedInvest - a.adjustedInvest);
          sortedUsers.value = usersCopy.slice(0, 5);
          average_intensity.value = (total_saturation / res.list.length).toFixed(2)
          userInvest.value = res.list.map((value: any) => [
            value.userId,
            value.username,
            value.realName,
            value.realInvest.toFixed(3),
            (value.adjustedInvest * 100).toFixed(3)
          ])
          options_invest_user.title.subtext = `${CommonUtil.formatDate(date_user.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_user.value[1], '/').slice(0, -8)}`
          options_invest_user.dataset.source = [
            ['userId', 'username', 'realName', 'realInvest', 'adjustedInvest'],
            ...userInvest.value
          ]
        }
      })
      break
    case AttendanceOverViewMode.COMMON:
      overviewAttendance(AttendanceOverViewMode.COMMON, {
        value1: date_user.value[0],
        value2: date_user.value[1]
      }).then(res => {
        if (res.code === 200) {
          Object.assign(common, res.overview)
        }
      })
      break
    case AttendanceOverViewMode.USERNOTATTENDANCE:
      getUsers()
      break
    case AttendanceOverViewMode.PROJECTNOATT:
      getProjects()
      break
    case AttendanceOverViewMode.USERREPLACEATTENDANCETOP:
      getReplaceUsers()
      break
  }
}

function getDepts() {
  getAllDepts({extra:[]}).then((res) => {
    allDepts.value = res.list
    if (res.code === 200) {
      deptOptions.value = buildDeptTreeOptions(res.list)
    }
  })
}

const deptTreeSelectRef = ref<any>(null);
const replaceDeptTreeSelectRef = ref<any>(null);

const handleDeptCheck = () => {
  nextTick(() => {
    if (deptTreeSelectRef.value) {
      const checkedNodes = deptTreeSelectRef.value.getCheckedNodes(false);
      depts.value = checkedNodes.map((node: any) => node.value);
    }
    if (replaceDeptTreeSelectRef.value) {
      const checkedNodes = replaceDeptTreeSelectRef.value.getCheckedNodes(false);
      replaceDepts.value = checkedNodes.map((node: any) => node.value);
    }
  });
};

async function initData() {
  const res = await getLastWorkDay(new Date());
  const lastWorkDay = new Date(res.date)
  date_user_no.value = lastWorkDay
  date_project_no.value = lastWorkDay
  getData(AttendanceOverViewMode.INVEST_PROJECT)
  getData(AttendanceOverViewMode.INVEST_LOB);
  getData(AttendanceOverViewMode.INVEST_HUMAN)
  getData(AttendanceOverViewMode.INVEST_MODULE)
  getData(AttendanceOverViewMode.INVEST_USER)
  getData(AttendanceOverViewMode.COMMON)
  getData(AttendanceOverViewMode.USERNOTATTENDANCE)
  getData(AttendanceOverViewMode.PROJECTNOATT)
  getData(AttendanceOverViewMode.USERREPLACEATTENDANCETOP)
}

onMounted(() => {
  const date = new Date()
  const startTime = new Date(date.getFullYear(), date.getMonth(), 1)
  const endTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, -1)
  date_human.value = [startTime, endTime]
  date_project.value = [startTime, endTime]
  date_module.value = [startTime, endTime]
  date_lob.value = [startTime, endTime]
  const week_start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() - 6)
  const week_end = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay())
  date_user.value = [week_start, week_end]
  data_replace.value = [week_start, week_end]
  initData();
  getDepts();

  // window.addEventListener('resize', () => {
  //   eCharts_lob_ref.value.resize();
  //   console.log("__resize__")
  // });
})
</script>

<style lang="scss" scoped>

:global(h2#card-usage ~ .example .example-showcase) {
  background-color: var(--el-fill-color) !important;
}

.container {
  position: relative;

  .content-fixed {
    width: 100%;
    background-color: #ffffff;
    position: fixed;
    top: 50px;
    z-index: 100;
    padding-top: 12px;
    padding-left: 12px;
    padding-right: 12px;
    height: 32px;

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

  :deep(.el-picker-panel__shortcut ) {
    width: 110%; /* 你想要的宽度 */
  }

  :deep( .el-dialog--center .el-dialog__body ){
    display: flex;
    align-items: center;
  }

  .statistic-card {
    width: 20%;
    height: 100%;
    padding: 10px;
    border-radius: 4px;
    background-color: var(--el-bg-color-overlay);

    .statistic-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      font-size: 12px;
      color: var(--el-text-color-regular);
      margin-top: 2px;

      .footer-item {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .green {
          color: var(--el-color-success);
        }

        .red {
          color: var(--el-color-error);
        }

        span:last-child {
          display: inline-flex;
          align-items: center;
          margin-left: 4px;
        }
      }
    }

    .el-statistic {
      --el-statistic-content-font-size: 28px;
    }
  }

  .count-card {
    :deep(.el-card__body) {
      width: 100%;
      height: 100%;
    }

    .el-carousel {
      :deep(.el-carousel__container) {
        width: 100%;
        height: 100%;
      }
    }
  }

  .content-scrollbar {

    .grid-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
      gap: 12px; /* 设置子元素之间的间距 */
      .grid-item {
        padding: 10px;
        text-align: center;
        border-radius: 8px;
        font-size: 13px;
      }
    }

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #f5f5f5;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #888;
      border-radius: 10px;
      border: 2px solid #f5f5f5;
    }

    &::-webkit-scrollbar-thumb:hover {
      background-color: #555;
    }
  }

}


</style>