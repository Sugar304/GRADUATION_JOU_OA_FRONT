<template>
  <div ref="container" class="container">
    <el-row class="content-fixed" style="height: 36px">
      <el-breadcrumb v-if="field == AttendanceField.MINE || field == AttendanceField.CARBON "
                     :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock' }">
          工作日报
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock/list' }">
          考勤记录
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `${$route.fullPath}`, query: $route.query}">
          <div style="font-weight: bolder; color: #41b883">考勤详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
      <el-breadcrumb
          v-else-if="field == AttendanceField.ALL || field == AttendanceField.CARBON || field == AttendanceField.MSG"
          :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/attendance' }">
          考勤管理
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `${$route.fullPath}`, query: $route.query}">
          <div style="font-weight: bolder; color: #41b883">考勤详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-card style="width: 100%">
      <el-row style="height: 100%; justify-content: space-between; align-items: center">
        <el-row style="height: 100%; align-items: end">
          <div
              style="width: 260px; display: flex; flex-direction: column; align-items: end"
          >
            <el-text class="text-title">
              当前用户:
              <el-text class="text-content">{{ attendance.user.realName }}</el-text>
            </el-text>
            <el-text class="text-title">
              打卡时间:
              <el-text class="text-content"
              >{{ `${attendance.date} ${attendance.time}` }}
              </el-text>
            </el-text>
          </div>
          <a v-if="!isEdit && attendance.appendix && attendance.appendix.fileId && attendance.appendix.fileId.length"
             @click="downloadAppendix()"
             style="width: 300px; height: 100%; display: flex; flex-direction: row; justify-content: center; align-items: end">
            <el-row style="align-items: center">
              <el-icon>
                <Link/>
              </el-icon>
              <span
                  style="overflow: hidden; text-overflow: ellipsis; max-width: 200px; display: inline-block; white-space: nowrap;">附件: {{
                  attendance.appendix.fileName
                }}</span>
            </el-row>
          </a>
        </el-row>

        <div>
          <el-button v-if="field == AttendanceField.MINE && !isEdit" @click="editMine()">编辑</el-button>
          <el-button v-if="isEdit" type="warning" @click="exitEdit()">退出编辑</el-button>
          <el-button v-if="isEdit" type="primary" @click="openDialog()">提交编辑</el-button>
          <el-button v-if="!isEdit" @click="exportTable()"> 导出</el-button>
        </div>
      </el-row>
    </el-card>
    <el-card v-if="absenceVisible && !isEdit" style="margin-top: 10px">
      <el-row>
        <el-text class="text-title">
          请假类型:
          <el-text class="text-content">{{ absenceTypeName }}</el-text>
        </el-text>
        <el-text class="text-title">
          请假项目:
          <el-text class="text-content">{{  attendance.absence.projectDivisionName }}</el-text>
        </el-text>
        <el-text class="text-title">
          请假业务线:
          <el-text class="text-content">{{  attendance.absence.lobName }}</el-text>
        </el-text>
        <el-text class="text-title">
          请假开始时间:
          <el-text class="text-content"
          >{{ attendance.absence.startTime }}
          </el-text>
        </el-text>
        <el-text class="text-title">
          请假结束时间:
          <el-text class="text-content"
          >{{ attendance.absence.endTime }}
          </el-text>
        </el-text>
        <el-text class="text-title">
          请假时长:
          <el-text class="text-content"
          >{{ absenceDuration }}
          </el-text>
        </el-text>
      </el-row>

    </el-card>
    <el-card style="width: 100%; margin-top: 10px" v-if="!isEdit && attendance.projects.length">
      <el-table
          :data="attendance.projects"
          v-loading="loading"
          fit
          border
          style="width: 100%; margin-top: 10px"
      >
        <el-table-column
            align="center"
            label="项目名称"
            prop="projectDivisionName"
            width="100"
        ></el-table-column>
        <el-table-column
            align="center"
            label="投入（人天）"
            prop="invest"
            width="120"
        ></el-table-column>
        <el-table-column
            align="center"
            label="业务线"
            prop="lobName"
            width="120"
        ></el-table-column>
        <el-table-column label="项目及投入详情" align="center" type="expand" width="410">
          <el-table-column label="任务详情" align="center">
            <template v-slot:default="scope">
              <el-table fit :data="scope.row.tasks" border style="width: 100%">
                <el-table-column
                    prop="module"
                    label="模块/领域"
                    align="center"
                    width="100"
                >
                  <template v-slot:default="scope"> {{
                      scope.row.module ? scope.row.module.moduleName : '未选择'
                    }}
                  </template>
                </el-table-column>
                <el-table-column
                    prop="task"
                    label="任务描述"
                    align="center"
                    width="120"
                >
                  <template v-slot:default="scope">
                    <span style="white-space: pre-line; text-align: left">
                      {{ scope.row.task }}
                    </span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="tracker"
                    label="详细任务描述"
                    align="center"
                    min-width="150"
                >
                  <template v-slot:default="scope">
                    <el-text style="display: flex; white-space: pre-wrap; width: 100%; text-align: start">
                      {{ scope.row.tracker }}
                    </el-text>
                  </template>
                </el-table-column>
                <el-table-column prop="progress" label="进度(%)" align="center" width="80">
                  <template v-slot:default="scope"> {{ scope.row.progress }}%</template>
                </el-table-column>
                <el-table-column prop="startTime" label="开始时间" align="center" width="100">
                  <template v-slot:default="scope">
                    <span>{{
                        CommonUtil.formatUTCDateString(scope.row.startTime).slice(0, -9)
                      }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="endTime" label="结束时间" align="center" width="100">
                  <template v-slot:default="scope">
                    <span>{{
                        CommonUtil.formatUTCDateString(scope.row.endTime).slice(0, -9)
                      }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="status" label="状态" align="center" width="90">
                  <template v-slot:default="scope">
                    <span>{{ scope.row.status ? "已完成" : "进行中" }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                    prop="exposures"
                    label="风险提醒"
                    align="center"
                    min-width="40"
                ></el-table-column>
              </el-table>
            </template>
          </el-table-column>
          <el-divider></el-divider>
        </el-table-column>
      </el-table>
    </el-card>

    <el-col class="content" v-if="isEdit">
      <el-form :inline="true" class="form-project" style="margin-top: 5px">
        <el-card style="width: 100%;">
          <el-form-item label="今日投入项目: ">
            <el-input-number v-model="projectNum" :min="form.absence ? 0 : 1" @change="handleProjects">
            </el-input-number>
          </el-form-item>
          <el-form-item label="工作时长(人天): ">
            <el-input v-model="totalInvest" :formatter="(value: string) => `${value} 人天`" disabled
                      style="width: auto; text-align: center"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button v-if="!form.absence" style="width: 40px; height: 40px; margin-left: 20px; border-radius: 20px"
                       type="primary"
                       @click="addAbsence()">
              请假
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-row class="appendix-container"
                    v-if="!appendixDel && attendance.appendix && attendance.appendix.fileId && attendance.appendix.fileId.length"
                    style="align-items: center; max-width: 300px; border-radius: 5px; padding-left: 5px; padding-right: 5px">
              <a @click="downloadAppendix()"
                 class="appendix-link"
                 style="height: 100%; display: flex; flex-direction: row; justify-content: center; align-items: end">
                <el-row style="align-items: center">
                  <el-icon class="appendix-icon">
                    <Link/>
                  </el-icon>
                  <span
                      style="overflow: hidden; text-overflow: ellipsis; max-width: 200px; display: inline-block; white-space: nowrap;">附件: {{
                      attendance.appendix.fileName
                    }}</span>
                </el-row>
              </a>
              <div v-if="isEdit" class="delete-icon" style="width: 20px; height: 100%">
                <el-icon size="14" @click="delAppendix()">
                  <Close/>
                </el-icon>
              </div>
            </el-row>
            <el-upload
                v-if="appendixDel || !attendance.appendix || !attendance.appendix.fileId || !attendance.appendix.fileId.length"
                ref="uploadRef"
                v-model:file-list="form.appendix"
                :auto-upload="false"
                class="upload"
                :before-upload="beforeUpload"
                :on-change="handleChange"
                :on-exceed="handleExceed"
                :limit="1"
            >
              <el-button type="primary">上传附件</el-button>
            </el-upload>
          </el-form-item>
        </el-card>

        <el-form-item v-if="form.absence" class="form-item-absence" prop="absence" style="margin-top: 5px;">
          <AbsenceCard ref="absenceRef" :project-options="projectOptions" :absence="form.absence"
                       :enable="enable"></AbsenceCard>
          <el-button :disabled="!form.projects.length" circle type="danger"
                     @click="() => {form.absence = null}" style="position: absolute; top: 24px; right: 20px">
            <el-icon size="18">
              <Delete/>
            </el-icon>
          </el-button>
        </el-form-item>

        <el-form-item v-if="form.projects.length" class="form-item-tasks" prop="projects" style="margin-top: 5px">
          <el-card style="--el-card-padding: 28px; width: 100%">
            <el-col v-for="(item, index) in form.projects">
              <el-form :model="item" :rules="formRules">
                <el-row style="justify-content: space-between">
                  <div>
                    <el-form-item label="项目" prop="projectId">
                      <el-select
                          v-model="item.projectId"
                          :filterable="true"
                          placeholder="请选择项目"
                          style="width: 240px"
                      >
                        <el-option
                            v-for="option in projectOptions"
                            :key="option.divisionId"
                            :disabled="(form.projects.map(value => value.projectId)).includes(option.divisionId)||option.divisionStatus==-1"
                            :label="option.projectDivisionName"
                            :value="option.divisionId"
                        >
                          <span style="float: left">{{ option.projectDivisionName }}</span>
                          <span
                              style="float: right; color: var(--el-text-color-secondary); font-size: 13px; margin-left: 8px">
                                {{ option.projectManagerName }}
                          </span>
                        </el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="投入量(人天)" prop="invest">
                      <el-select
                          v-model="item.invest"
                          style="width: 120px"
                      >
                        <el-option
                            v-for="item in investOptions"
                            :key="item"
                            :label="item"
                            :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div>
                    <el-form-item>
                      <el-button :disabled="form.projects.length === 1 && !form.absence" circle type="danger"
                                 @click="delProject(index)">
                        <el-icon size="18">
                          <Delete/>
                        </el-icon>
                      </el-button>
                    </el-form-item>
                  </div>
                </el-row>
              </el-form>
              <AttendanceProjectItem :enable="enable" :index="index" :lastTimestamp="new Date()"
                                     :module-options="moduleOptions"
                                     :project="item" style="margin-top: 20px"></AttendanceProjectItem>
            </el-col>

          </el-card>
        </el-form-item>
      </el-form>
    </el-col>

    <div class="scroll-indicators" v-if="!isEdit">
      <div class="scroll-left" v-show="showLeftButton">
        <el-tooltip content="上一条">
          <el-button circle
                     style="width: 50px; height: 50px; background-color: rgba(189,189,189,0.29); border-width: 2px"
                     @click.prevent="infoNextTo('previous')">
            <img src="../../assets/img/ic_right.svg" style=" width: 100%; transform: scaleX(-1);">
          </el-button>
        </el-tooltip>
      </div>
      <div class="scroll-right" v-show="showRightButton">
        <el-tooltip content="下一条">
          <el-button circle
                     style="width: 50px; height: 50px; background-color: rgba(189,189,189,0.29); border-width: 2px"
                     @click.prevent="infoNextTo('next')">
            <img src="../../assets/img/ic_right.svg" style="width: 100%; ">
          </el-button>
        </el-tooltip>
      </div>
    </div>
    <CarbonDialog v-model:carbon-ids="form.carbonIds"
                  v-model:receive-ids="form.receiveIds"
                  :isAbsence="isAbsence"
                  v-model:default-ids="defaultIds"
                  :dialog-visible="dialogVisible"
                  :projectOptions="projectOptions"
                  :absence="form.absence"
                  @close="closeDialog()" @submit="update()"></CarbonDialog>
  </div>
</template>

<script setup lang="ts">
import CommonUtil from "@/utils/CommonUtil";
import {computed, onMounted, onUnmounted, reactive, ref, watch} from "vue";
import {infoAttendance, infoNextToAttendance, send2List, updateAttendanceSelf} from "@/api/AttendanceApi";
import {useRoute, useRouter} from "vue-router";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {ArrowRight, Delete} from "@element-plus/icons-vue";
import {buildTable_Attendance_single, exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import {
  ElMessage,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {AttendanceField} from "@/model/enum/AttendanceField";
import {download, upload} from "@/api/FileApi";
import AttendanceProjectItem from "@/views/attendance/components/AttendanceProjectItem.vue";
import AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";
import type {SampleProject} from "@/model/entity/SampleProject";
import {getSampleProject} from "@/api/ProjectApi";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {getAllModule} from "@/api/ModuleApi";
import AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import ApiConstants from "@/model/constants/ApiConstants";
import CarbonDialog from "@/views/attendance/components/AttendanceSubmitDialog.vue";
import {AbsenceRangeOptions} from "@/model/constants/OptionsConstants";
import AbsenceCard from "@/views/attendance/components/AbsenceCard.vue";
import {infoDate} from "@/api/SysDateApi";

const $router = useRouter();
const $route = useRoute();
const container = ref<HTMLDivElement | null>(null)
const uploadRef = ref<UploadInstance>()
const absenceRef = ref<any>()
const field = ref<string>($route.query.field as string);
const loading = ref(true);
const appendixDel = ref(false)
const attendance = reactive<{
  attendanceId: string;
  appendix: {
    fileId: string | null,
    fileName: string | null
  };
  date: string,
  time: string,
  createdTime: string;
  user: {
    userId: string;
    username: string;
    realName: string;
    deptId: string;
  };
  projects: any[];
  absence: {
    absenceId: string | null,
    projectId: string,
    absenceType: number | null,
    startTime: string,
    endTime: string
  };
  updateTime: any
}>({
  attendanceId: "",
  appendix: {
    fileId: null,
    fileName: null
  },
  date: '',
  time: '',
  createdTime: new Date().toUTCString(),
  user: {
    userId: "",
    username: "",
    realName: "",
    deptId: "",
  },
  projects: [],
  absence: {
    absenceId: null,
    projectId: '',
    absenceType: null,
    startTime: '',
    endTime: '',
  },
  updateTime: ''
});

const appendix = ref<UploadFile[]>([])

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

const absenceTypeName = computed(() => {
  const option = absenceTypeOptions.value.find(
      option => option.absenceType === attendance.absence.absenceType
  );
  return option ? option.absenceName : '';
});

const absenceDuration = computed(() => {
  const duration = (new Date(`1970-01-01T${attendance.absence.endTime}z`)).getTime() - (new Date(`1970-01-01T${attendance.absence.startTime}z`)).getTime();
  const seconds = duration / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const hourPart = Math.floor(hours);
  const remainingMinutes = Math.floor(minutes % 60);
  const remainingSeconds = Math.floor(seconds % 60);
  let timeString = '';
  if (hourPart > 0) {
    timeString += `${hourPart}小时`;
  }
  if (remainingMinutes > 0) {
    timeString += `${remainingMinutes}分钟`;
  }
  if (remainingSeconds > 0) {
    timeString += `${remainingSeconds}秒`;
  }
  return timeString;
});

const absenceVisible = ref<boolean>(true);

const dialogVisible = ref(false)

const isAbsence = ref(false)

const enable = ref(true)

const projectNum = ref(1);

const totalInvest = computed(() => {
  if (form.absence && absenceRef.value) {
    return realInvest.value + absenceRef.value.getInvest()
  } else {
    return realInvest.value
  }
})
const realInvest = ref(0)

const defaultIds = ref<string[]>([])

const projectOptions = ref<SampleProject[]>([])

const investOptions = ref([0.25, 0.5, 0.75, 1.0])

const form = reactive<{
  attendanceId: string | undefined,
  date: string,
  time: string,
  projects: AttendanceProjectEntity[],
  receiveIds: string[],
  carbonIds: string[],
  appendix: UploadFile[],
  absence: {
    projectId: string,
    absenceType: number,
    absenceRange: number,
    startTime: string,
    endTime: string
  } | null
}>({
  attendanceId: undefined,
  date: '',
  time: '',
  projects: [],
  receiveIds: [],
  carbonIds: [],
  appendix: [],
  absence: null
})

const formRules = ref({
  projectId: [
    {required: true, message: 'Project ID is required', trigger: 'blur'}
  ],
  invest: [
    {required: true, message: 'Invest cannot be null', trigger: 'blur'}
  ]
});

const moduleOptions = ref<ModuleEntity[]>([])

function handleProjects() {
  while (projectNum.value != form.projects.length) {
    if (projectNum.value > form.projects.length) {
      const project = new AttendanceProjectEntity(null, null, 1, [new AttendanceTaskEntity('', '', '', 100, CommonUtil.getDateStart(new Date()), CommonUtil.getDateStart(new Date()), 1, '', '')])
      form.projects.push(project)
    } else if (projectNum.value < form.projects.length) {
      form.projects.pop()
    }
  }
}

function delProject(index: number) {
  form.projects.splice(index, 1)
}

const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
  }
  return isFile && isLt100M;
};

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

const handleChange = (file: any, fileList: any) => {
};

function delAppendix() {
  appendixDel.value = true
}

async function openDialog() {
  if (validateForm(form)) {
    isAbsence.value = false
    const res = await infoDate(new Date(attendance.date))
    if (res.code !== 200) {
      return
    }
    if (!res.date || res.date.status === 0) {
      if (realInvest.value < 1 && !form.absence) {
        form.absence = {
          absenceType: 1,
          projectId: '',
          absenceRange: AbsenceRangeOptions[0].id,
          startTime: AbsenceRangeOptions[0].startTime,
          endTime: AbsenceRangeOptions[0].endTime
        }
        isAbsence.value = true
      } else if (totalInvest.value < 1) {
        ElMessage.warning({
          message: '总投入 < 1, 请补全日报'
        })
        return
      } else if (realInvest.value < 1 && form.absence) {
        const flag = await absenceRef.value?.validate()
        if (!flag) {
          ElMessage.warning({
            message: '请填写完整的请假信息'
          })
          return;
        }
      } else if (realInvest.value >= 1 && form.absence) {
        ElMessage.warning({
          message: '冗余的请假信息'
        })
        return
      }
    } else if (res.date.status === 1 || res.date.status === 2 ) {
      isAbsence.value = false;
    }
    defaultIds.value = form.projects.map(project =>
        projectOptions.value.find(option => option.divisionId === project.projectId)?.projectManagerId as string
    )

    send2List().then((res)=>{
      defaultIds.value.push(res.list[0].userId)
      // defaultReceive.push(res.list[0].userId)
    })
    // let defaultReceive = ["28", "2", "17", "20"]
    //
    // defaultReceive.forEach((item: string) => {
    //   if (!defaultIds.value.includes(item)) {
    //     defaultIds.value.push(item)
    //   }
    // })
    form.receiveIds = form.receiveIds.filter(value => !defaultIds.value.includes(value))
    form.carbonIds = form.carbonIds.filter(value => !defaultIds.value.includes(value))
    dialogVisible.value = true


  }

}

function closeDialog() {
  dialogVisible.value = false
}

function parseTimeString(time: string, timeString: string) {
  // 解析时间字符串，例如 "09:00" 或 "17:30"
  const date: Date = new Date(`${time}z`);
  const [hours, minutes] = timeString.split(':').map(Number);
  // 设置时间
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function getHourMins(startTime: string, endTime: string) {
  const start = new Date(`${startTime}z`);
  const end = new Date(`${endTime}z`);
  if (start.getHours() == 9) {
    if (end.getHours() == 12) {
      return AbsenceRangeOptions[1]
    } else if (end.getHours() == 17) {
      return AbsenceRangeOptions[0]
    }
  } else if (start.getHours() == 13) {
    return AbsenceRangeOptions[2]
  }
  return AbsenceRangeOptions[0]
}

async function update() {
  dialogVisible.value = false
  loading.value = true
  if (validateForm(form)) {
    let absence: {
      absenceType: number;
      projectId: string;
      absenceRange: number
    } | null = null;
    if (form.absence) {
      absence = {
        absenceType: form.absence.absenceType,
        projectId: form.absence.projectId,
        absenceRange: form.absence.absenceRange
      };
    }
    let appe: string | null = null;
    if (form.appendix && form.appendix.length) {
      const res = await upload(ApiConstants.FILE_ATTENDANCE, form.appendix[0].raw)
      if (res.code === 200) {
        appe = res.file
      } else {
        loading.value = false
        return
      }
    } else {
      appe = appendixDel ? null : attendance.appendix.fileId
    }
    let updateForm: {
      attendanceId: string | undefined,
      projects: AttendanceProjectEntity[],
      receiveIds: string[],
      carbonIds: string[],
      appendix: string | null,
      absence: {
        absenceType: number;
        projectId: string;
        absenceRange: number
      } | null
    } = {
      attendanceId: form.attendanceId,
      projects: form.projects,
      receiveIds: form.receiveIds,
      carbonIds: [...form.carbonIds, ...defaultIds.value],
      appendix: appe,
      absence: absence
    }
    updateAttendanceSelf(updateForm).then(async res => {
      if (res.code === 200) {
        appendixDel.value = false
        isEdit.value = false
        ElMessage.success({
          message: '修改日报成功'
        })
        if ($route.params.attendanceId == form.attendanceId) {
          getData()
        } else {
          await $router.replace({
            path: `/home/attendance/detail/${form.attendanceId}`,
            query: {
              field: field.value
            }
          })
        }
      }
      loading.value = false
    })
  } else {
    loading.value = false
  }
}


// 定义按钮显示状态
const showLeftButton = ref(false);
const showRightButton = ref(false);

// 监听鼠标移动事件
const handleMouseMove = (event: any) => {
  if (field.value != AttendanceField.MSG && field.value != AttendanceField.CARBON && container.value) {
    const screenWidth = container.value.offsetWidth;
    const bounding = container.value.getBoundingClientRect()
    const mousePosition = event.clientX;
    const leftThreshold = bounding.left + screenWidth * 0.2; // 左边界阈值
    const rightThreshold = bounding.right - screenWidth * 0.2; // 右边界阈值

    showLeftButton.value = mousePosition <= leftThreshold;
    showRightButton.value = mousePosition >= rightThreshold;
  }
};

// 添加事件监听器
window.addEventListener('mousemove', handleMouseMove);

// 组件卸载时移除事件监听器
onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove);
});

function getStorage() {
  let data = storage.get(Constants.STORAGE_ATTENDANCE_LIST);
  const extra: any[] = [];
  if (!data) {
    return;
  }
  if (data.userId && data.userId.length) {
    extra.push({
      field: "userId",
      value: data.userId,
    });
  }
  if (data.projectIds && data.projectIds.length) {
    extra.push({
      field: "projectId",
      value: data.projectIds,
    });
  }
  if (data.moduleIds && data.moduleIds.length) {
    extra.push({
      field: "moduleId",
      value: data.moduleIds,
    });
  }
  if (data.date && data.date.length == 2) {
    const dates = [new Date(data.date[0]), new Date(data.date[1])]
    extra.push({
      field: "date",
      value1: `${dates[0].getFullYear()}-${(dates[0].getMonth() + 1).toString().padStart(2, '0')}-${dates[0].getDate().toString().padStart(2, '0')}`,
      value2: `${dates[1].getFullYear()}-${(dates[1].getMonth() + 1).toString().padStart(2, '0')}-${dates[1].getDate().toString().padStart(2, '0')}`
    });
  }
  return extra;
}

function validateForm(form: any): boolean {
  const targetTime = new Date();
  targetTime.setHours(20, 30, 0, 0);
  const createdTime = new Date(`${ attendance.createdTime}z`);
  if (createdTime.getHours() >= 20 && totalInvest.value > 1.25) {
    ElMessage.warning({
      message: `总投入超出1.25人天`
    })
    return false
  } else if (createdTime.getHours() < 20 && totalInvest.value > 1) {
    ElMessage.warning({
      message: `总投入超出1人天`
    })
    return false
  }
  for (const project of form.projects) {
    // 检查 projectId 是否为 null
    if (project.divisionId === null) {
      ElMessage.warning({
        message: '未选择项目'
      })
      return false;
    }

    if (project.tasks.length === 0) {
      ElMessage.warning({
        message: '含有空项目'
      })
      return false;
    }

    // 验证每个项目中的任务
    for (const task of project.tasks) {
      if (
          !task.moduleId || task.moduleId.trim() === '' ||
          task.task.trim() === '' ||
          task.tracker.trim() === '' ||
          isNaN(task.progress) ||
          isNaN(task.status) ||
          task.startTime === null ||
          task.endTime === null
      ) {
        ElMessage.warning({
          message: '未填写完全的任务'
        })
        return false;
      }
    }
  }
  return true;
}

function downloadAppendix() {
  if (attendance.appendix && attendance.appendix.fileId) {
    download(attendance.appendix.fileId)
  }
}

const isEdit = ref<boolean>(false)

function editMine() {
  isEdit.value = true;
  form.projects = attendance.projects.map((project: any) =>
      new AttendanceProjectEntity(project.projectId, project.projectName, project.invest, project.tasks.map((task: any) => new AttendanceTaskEntity(task.module ? task.module.moduleId : '', task.task, task.tracker, task.progress, task.startTime, task.endTime, task.status, task.exposures, task.brief)))
  )
  getOptions();
}

async function exitEdit() {
  appendixDel.value = false
  isEdit.value = false;
  if ($route.params.attendanceId == form.attendanceId) {
    getData()
  } else {
    await $router.replace({
      path: `/home/attendance/detail/${form.attendanceId}`,
      query: {
        field: field.value
      }
    })
  }
}

function addAbsence() {
  form.absence = {
    absenceType: 1,
    projectId: '',
    absenceRange: AbsenceRangeOptions[0].id,
    startTime: AbsenceRangeOptions[0].startTime,
    endTime: AbsenceRangeOptions[0].endTime
  }
}

// function getInvestOptions() {
//   if (attendance.createdTime) {
//     const min = new Date()
//     const date = new Date(`${attendance.date}z`)
//     const time = new Date(`${attendance.createdTime}z`)
//     const targetTime = new Date(time);
//
//     targetTime.setHours(20, 30, 0, 0);
//     date.setHours(20, 30, 0, 0)
//     if (time.getTime() >= targetTime.getTime() || (date === min && min.getTime() >= date.getTime())) {
//       investOptions.value = [0.25, 0.5, 0.75, 1.0, 1.25];
//     } else {
//       investOptions.value = [0.25, 0.5, 0.75, 1.0];
//     }
//   }
// }

function getInvestOptions() {
  if (!attendance.createdTime) return; // 没有打卡记录就不做任何操作

  const now = new Date();
  const today = new Date();
  today.setHours(0, 0, 0, 0); // 今天零点

  const cardDate = new Date(attendance.date);
  cardDate.setHours(0, 0, 0, 0); // 打卡日期零点

  // 补卡 = 打卡日期不是今天
  const isMakeupCard = cardDate.getTime() !== today.getTime();

  // 判断打卡时间是否晚于当天 20:30
  const cardTime = new Date(attendance.createdTime);

  const targetTime = new Date(cardTime);
  targetTime.setHours(20, 30, 0, 0);
  const isLate = cardTime.getTime() >= targetTime.getTime();

  if (isMakeupCard || isLate) {
    investOptions.value = [0.25, 0.5, 0.75, 1.0, 1.25]; // 补卡或晚于20:30
  } else {
    investOptions.value = [0.25, 0.5, 0.75, 1.0];        // 当天正常打卡
  }
}

// 实现上一条记录的逻辑
function infoNextTo(type: string) {
  loading.value = true
  const extra = getStorage()
  infoNextToAttendance(field.value, type, {
    attendanceId: attendance.attendanceId,
    extra: extra
  }).then((res) => {
    if (res.code === 200) {
      if (!res.attendance || !res.attendance.attendanceId) {
        loading.value = false
        ElMessage.warning(type === 'next' ? "已经是最后一条了" : "已经是第一条了")
        return
      }
      attendance.attendanceId = res.attendance.attendanceId;
      attendance.appendix = res.attendance.appendix
      attendance.date = res.attendance.date
      attendance.time = res.attendance.time
      attendance.createdTime = res.attendance.createdTime;
      attendance.user = res.attendance.user;
      attendance.projects = res.attendance.projects;
      attendance.absence = res.attendance.absence;
      absenceVisible.value = !!(attendance.absence && attendance.absence.absenceId && attendance.absence.absenceId.length);
      form.projects = attendance.projects;
      form.attendanceId = attendance.attendanceId;
      form.absence = (res.attendance.absence && res.attendance.absence.absenceId) ? {
            absenceType: res.attendance.absence.absenceType,
            projectId: res.attendance.absence.projectId,
            absenceRange: res.attendance.absence.absenceRange,
            startTime: res.attendance.absence.startTime,
            endTime: res.attendance.absence.endTime,
          } :
          null
      getInvestOptions()
    }
    loading.value = false
  })
}

function getData() {
  loading.value = true;
  form.attendanceId = undefined
  form.absence = null
  form.appendix = []
  form.projects = []
  form.receiveIds = []
  form.carbonIds = []
  infoAttendance($router.currentRoute.value.params.attendanceId as string).then((res) => {
    if (res.code === 200 && res.attendance && res.attendance.attendanceId) {
      attendance.attendanceId = res.attendance.attendanceId;
      attendance.appendix = res.attendance.appendix
      attendance.user = res.attendance.user;
      attendance.date = res.attendance.date;
      attendance.time = res.attendance.time;
      attendance.createdTime = res.attendance.createdTime;
      attendance.projects = res.attendance.projects;
      attendance.absence = res.attendance.absence
      absenceVisible.value = !!(attendance.absence && attendance.absence.absenceId && attendance.absence.absenceId.length);
      form.attendanceId = attendance.attendanceId;
      form.date = attendance.date;
      form.time = attendance.time;
      form.projects = attendance.projects;
      form.absence = (res.attendance.absence && res.attendance.absence.absenceId) ? {
            absenceType: res.attendance.absence.absenceType,
            projectId: res.attendance.absence.projectId,
            absenceRange: res.attendance.absence.absenceRange,
            startTime: res.attendance.absence.startTime,
            endTime: res.attendance.absence.endTime,
          } :
          null
      getInvestOptions()
    } else {
      ElMessage.error({
        message: "数据不存在",
      });
      $router.back();
    }
    loading.value = false;
  });
}

function getOptions() {
  getSampleProject({
    extra: [
      // {
      //   type: 'in',
      //   field: 'divisionStatus',
      //   value: [2, 5, 9, 8, 10]
      // }
    ]
  }).then(res => {
    if (res.code === 200) {
      projectOptions.value = res.list
    }
  })

  getAllModule().then((res) => {
    if (res.code == 200) {
      moduleOptions.value = res.list
    }
  })
}

function exportTable() {
  let data = buildTable_Attendance_single(
      TableConstants.TABLE_HEADER_ATTENDANCE_SINGLE,
      attendance.projects
  );
  exportExcel(TableConstants.TABLE_NAME_ATTENDANCE_SINGLE, [{
        sheet: TableConstants.TABLE_NAME_ATTENDANCE_SINGLE,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_ATTENDANCE_SINGLE.length,
        headerColor: [{color: "D3D3D3", scope: [[0, 0], [2, 8]]}],
        merges: data.merges
      }]
  );
}

watch(() => $route.path, () => {
  getData();
})

watch(
    () => form,  // 监听 form 对象的变化
    (newValue) => {
      realInvest.value = form.projects.reduce((sum, project) => sum + project.invest, 0)
      projectNum.value = form.projects.length
    },
    {deep: true} // 监听深层次变化
);

onMounted(() => {
  getData();
  document.addEventListener('mousemove', handleMouseMove);
  // send2List().then((res)=>{
  //   // console.log()
  //   defaultIds.value.push(res.list.userID)
  //   // props.defaultIds.push(res.list.userID)
  //   console.log(defaultIds.value)
  //
  //
  //   // console.log(res.list.realName)
  //   console.log('lit')
  //
  //   // console.log(props.projectOptions)
  //
  // })
});

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove);
})
</script>

<style scoped lang="scss">
.container {
  padding: 12px;

  .el-card {
    width: 100%;

    .appendix-container {
      position: relative; // 让容器作为定位的参考
      cursor: pointer; // 鼠标悬浮时显示指针
      transition: background-color 0.3s; // 平滑的背景颜色过渡

      &:hover {
        background-color: #f5f7fa; // 鼠标悬浮时改变背景颜色

        .appendix-icon {
          display: block; // 显示图标
        }

        .delete-icon {
          display: flex; // 显示删除图标
          flex-direction: row;
          justify-content: center;
          align-items: center;
        }
      }

      .appendix-link {
        text-decoration: none; // 取消链接下划线
      }

      .appendix-icon {
        transition: color 0.3s; // 平滑的颜色过渡
        color: inherit; // 默认颜色
        display: block; // 默认显示
      }

      .delete-icon {
        transition: color 0.3s; // 平滑的颜色过渡
        display: none; // 默认隐藏
        cursor: pointer; // 鼠标悬浮时显示指针

        &:hover {
          color: #18ccff; // 鼠标悬浮时改变颜色
        }
      }
    }

    .upload {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;

      :deep(.el-upload-list) {
        width: 200px;
        margin-top: 0;
        margin-left: 10px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .el-upload-list__item {
          margin: 0;
        }
      }
    }

    .el-row {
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

  .content-fixed {
    width: 100%;
    background-color: #ffffff;
  }
}

.form-project {
  .form-item-tasks {
    --el-form-label-font-size: 15px;
    margin: 0;
    width: 100%;
  }

  .form-item-absence {
    --el-form-label-font-size: 15px;
    margin: 0;
    width: 100%;
  }
}

.parent-component {
  position: relative;
  overflow: hidden; /* 防止内容溢出 */
}

.scroll-indicators {
  position: fixed;
  width: 100%;
  display: flex;
  z-index: 999;
  align-items: center;
  pointer-events: none; /* 防止干扰父组件内部元素 */

  .scroll-left,
  .scroll-right {
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: all; /* 允许按钮可点击 */
    opacity: 1;
    transition: opacity 0.3s;
    width: 25%;
  }

  .scroll-left {
    margin-left: 3%;
    //width: 25%; /* 设置为父组件宽度的30% */

    .a {
      width: 100%;
      height: 100%;
    }
  }

  .scroll-right {
    left: 85%;
    margin-left: 8%;
    //width: 30%; /* 设置为父组件宽度的30% */
  }

  /* 鼠标悬停时显示按钮 */
  .parent-component:hover .scroll-left,
  .parent-component:hover .scroll-right {
    opacity: 1;
  }

  /* 确保img不会超出a的边界 */
  .scroll-left a img,
  .scroll-right a img {
    width: 100%;
    max-width: 100%; /* 确保图片宽度不超过a元素 */
    height: auto; /* 保持图片的宽高比 */
    display: block; /* 移除img的默认行内间距 */
  }

  .scroll-left,
  .scroll-right {
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: all; /* 允许按钮可点击 */
    opacity: 1;
    transition: opacity 0.3s;
    width: 25%;
  }

  .scroll-left {
    margin-left: 3%;
    //width: 25%; /* 设置为父组件宽度的30% */

    .a {
      width: 100%;
      height: 100%;
    }
  }

  .scroll-right {
    left: 85%;
    margin-left: 8%;
    //width: 30%; /* 设置为父组件宽度的30% */
  }

  /* 鼠标悬停时显示按钮 */
  .parent-component:hover .scroll-left,
  .parent-component:hover .scroll-right {
    opacity: 1;
  }

  /* 确保img不会超出a的边界 */
  .scroll-left a img,
  .scroll-right a img {
    width: 100%;
    max-width: 100%; /* 确保图片宽度不超过a元素 */
    height: auto; /* 保持图片的宽高比 */
    display: block; /* 移除img的默认行内间距 */
  }
}


</style>
