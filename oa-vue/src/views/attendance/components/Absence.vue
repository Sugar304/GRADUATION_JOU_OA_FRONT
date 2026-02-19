<template>
  <el-row style="width: 100%">
    <el-form ref="formRef" :model="form" :rules="formRules" label-position="left" label-width="120px" style="width: 100%">
      <!-- 项目选择 -->
      <el-row style="width: 100%">
        <el-col :span="12">
          <el-form-item label="项目" prop="projectId">
            <el-select
                v-model="form.projectId"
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
        </el-col>
      </el-row>

      <!-- 请假类型选择 -->
      <el-row style="width: 100%">
        <el-col :span="24">
          <el-form-item label="请假类型" prop="absenceType">
            <el-radio-group v-model="form.absenceType" style="display: flex; flex-wrap: wrap; justify-content: flex-start;">
              <el-radio v-for="item in AbsenceTypeOptions" :label="item.absenceType" border
                        style="flex: 0 1 80px; margin: 10px;">{{ item.absenceName }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 请假开始时间选择 -->
      <el-row style="width: 100%">
        <el-col :span="24">
          <el-form-item label="请假开始时间" prop="startDate">
            <el-row>
              <el-date-picker
                  v-model="form.startDate"
                  type="date"
                  placeholder="选择日期"
                  format="YYYY/MM/DD"
                  value-format="YYYY-MM-DD"
                  style="width: 160px;"
              />
              <el-select v-model="form.startTime" style="margin-left: 10px; width: 120px">
                <el-option
                    v-for="option in [AttendanceTimeOptions[0], AttendanceTimeOptions[2]]"
                    :key="option"
                    :value="option"
                />
              </el-select>
            </el-row>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 请假结束时间选择 -->
      <el-row style="width: 100%">
        <el-col :span="24">
          <el-form-item label="请假结束时间" prop="endDate">
            <el-row>
              <el-date-picker
                  v-model="form.endDate"
                  type="date"
                  placeholder="选择日期"
                  format="YYYY/MM/DD"
                  value-format="YYYY-MM-DD"
                  style="width: 160px;"
              />
              <el-select v-model="form.endTime" style="margin-left: 10px; width: 120px">
                <el-option
                    v-for="option in [AttendanceTimeOptions[1], AttendanceTimeOptions[3]]"
                    :key="option"
                    :value="option"
                />
              </el-select>
            </el-row>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 提交和取消按钮 -->
      <el-row style="width: 100%;">
        <el-col :span="12" style="display: flex; align-items: center; justify-content: center">
          <el-button type="warning" size="small" @click="cancel">取消</el-button>
        </el-col>
        <el-col :span="12" style="display: flex; align-items: center; justify-content: center">
          <el-button type="primary" size="small" @click="submit">提交</el-button>
        </el-col>
      </el-row>
    </el-form>
  </el-row>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from "vue";
import type { SampleProject } from "@/model/entity/SampleProject";
import { getSampleProject } from "@/api/ProjectApi";
import { AbsenceRangeOptions, AbsenceTypeOptions, AttendanceTimeOptions } from "@/model/constants/OptionsConstants";
import { absence } from "@/api/AttendanceApi";
import { ElMessage, ElMessageBox } from "element-plus";
import CommonUtil from "@/utils/CommonUtil";

const props = defineProps<{
  selectedDate: Date
}>();

const emit = defineEmits(['close']);

const formRef = ref();

const form = reactive<{
  projectId: string;
  absenceType: number | null;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
}>({
  projectId: '',
  absenceType: null, // 初始化为null，以确保没有默认选中
  startDate: `${props.selectedDate.getFullYear()}-${String(props.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(props.selectedDate.getDate()).padStart(2, '0')}`,
  endDate: `${props.selectedDate.getFullYear()}-${String(props.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(props.selectedDate.getDate()).padStart(2, '0')}`,
  startTime: AttendanceTimeOptions[0],
  endTime: AttendanceTimeOptions[3]
});

const projectOptions = ref<any[]>([]);

const formRules = {
  projectId: [{ required: true, message: '请选择项目', trigger: 'change' }],
  absenceType: [{ required: true, message: '请选择请假类型', trigger: 'change' }], // 确保请假类型是必填项
  startDate: [
    { required: true, message: '请选择开始日期', trigger: 'change' },
    {
      validator: (rule: any, value: any, callback: Function) => {
        const date1 = new Date(`${form.startDate}T${form.startTime}`);
        const date2 = new Date(`${form.endDate}T${form.endTime}`);
        if (form.startDate === form.endDate && date1.getTime() >= date2.getTime()) {
          callback(new Error('开始时间必须小于结束时间'));
        }
        callback();
      }, trigger: 'change'
    }
  ],
  endDate: [
    { required: true, message: '请选择结束日期', trigger: 'change' },
    {
      validator: (rule: any, value: any, callback: Function) => {
        if (new Date(form.startDate) > new Date(form.endDate)) {
          callback(new Error('结束日期不能早于开始日期'));
        } else {
          callback();
        }
      }, trigger: 'change'
    }
  ],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }]
};

function cancel() {
  emit('close');
}

function submit() {
  // 触发表单验证
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      // 表单验证通过，执行提交逻辑
      const data = {
        projectId: form.projectId,
        absenceType: form.absenceType,
        startTime: new Date(`${form.startDate}T${form.startTime}`),
        endTime: new Date(`${form.endDate}T${form.endTime}`),
      };

      absence(data).then(res => {
        if (res.code === 200) {
          const dates: any[] = res.absence.map((val: string) => CommonUtil.formatUTCDateString(val));
          ElMessage.success(dates.join(', ') + ' 成功请假');
          emit('close'); // 成功后关闭弹窗
        } else {
          // API 请求失败，显示错误提示框
          ElMessageBox.alert('请正确填写表单或检查网络连接', '错误', {
            confirmButtonText: '确定',
            type: 'error',
          });
        }
      }).catch(() => {
        // 捕获API调用的异常情况
        ElMessageBox.alert('请假申请失败，请检查您的网络连接或稍后再试', '错误', {
          confirmButtonText: '确定',
          type: 'error',
        });
      });
    }
  });
}

function initData() {
  getSampleProject({
    extra: [
      {
        type: 'in',
        field: 'divisionStatus',
        value: [2, 5, 9, 8 ,10]
      }
    ]
  }).then(res => {
    if (res.code === 200) {
      projectOptions.value = res.list;
    }
  });
}

watch(() => props.selectedDate, () => {
  form.startDate = `${props.selectedDate.getFullYear()}-${String(props.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(props.selectedDate.getDate()).padStart(2, '0')}`;
  form.endDate = `${props.selectedDate.getFullYear()}-${String(props.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(props.selectedDate.getDate()).padStart(2, '0')}`;
  form.startTime = AttendanceTimeOptions[0];
  form.endTime = AttendanceTimeOptions[3];
});

watch(() => form.startTime, () => {
  if (form.startTime === AttendanceTimeOptions[2]) {
    form.endTime = AttendanceTimeOptions[3];
  }
});

watch(() => form.endTime, () => {
  if (form.endTime === AttendanceTimeOptions[1]) {
    form.startTime = AttendanceTimeOptions[0];
  }
});

onMounted(() => {
  initData();
});
</script>


<style scoped lang="scss">
.el-form {
  :deep(.el-form-item__label) {
    color: black;
    font-weight: bolder;
  }
}

</style>