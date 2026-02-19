<template>
  <el-col v-loading="loading" class="container">
    <el-row class="content-fixed" style="height: 36px">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock' }">
          <div style="font-weight: bolder; color: #41b883">工作日报</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-fixed">
      <el-card style="width: 100%;">
        <el-row style="justify-content: space-between; align-items: center">
          <div style="width: 260px; display: flex; flex-direction: column; align-items: end">
            <el-text class="text-title">
              当前用户:
              <el-text class="text-content">{{ user.realName }}</el-text>
            </el-text>
            <el-text class="text-title">
              当前时间:
              <el-text class="text-content">{{ CommonUtil.formatDate(timestamp) }}</el-text>
            </el-text>
            <el-text v-if="(!enable || (enable && isEdit)) && lastTimestamp" class="text-title">
              上次打卡时间:
              <el-text class="text-content">{{ CommonUtil.formatDate(lastTimestamp) }}</el-text>
            </el-text>
          </div>
          <div style="display: flex; flex-direction: row">
            <el-button v-if="!isEdit" style="width: 100px; height: 40px" type="primary" @click="toAttendanceList()">
              考勤记录
            </el-button>
            <div v-if="isEdit" style="display: flex; flex-direction: row;">
              <el-button style="width: 100px; height: 40px; margin-left: 20px" type="warning" @click="quitEdit()">
                退出编辑
              </el-button>
              <el-button style="width: 100px; height: 40px; margin-left: 20px" type="warning" @click="openDialog()">
                重新提交
              </el-button>
            </div>
            <el-row v-else-if="enable">
              <el-button style="width: 100px; height: 40px; margin-left: 20px" type="primary"
                         @click="openDialog()">
                提交日报
              </el-button>
            </el-row>
            <el-button v-else-if="!isEdit" style="width: 100px; height: 40px; margin-left: 20px" type="warning"
                       @click="editEnable()">
              编辑日报
            </el-button>
          </div>
        </el-row>
      </el-card>
    </el-row>
    <el-col class="content">
      <el-form :disabled="!enable" :inline="true" class="form-project" style="margin-top: 5px">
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
            <el-button v-if="enable && !form.absence"
                       style="width: 40px; height: 40px; margin-left: 20px; border-radius: 20px" type="primary"
                       @click="addAbsence()">
              请假
            </el-button>
          </el-form-item>
          <el-form-item>
            <!--            <Upload @fileSelected="fileSelect"></Upload>-->
            <el-row class="appendix-container"
                    v-if="!appendixDel && appendix && appendix.fileId && appendix.fileId.length"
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
                      appendix.fileName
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
                v-if="appendixDel || !appendix || !appendix.fileId || !appendix.fileId.length"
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
          <el-button :disabled="!enable || !form.projects.length" circle type="danger"
                     @click="() => {form.absence = null}" style="position: absolute; top: 24px; right: 20px">
            <el-icon size="18">
              <Delete/>
            </el-icon>
          </el-button>
        </el-form-item>

        <el-form-item class="form-item-tasks" v-if="form.projects.length" prop="projects" style="margin-top: 5px">
          <el-card style="--el-card-padding: 28px; width: 100%">
            <el-col v-for="(item, index) in form.projects">
              <el-form :model="item" :rules="formRules">
                <el-row style="justify-content: space-between">
                  <div>
                    <el-form-item label="项目" prop="projectId">
                      <el-select
                          v-model="item.projectId"
                          :disabled="!enable"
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
<!--                        <--   -->
                        <template #label="{ value }">
                          {{
                            projectOptions.find(opt => opt.divisionId === value)
                                ? projectOptions.find(opt => opt.divisionId === value).projectDivisionName
                                : (item.projectName || value)
                          }}
                        </template>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="投入量(人天)" prop="invest">
                      <el-select
                          v-model="item.invest"
                          :disabled="!enable"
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
                      <el-button :disabled="!enable || (form.projects.length === 1 && !form.absence)" circle
                                 type="danger"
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
    <AttendanceSubmitDialog
        v-model:carbon-ids="form.carbonIds"
        v-model:receive-ids="form.receiveIds"
        :default-ids="defaultIds"
        :dialog-visible="dialogVisible"
        :isAbsence="isAbsence"
        :absence="form.absence"
        :projectOptions="projectOptions"
        @close="closeDialog()"
        @submit="submit()"
        @update:isAbsence="val => isAbsence = val"
    ></AttendanceSubmitDialog>
  </el-col>
</template>

<script lang="ts" setup>
import {ArrowRight, Delete} from '@element-plus/icons-vue'
import {computed, onBeforeUnmount, onMounted, reactive, ref, watch} from "vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import CommonUtil from "../../utils/CommonUtil";
import type AttendanceEntity from "@/model/entity/AttendanceEntity";
import AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";
import AttendanceProjectItem from "@/views/attendance/components/AttendanceProjectItem.vue";
import {getSampleProject} from "@/api/ProjectApi";
import {
  type ElForm,
  ElMessage,
  ElMessageBox, type FormInstance,
  genFileId,
  type UploadFile, type UploadFiles,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {clock, infoAttendance, isAttendance, send2List, updateAttendanceSelf} from "@/api/AttendanceApi";
import {useRouter} from "vue-router";
import type {SampleProject} from "@/model/entity/SampleProject";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {getAllModule} from "@/api/ModuleApi";
import ApiConstants from "@/model/constants/ApiConstants";
import {delFile, download, upload} from "@/api/FileApi";
import AbsenceEntity from "@/model/entity/AbsenceEntity";
import AttendanceSubmitDialog from "@/views/attendance/components/AttendanceSubmitDialog.vue";
import {AbsenceRangeOptions, AbsenceTypeOptions} from "@/model/constants/OptionsConstants";
import AbsenceCard from "@/views/attendance/components/AbsenceCard.vue";
import {infoDate} from "@/api/SysDateApi";

const $router = useRouter()
const absenceRef = ref<any>()
const uploadRef = ref<UploadInstance>()
const user = ref(storage.get(Constants.STORAGE_USER))
const timestamp = ref(new Date())
const lastTimestamp = ref(new Date())
const enable = ref(true)
const isEdit = ref(false)
const loading = ref(true)
const appendixDel = ref(false)
const dialogVisible = ref(false)
const isAbsence = ref(false)
let intervalId: NodeJS.Timeout | number | undefined = undefined
let investLimit: number = 1
const projectNum = ref(1)
const totalInvest = computed(() => {
  if (form.absence && absenceRef.value) {
    return realInvest.value + absenceRef.value.getInvest()
  } else {
    return realInvest.value
  }
})
const realInvest = ref(0)

const form = reactive<{
  attendanceId: string | undefined,
  projects: AttendanceProjectEntity[],
  receiveIds: string[],
  carbonIds: string[],
  appendix: UploadFile[],
  absence: {
    absenceType: number,
    projectId: string,
    absenceRange: number,
    startTime: string,
    endTime: string
  } | null
}>({
  attendanceId: undefined,
  projects: [new AttendanceProjectEntity(null, null, 1, [new AttendanceTaskEntity('', '', '', 100, CommonUtil.getDateStart(new Date()), CommonUtil.getDateStart(new Date()), 1, '', '')])],
  receiveIds: [],
  carbonIds: [],
  appendix: [],
  absence: null
})

const defaultIds = ref<string[]>([])

const appendix = reactive<{
  fileId: string | null,
  fileName: string | null
}>({
  fileId: null,
  fileName: null,
})
const projectOptions = ref<SampleProject[]>([])
const moduleOptions = ref<ModuleEntity[]>([])
const investOptions = ref([0.25, 0.5, 0.75, 1.0])


const formRules = ref({
  projectId: [
    {required: true, trigger: 'change'}
  ],
  invest: [
    {required: true, message: 'Invest cannot be null', trigger: 'change'}
  ]
});


function handleProjects() {
  while (projectNum.value != form.projects.length) {
    if (projectNum.value > form.projects.length) {
      form.projects.push(new AttendanceProjectEntity(null, null, 1, [new AttendanceTaskEntity('', '', '', 100, CommonUtil.getDateStart(new Date()), CommonUtil.getDateStart(new Date()), 1, '', '')]))
    } else if (projectNum.value < form.projects.length) {
      form.projects.pop()
    }
  }
}

function delProject(index: number) {
  form.projects.splice(index, 1)
}

function addAbsence() {
  form.absence = {
    absenceType: 1,
    projectId: '',
    absenceRange: AbsenceRangeOptions[0].id,
    startTime: AbsenceRangeOptions[0].startTime,
    endTime: AbsenceRangeOptions[0].endTime,
  }
}

function editEnable() {
  isEdit.value = true
  enable.value = true
  appendixDel.value = false
}

function quitEdit() {
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = false
    enable.value = false
    initData()
  })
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

const handleChange = (file: UploadFile, fileList: UploadFiles) => {
};

function saveData(): void {
  storage.set(Constants.STORAGE_ATTENDANCE_PROJECT, form.projects)
  storage.setWithExpiry(Constants.STORAGE_ATTENDANCE_ABSENCE, form.absence, 1000 * 60 * 30)
  storage.set(Constants.STORAGE_ATTENDANCE_CARBON, [form.receiveIds, form.carbonIds])
}

function getStorageData(flag?: boolean) {
  if (flag) {
    let projects = storage.get(Constants.STORAGE_ATTENDANCE_PROJECT)
    form.projects = (projects && projects.length) ? projects : [new AttendanceProjectEntity(null, null, 1, [new AttendanceTaskEntity('', '', '', 100, CommonUtil.getDateStart(new Date()), CommonUtil.getDateStart(new Date()), 1, '', '')])]
    let absence = storage.getWithExpiry(Constants.STORAGE_ATTENDANCE_ABSENCE)
    form.absence = absence ? absence : null
  }
  let carbons = storage.get(Constants.STORAGE_ATTENDANCE_CARBON)
  if (carbons) {
    form.receiveIds = carbons[0] ? carbons[0] : []
    form.carbonIds = carbons[1] ? carbons[1] : []
  }
}

function validateForm(form: any): boolean {
  if (totalInvest.value > investLimit) {
    ElMessage.warning({
      message: `总投入超出${investLimit}人天`
    })
    return false
  }
  for (const project of form.projects) {
    // 检查 projectId 是否为 null
    if (project.projectId === null) {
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

  // 如果所有验证通过
  return true;
}

function parseTimeString(time: Date, timeString: string) {
  // 解析时间字符串，例如 "09:00" 或 "17:30"
  const date: Date = new Date(time);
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

function delAppendix() {
  appendixDel.value = true
}

function submit() {
  dialogVisible.value = false
  if (validateForm(form)) {
    if (isEdit.value === true) {
      update()
    } else {
      save()
    }
  }
}

async function save() {
  loading.value = true
  let absence: AbsenceEntity | null = null;
  if (form.absence) {
    absence = new AbsenceEntity(form.absence.absenceType, form.absence.projectId, form.absence.absenceRange);
  }
  let appendix: string | null = null;
  if (form.appendix && form.appendix.length) {
    const res = await upload(ApiConstants.FILE_ATTENDANCE, form.appendix[0].raw)
    if (res.code === 200) {
      appendix = res.file
    } else {
      loading.value = false
      return
    }
  }
  let saveForm: AttendanceEntity = {
    date: new Date(),
    projects: form.projects,
    receiveIds: form.receiveIds,
    carbonIds: [...form.carbonIds, ...defaultIds.value],
    appendix: appendix,
    absence: absence
  }
  clock(saveForm).then(res => {
    if (res.code === 200) {
      ElMessage.success({
        message: '提交日报成功'
      })
      initData()
      const event_attendance = new CustomEvent(Constants.EVENT_ATTENDANCE);
      window.dispatchEvent(event_attendance);
    }
    loading.value = false
  })
}

async function update() {
  loading.value = true
  let absence: AbsenceEntity | null = null;
  if (form.absence && form.absence.absenceType) {
    absence = new AbsenceEntity(form.absence.absenceType, form.absence.projectId, form.absence.absenceRange);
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
    appe = appendixDel ? null : appendix.fileId
  }
  let updateForm: {
    attendanceId: string | undefined,
    projects: AttendanceProjectEntity[],
    receiveIds: string[],
    carbonIds: string[],
    appendix: string | null,
    absence: AbsenceEntity | null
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
      if (appendix.fileId && appendix.fileId.length) {
        if (res.code === 200) {
          appendix.fileId = null
          appendix.fileName = null
        } else {
          loading.value = false
          return
        }
      }
      isEdit.value = false
      ElMessage.success({
        message: '修改日报成功'
      })
      initData()
    }
    loading.value = false
  })
}

async function openDialog() {
  if (validateForm(form)) {
    isAbsence.value = false
    const res = await infoDate(new Date())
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
    } else if (res.date.status === 1 || res.date.status === 2) {
      isAbsence.value = false;
    }
    defaultIds.value = form.projects.map(project =>
        projectOptions.value.find(option => option.divisionId === project.projectId)?.projectManagerId as string
    )
    send2List().then((res) => {
      defaultIds.value.push(res.list[0].userId)
      // defaultReceive.push(res.list[0].userId)
    })
    // let defaultReceive = ["28", "2", "17", "20"]
    defaultIds.value = [...defaultIds.value]
    defaultIds.value = [...new Set(defaultIds.value)]
    form.receiveIds = form.receiveIds.filter(value => !defaultIds.value.includes(value))
    form.carbonIds = form.carbonIds.filter(value => !defaultIds.value.includes(value))
    dialogVisible.value = true
  }
}

function closeDialog() {
  dialogVisible.value = false
}

function downloadAppendix() {
  if (appendix.fileId) {
    download(appendix.fileId)
  }
}

function initData() {
  loading.value = true
  appendixDel.value = false
  getSampleProject({
    extra: [
      {
        type: 'in',
        field: 'divisionStatus',
        value: [2, 5, 9, 8, 10]
      }
    ]
  }).then(res => {
    if (res.code === 200) {
      console.log(res)
      projectOptions.value = res.list
      isAttendance(CommonUtil.getDateStart(new Date())).then(res => {
        if (res.code === 200) {
          if (!res.attendance) {
            enable.value = true
            getStorageData(true)
            loading.value = false
            form.appendix = []
          } else {
            getSampleProject({
              extra: [
                {
                  type: 'in',
                  field: 'divisionStatus',
                  value: [2, 5, 9, 8, 10]
                }
              ]
            }).then((res) => {
              projectOptions.value = res.list
              console.log(projectOptions.value)
            })
            enable.value = false
            infoAttendance(res.attendance).then(res => {
              if (res.code === 200 && res.attendance) {
                form.attendanceId = res.attendance.attendanceId
                form.projects = res.attendance.projects.map((project: any) =>
                    new AttendanceProjectEntity(project.projectId, project.projectName || project.projectDivisionName, project.invest, project.tasks.map((task: any) => new AttendanceTaskEntity(task.module ? task.module.moduleId : '', task.task, task.tracker, task.progress, task.startTime, task.endTime, task.status, task.exposures, task.brief)))
                )
                lastTimestamp.value = new Date(`${res.attendance.createdTime}z`)
                getStorageData(false)
                form.absence = (res.attendance.absence && res.attendance.absence.absenceId) ? {
                      absenceType: res.attendance.absence.absenceType,
                      projectId: res.attendance.absence.projectId,
                      absenceRange: res.attendance.absence.absenceRange,
                      startTime: res.attendance.absence.startTime,
                      endTime: res.attendance.absence.endTime,
                    } :
                    null
                if (res.attendance.appendix) {
                  appendix.fileId = res.attendance.appendix.fileId
                  appendix.fileName = res.attendance.appendix.fileName
                }
              } else {
                getStorageData(true)
              }
              loading.value = false
              form.appendix = []
            })
          }
        } else {
          loading.value = false
          form.appendix = []
        }
      })
      getAllModule().then((res) => {
        if (res.code == 200) {
          moduleOptions.value = res.list
          // console.log(moduleOptions.value)
        }
      })
    } else {
      loading.value = false
    }
  })
}

const toAttendanceList = () => {
  $router.push('/home/clock/list')
}

watch(
    () => form,  // 监听 form 对象的变化
    (newValue) => {
      realInvest.value = form.projects.reduce((sum, project) => sum + project.invest, 0)
      projectNum.value = form.projects.length
      saveData()
    },
    {deep: true} // 监听深层次变化
);

onMounted(async () => {
  initData()
  console.log(projectOptions.value)
  intervalId = setInterval(() => {
    const targetTime = new Date();
    targetTime.setHours(20, 30, 0, 0);
    timestamp.value = new Date();
    if (timestamp.value.getTime() > targetTime.getTime()) {
      investLimit = 1.25
      investOptions.value = [0.25, 0.5, 0.75, 1.0, 1.25]
    }
  })
})

onBeforeUnmount(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  height: 100%;

  .el-card {
    width: 100%;
  }

  .content-fixed {
    width: 100%;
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

  .content {
    width: 100%;
    padding-left: 12px;
    padding-right: 12px;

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

    .card-file {
      :deep(.el-card__body) {
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 2px 8px;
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
  }
}
</style>