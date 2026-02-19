<template>
  <el-dialog
      title="提交打卡"
      :model-value="dialogVisible"
      @close="close()"
  >

    <el-col v-if="!isAbsence || mode == 'carbon'">
      <el-row>
        <label>选择收件人：</label>
        <el-select
            :model-value="receiveIds"
            @change="(value: string[]) => emit('update:receiveIds', value)"
            multiple
            style="margin-left: 50px; width: 400px;"
            placeholder="请选择收件人"
            clearable
            filterable
        >
          <el-option
              v-for="item in userOptions"
              :key="item.userId"
              :label="item.realName+`_`+item.username"
              :value="item.userId"
              :disabled="defaultIds.includes(item.userId) || carbonIds.includes(item.userId)"
          >
          </el-option>
        </el-select>
      </el-row>
      <el-row style="margin-top: 50px;">
        <label>选择抄送人：</label>
        <el-select
            :model-value="carbonIds"
            @change="(value: string[]) => emit('update:carbonIds', value)"
            multiple
            style="margin-left: 50px; width: 400px;"
            placeholder="请选择收件人"
            clearable
            filterable
        >
          <el-option
              v-for="item in userOptions"
              :key="item.userId"
              :label="item.realName+`_`+item.username"
              :value="item.userId"
              :disabled="defaultIds.includes(item.userId) || receiveIds.includes(item.userId)"
          >
          </el-option>
        </el-select>
      </el-row>
      <el-row style="margin-top: 50px;">
        <label>默认抄送人：</label>
        <el-select
            :model-value="defaultIds"
            multiple
            style="margin-left: 50px; width: 400px;"
            clearable
            filterable
            disabled
        >
          <el-option
              v-for="item in userOptions"
              :key="item.userId"
              :label="item.realName+`_`+item.username"
              :value="item.userId"
          >
          </el-option>
        </el-select>
      </el-row>
    </el-col>
    <el-col v-else-if="isAbsence && absence && mode == 'absence'">
      <el-row style="display: flex; align-content: center; ">
        <el-icon>
          <Warning/>
        </el-icon>
        <el-text type="warning" style="bottom: 30px">工作时长不足一天，请填写请假信息</el-text>
      </el-row>
      <el-form :model="absence" style="margin-top: 50px;" :rules="formRules" ref="formRef">
        <el-form-item label="请假类型" prop="absenceType">
          <el-select
              v-model="absence.absenceType"
              style="width: 400px;"
              clearable
              filterable
          >
            <el-option
                v-for="item in AbsenceTypeOptions"
                :key="item.absenceType"
                :label="item.absenceName"
                :value="item.absenceType"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="项目" prop="projectId">
          <el-select
              v-model="absence.projectId"
              :filterable="true"
              placeholder="请选择项目"
              style="width: 240px"
          >
            <el-option
                v-for="option in projectOptions"
                :key="option.divisionId"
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
        <el-row style="margin-top: 50px; width: 100%; justify-content: space-between">
          <el-form-item prop="range" label="请假周期">
            <el-select
                v-model="absence.absenceRange"
                value-key="id"
                :filterable="true"
                placeholder="请选择时间"
                style="width: 240px"
            >
              <el-option
                  v-for="(option, index) in AbsenceRangeOptions"
                  :key="index"
                  :label="`${option.startTime}-${option.endTime}`"
                  :value="option.id"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-row>
        <el-form-item label="人天">
          <el-input disabled :model-value="getInvest()">
          </el-input>
        </el-form-item>
      </el-form>
    </el-col>
    <template #footer>
      <div
          style="margin-top: 50px;"
      >
        <div v-if="isAbsence && mode == 'absence'">
          <el-button @click="close()">取消</el-button>
          <el-button
              type="primary"
              @click="next()"
          >下一步
          </el-button>
        </div>
        <div v-else>
          <el-button @click="close()">取消</el-button>
          <el-button v-if="isAbsence" @click="last()">上一步</el-button>
          <el-button
              type="primary"
              @click="submit()"
          >提交
          </el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {Warning} from '@element-plus/icons-vue'
import {computed, onBeforeUnmount, onMounted, ref, watch} from "vue";
import {getSampleUser} from "@/api/UserApi";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";
import type AbsenceEntity from "@/model/entity/AbsenceEntity";
import {type ElForm, ElMessage} from "element-plus";
import {saveAsset} from "@/api/AssetApi";
import type {SampleProject} from "@/model/entity/SampleProject";
import {AbsenceRangeOptions, AbsenceTypeOptions} from "@/model/constants/OptionsConstants";
import {listMyAttendance} from "@/api/AttendanceApi";

const props = defineProps<{
  dialogVisible: boolean;
  isAbsence: boolean
  receiveIds: string[];
  carbonIds: string[];
  defaultIds: string[];
  absence: {
    absenceType: number,
    projectId: string,
    absenceRange: number
  } | null;
  projectOptions: SampleProject[]
}>();

const emit = defineEmits(['update:receiveIds', 'update:carbonIds', 'update:isAbsence', 'update:absence', 'close', 'submit'])

const formRef = ref<InstanceType<typeof ElForm>>();

const mode = ref<string>('absence')



const userOptions = ref<{
  userId: string,
  username: string,
  realName: string,
}[]>([])

const formRules = ref({
  absenceType: [
    {required: true, message: '请选择请假类型', trigger: 'blur'}
  ],
  projectId: [
    {required: true, message: '请选择项目', trigger: 'blur'}
  ],
  startTime: [
    {required: true, message: '开始时间不能为空', trigger: 'blur'}
  ],
  endTime: [
    {required: true, message: '结束时间不能为空', trigger: 'blur'}
  ]
});

function next() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      mode.value = 'carbon'
    } else {
      console.error('验证失败');
    }
  });
}

function last() {
  mode.value = 'absence'
}

function close() {
  mode.value = 'absence'
  emit('close')
}

function submit() {
  emit('submit')
}

function getInvest() {
  if (!props.absence) {
    return 0;
  }
  if (props.absence.absenceRange === 1) {
    return 1
  } else {
    return 0.5
  }
}

function upDateTime(data:any){
  listMyAttendance(data).then(()=>{
    console.log("datta-"+JSON.stringify(data))
  })
}

onMounted(() => {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list
    }
  })
})

onBeforeUnmount(() => {
  close()
})
</script>

<style scoped lang="scss">

</style>