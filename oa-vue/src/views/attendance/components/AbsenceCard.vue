<template>
  <el-card
      style="--el-card-padding: 28px; width: 100%; display: flex; flex-direction: row; justify-content: start; border-radius: 20px; position:relative;">
    <el-form ref="formRef" :model="absence" :rules="formRules_absence">
      <el-row>
        <el-form-item label="项目" prop="projectId">
          <el-select
              v-model="absence.projectId"
              :filterable="true"
              placeholder="请选择项目"
              style="width: 240px"
              :disabled="!enable"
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
        <el-form-item label="请假时长(人天): ">
          <el-input :model-value="getInvest()" :formatter="(value: string) => `${value} 人天`" disabled
                    style="width: auto; text-align: center"></el-input>
        </el-form-item>
      </el-row>
      <el-row style="margin-top: 20px">
        <el-form-item label="请假类型" prop="absenceType">
          <el-select
              v-model="absence.absenceType"
              style="width: 400px;"
              clearable
              filterable
              :disabled="!enable"
          >
            <el-option
                v-for="item in AbsenceTypeOptions"
                :key="item.absenceType"
                :label="item.absenceName"
                :value="item.absenceType"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-row>
      <el-row style="margin-top: 20px">
        <el-form-item prop="absenceRange" label="请假周期">
          <el-select
              v-if="enable"
              v-model="absence.absenceRange"
              value-key="id"
              :filterable="true"
              placeholder="请选择时间"
              style="width: 240px"
              :disabled="!enable"
          >
            <el-option
                v-for="option in AbsenceRangeOptions"
                :key="option.id"
                :label="`${option.startTime}-${option.endTime}`"
                :value="option.id"
            >
            </el-option>
          </el-select>
          <el-text v-else>{{ absence.startTime + " - " + absence.endTime }}</el-text>
        </el-form-item>
      </el-row>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import {AbsenceRangeOptions, AbsenceTypeOptions} from "@/model/constants/OptionsConstants";
import {ref} from "vue";
import type {SampleProject} from "@/model/entity/SampleProject";
import type {FormInstance} from "element-plus";

const props = defineProps<{
  absence: {
    projectId: string,
    absenceType: number,
    absenceRange: number,
    startTime: string,
    endTime: string
  },
  projectOptions: SampleProject[]
  enable: boolean
}>();

defineExpose({validate, getInvest})

const formRef = ref<FormInstance>()

const formRules_absence = ref({
  absenceType: [
    {required: true, message: '请选择请假类型', trigger: 'blur'}
  ],
  projectId: [
    {required: true, message: '请选择项目', trigger: 'blur'}
  ],
  range: [
    {required: true, message: '请假周期不能为空', trigger: 'blur'}
  ],
});

function getInvest() {
  if (!props.absence) {
    return 0;
  }
  if (props.absence.absenceRange == 1) {
    return 1
  } else {
    return 0.5
  }
}

async function validate(): Promise<boolean> {
  const flag = await formRef.value?.validate()
  return (flag) ? flag : false
}
</script>

<style scoped lang="scss">

</style>