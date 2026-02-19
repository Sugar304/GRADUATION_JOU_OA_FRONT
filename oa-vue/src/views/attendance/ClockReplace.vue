<template>
  <el-col class="container" v-loading="loading">
    <el-row class="content-fixed" style="height: 36px">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock' }">
          工作日报
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock/list' }">
          考勤记录
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/clock/replace' }">
          <div style="font-weight: bolder; color: #41b883">日报补交</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-fixed">
      <el-card style="width: 100%">
        <el-row style="justify-content: space-between; align-items: center">
          <div
              style="
              width: 260px;
              display: flex;
              flex-direction: column;
              align-items: end;
            "
          >
            <el-text class="text-title">
              当前用户:
              <el-text class="text-content">{{ user.realName }}</el-text>
            </el-text>
            <el-text class="text-title">
              当前时间:
              <el-text class="text-content">{{
                  CommonUtil.formatDate(timestamp)
                }}
              </el-text>
            </el-text>
            <el-text class="text-title">
              补卡日期:
              <el-text class="text-content">
                {{ CommonUtil.formatDateString(lastTimestamp as number).slice(0, -8) }}
              </el-text>
            </el-text>
          </div>
          <div style="display: flex; flex-direction: row">
            <el-button
                type="primary"
                style="width: 100px; height: 40px; margin-left: 20px"
                @click="openDialog()"
            >
              提交补卡申请
            </el-button>
          </div>
        </el-row>
      </el-card>
    </el-row>
    <el-col class="content">
      <el-form
          class="form-project"
          :inline="true"
          style="margin-top: 5px"
      >
        <el-card style="width: 100%">
          <el-form-item label="今日投入项目: ">
            <el-input-number
                v-model="projectNum"
                :min="1"
                @change="handleProjects"
            >
            </el-input-number>
          </el-form-item>
          <el-form-item label="打卡时间" prop="projectId">
            <el-select
                v-model="createdTime"
                placeholder="请选择打卡时间"
                style="width: 100px"
            >
              <el-option
                  v-for="option in timeOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="工作时长(人天): ">
            <el-input
                disabled
                v-model="totalInvest"
                style="width: auto; text-align: center"
                :formatter="(value: string) => `${value} 人天`"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button v-if="!form.absence" style="width: 40px; height: 40px; margin-left: 20px; border-radius: 20px"
                       type="primary"
                       @click="addAbsence()">
              请假
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-upload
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
                       :enable="true"></AbsenceCard>
          <el-button :disabled="!form.projects.length" circle type="danger"
                     @click="() => {form.absence = null}" style="position: absolute; top: 24px; right: 20px">
            <el-icon size="18">
              <Delete/>
            </el-icon>
          </el-button>
        </el-form-item>
        <el-form-item
            class="form-item-tasks"
            prop="projects"
            style="margin-top: 5px"
        >
          <el-card v-if="form.projects.length" style="--el-card-padding: 28px; width: 100%">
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
                            :disabled="(form.projects.map(value => value.projectId)).includes(option.divisionId)"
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
                      <el-button
                          type="danger"
                          circle
                          :disabled="form.projects.length === 1 && !form.absence"
                          @click="delProject(index)"
                      >
                        <el-icon size="18">
                          <Delete/>
                        </el-icon>
                      </el-button>
                    </el-form-item>
                  </div>
                </el-row>
              </el-form>
              <AttendanceProjectItem
                  style="margin-top: 20px"
                  :lastTimestamp="new Date(lastTimestamp as number)"
                  :enable="true"
                  :index="index"
                  :project="item"
                  :projectOptions="projectOptions"
                  :module-options="moduleOptions"
              ></AttendanceProjectItem>
            </el-col>
          </el-card>
        </el-form-item>
      </el-form>
    </el-col>
  </el-col>
  <CarbonDialog
      :dialog-visible="dialogVisible"
      v-model:receive-ids="form.receiveIds"
      v-model:carbon-ids="form.carbonIds"
      :default-ids="defaultIds"
      :isAbsence="isAbsence"
      :absence="form.absence"
      :projectOptions="projectOptions"
      @close="closeDialog()"
      @submit="submit()"
  ></CarbonDialog>
</template>

<script setup lang="ts">
import {ArrowRight, Delete} from "@element-plus/icons-vue";
import CommonUtil from "@/utils/CommonUtil";
import CarbonDialog from "@/views/attendance/components/AttendanceSubmitDialog.vue";
import AttendanceProjectItem from "@/views/attendance/components/AttendanceProjectItem.vue";
import {useRoute, useRouter} from "vue-router";
import {computed, onBeforeUnmount, onMounted, reactive, ref, watch} from "vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";
import type {SampleProject} from "@/model/entity/SampleProject";
import type AttendanceEntity from "@/model/entity/AttendanceEntity";
import {
  ElMessage,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {
  clock,
  infoAttendance,
  isAttendance,
  replace, send2List,
} from "@/api/AttendanceApi";
import {getSampleProject} from "@/api/ProjectApi";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {getAllModule} from "@/api/ModuleApi";
import AbsenceEntity from "@/model/entity/AbsenceEntity";
import {upload} from "@/api/FileApi";
import ApiConstants from "@/model/constants/ApiConstants";
import {AbsenceRangeOptions} from "@/model/constants/OptionsConstants";
import AbsenceCard from "@/views/attendance/components/AbsenceCard.vue";
import {infoDate} from "@/api/SysDateApi";

const $router = useRouter();
const $route = useRoute();
const uploadRef = ref<UploadInstance>()
const absenceRef = ref<any>()
const user = ref(storage.get(Constants.STORAGE_USER));
const timestamp = ref(new Date());
const lastTimestamp = ref<number | undefined>(undefined);
const createdTime = ref(2);
let intervalId: NodeJS.Timeout | number | undefined = undefined;
const loading = ref(false);
const dialogVisible = ref(false);
const isAbsence = ref(false);
const projectNum = ref(1);
const totalInvest = computed(() => {
  if (form.absence && absenceRef.value) {
    return realInvest.value + absenceRef.value.getInvest()
  } else {
    return realInvest.value
  }
})
const realInvest = ref(0)

const form = reactive<{
  createdTime: Date;
  projects: AttendanceProjectEntity[];
  receiveIds: string[];
  carbonIds: string[];
  appendix: UploadFile[],
  absence: {
    absenceType: number,
    projectId: string,
    absenceRange: number,
    startTime: string,
    endTime: string
  } | null
}>({
  createdTime: getUtcDateTime(17, 30, 0),
  projects: [],
  receiveIds: [],
  carbonIds: [],
  appendix: [],
  absence: null
});
const defaultIds = ref<string[]>([]);
const timeOptions = ref([
  {
    label: "12:00",
    value: 1,
  },
  {
    label: "17:30",
    value: 2,
  },
  {
    label: "20:30",
    value: 3,
  },
]);
const projectOptions = ref<SampleProject[]>([]);
const investOptions = ref([0.25, 0.5, 0.75, 1.0, 1.25]);
const moduleOptions = ref<ModuleEntity[]>([])

const formRules = ref({
  projectId: [
    {required: true, message: "Project ID is required", trigger: "change"},
  ],
  invest: [
    {required: true, message: "Invest cannot be null", trigger: "change"},
  ],
});

function handleProjects() {
  while (projectNum.value != form.projects.length) {
    if (projectNum.value > form.projects.length) {
      form.projects.push(
          new AttendanceProjectEntity(null, null, 1, [
            new AttendanceTaskEntity(
                "",
                "",
                "",
                100,
                CommonUtil.getDateStart(new Date(lastTimestamp.value as number)),
                CommonUtil.getDateStart(new Date(lastTimestamp.value as number)),
                1,
                "",
                "",
            ),
          ])
      );
    } else if (projectNum.value < form.projects.length) {
      form.projects.pop();
    }
  }
}

function delProject(index: number) {
  form.projects.splice(index, 1);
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

async function openDialog() {
  if (validateForm(form)) {
    isAbsence.value = false
    const res = await infoDate(new Date(lastTimestamp.value as number))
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
      } else if (totalInvest.value < 0.5) {
        ElMessage.warning({
          message: '总投入 < 0.5, 请补全日报'
        })
        return
      } else if (realInvest.value < 0.5 && form.absence) {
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
    defaultIds.value = form.projects.map(
        (project) =>
            projectOptions.value.find(
                (option) => option.projectId === project.projectId
            )?.projectManagerId as string
    );
    send2List().then((res) => {
      defaultIds.value.push(res.list[0].userId)
      // defaultReceive.push(res.list[0].userId)
    })
    form.receiveIds = form.receiveIds.filter(
        (value) => !defaultIds.value.includes(value)
    );
    form.carbonIds = form.carbonIds.filter(
        (value) => !defaultIds.value.includes(value)
    );
    dialogVisible.value = true;
  }
}

function closeDialog() {
  dialogVisible.value = false;
}

function validateForm(form: any): boolean {
  if (totalInvest.value > 1.25) {
    ElMessage.warning({
      message: "总投入超出1.25人天",
    });
    return false;
  }
  if (![1, 2, 3].includes(createdTime.value)) {
    ElMessage.warning({
      message: "错误的打卡时间",
    });
    return false;
  }
  for (const project of form.projects) {
    // 检查 projectId 是否为 null
    if (project.projectId === null) {
      ElMessage.warning({
        message: "未选择的项目",
      });
      return false;
    }

    // 验证每个项目中的任务
    for (const task of project.tasks) {
      if (
          !task.moduleId || task.moduleId.trim() === '' || task.task.trim() === "" ||
          task.tracker.trim() === "" ||
          isNaN(task.progress) ||
          isNaN(task.status) ||
          task.startTime === null ||
          task.endTime === null
      ) {
        ElMessage.warning({
          message: "未填写完全的任务",
        });
        return false;
      }
    }
  }

  // 如果所有验证通过
  return true;
}

function submit() {
  dialogVisible.value = false;
  if (validateForm(form)) {
    save();
  }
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

function parseTimeString(time: Date, timeString: string) {
  // 解析时间字符串，例如 "09:00" 或 "17:30"
  const date: Date = new Date(time);
  const [hours, minutes] = timeString.split(':').map(Number);
  // 设置时间
  date.setHours(hours, minutes, 0, 0);
  return date;
}

async function save() {
  loading.value = true;
  let date: Date | null = null
  let time: string | null = null
  switch (createdTime.value) {
    case 1:
      date = getUtcDateTime(12, 0, 0);
      time = '12:00:00'
      break;
    case 2:
      date = getUtcDateTime(17, 30, 0);
      time = '17:30:00'
      break;
    case 3:
      date = getUtcDateTime(20, 30, 0);
      time = '20:30:00'
      break;
  }
  if (!date || !time) {
    ElMessage.error({
      message: '错误的打卡日期'
    })
    return
  }
  let absence: {
    absenceType: number;
    projectId: string;
    absenceRange: number
  } | null = null;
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
  let replaceForm: {
    date: Date,
    time: string,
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
    date: date,
    time: time,
    projects: form.projects,
    receiveIds: form.receiveIds,
    carbonIds: [...form.carbonIds, ...defaultIds.value],
    appendix: appendix,
    absence: absence,
  }
  replace(replaceForm).then((res) => {
    if (res.code === 200) {
      ElMessage.success({
        message: "补交日报成功",
      });
      $router.back();
    }
    loading.value = false;
  });
}

function initData() {
  loading.value = true;
  getSampleProject({
    extra: [
      {
        type: "in",
        field: "divisionStatus",
        value: [2, 5, 9, 8, 10],
      },
    ],
  }).then((res) => {
    if (res.code === 200) {
      projectOptions.value = res.list;
      form.projects.push(
          new AttendanceProjectEntity(null, null, 1, [
            new AttendanceTaskEntity(
                "",
                "",
                "",
                100,
                CommonUtil.getDateStart(new Date(lastTimestamp.value as number)),
                CommonUtil.getDateStart(new Date(lastTimestamp.value as number)),
                1,
                "",
                "",
            ),
          ])
      );

      let carbons = storage.get(Constants.STORAGE_ATTENDANCE_CARBON);
      if (carbons) {
        form.receiveIds = carbons[0] ? carbons[0] : [];
        form.carbonIds = carbons[1] ? carbons[1] : [];
      }
      getAllModule().then((res) => {
        if (res.code == 200) {
          moduleOptions.value = res.list
        }
      })
    }
    loading.value = false;
  });
}

function getUtcDateTime(hour: number, minutes: number, second: number) {
  // 创建精确的日期副本，不进行UTC转换
  let targetDate = new Date(lastTimestamp.value as number);
  // 只设置时间部分
  targetDate.setHours(hour, minutes, second, 0);
  // 直接返回日期对象，避免时区转换
  return targetDate;
}

watch(
    () => form, // 监听 form 对象的变化
    (newValue) => {
      realInvest.value = form.projects.reduce(
          (sum, project) => sum + project.invest,
          0
      );
      projectNum.value = form.projects.length
    },
    {deep: true} // 监听深层次变化
);

watch(() => createdTime.value, (newValue) => {
  if (createdTime.value === 3) {
    investOptions.value = [0.25, 0.5, 0.75, 1.0, 1.25];
  } else {
    investOptions.value = [0.25, 0.5, 0.75, 1.0];
  }
}, {
  immediate: true
})

onMounted(() => {
  lastTimestamp.value = Number($route.query.date) || undefined;
  initData();
  intervalId = setInterval(() => {
    timestamp.value = new Date();
  });
});

onBeforeUnmount(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});
</script>

<style scoped lang="scss">
.container {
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
    }
  }
}
</style>