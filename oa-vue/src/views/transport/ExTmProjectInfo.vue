<template>
  <el-col class="content">
    <el-card>
      <el-form
          ref="formRef"
          :model="form"
          :rules="formRules"
          label-width="150px"
          v-loading="loading"
          style="display: flex; flex-wrap: wrap; justify-content: space-around ;  "
      >
        <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 80%;">
          <el-card
              class="box-card"
              style="width: 100%;"
          >
            <el-row style="width: 100%; justify-content: space-between;">
              <el-row>
                <span style="text-align: center">项目信息</span>
                <el-row style="margin-left: 20px">
                  <el-tag>创建人</el-tag>
                  <span>{{
                      creatorRealName
                    }}</span>
                </el-row>
                <el-row style="margin-left: 20px">
                  <el-tag>创建时间</el-tag>
                  <span>{{ CommonUtil.formatUTCDateString(form.createdTime) }}</span>
                </el-row>
              </el-row>
              <div v-if="!isEdit">
                <el-button
                    type="primary"
                    plain
                    @click="editEnable()"
                >点击编辑
                </el-button>
              </div>
              <div v-else>
                <el-button
                    type="warning"
                    plain
                    @click="exitEdit()"
                >退出编辑
                </el-button>
                <el-button
                    v-if="isEdit"
                    type="success"
                    plain
                    @click="submit()"
                >提交修改
                </el-button>
              </div>
              <el-dialog
                  v-model="dialogVisible_warning"
                  title="警告"
                  width="500"
              >
                <span>没有编辑权限，请联系管理员！</span>
                <template #footer>
                  <div class="dialog-footer">
                    <!-- <el-button @click="dialogVisible = false">取消</el-button> -->
                    <el-button
                        type="primary"
                        @click="dialogVisible_warning = false"
                    >
                      确认
                    </el-button>
                  </div>
                </template>
              </el-dialog>
            </el-row>
          </el-card>
          <CustomTitle title="基本信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >
            <el-row>
              <el-form-item
                  label="项目编号"
                  prop="tmpSerial"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="form.tmpSerial"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>
              <el-form-item
                  label="项目名称"
                  prop="tmpName"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="form.tmpName"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item
                  label="项目类型"
                  prop="projectType.projectType"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.projectType.projectType"
                    placeholder="请选择项目类型"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in projectTypeOptions"
                      :key="item.projectTypeId"
                      :label="item.projectType"
                      :value="item.projectTypeId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                  label="项目状态"
                  prop="projectStatus"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="form.projectStatus"
                    placeholder="请输入项目状态"
                    style="width: 350px"
                    :disabled="!enable"
                >
                </el-input>
              </el-form-item>
              <el-form-item
                  label="业务领域"
                  prop="lob.lobId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.lob.lobId"
                    placeholder="请选择业务领域"
                    style="width: 350px"
                    :disabled="!enable"
                    filterable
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
            </el-row>
          </el-card>

          <CustomTitle title="详细信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >
            <el-row>
              <el-form-item
                  label="销售"
                  prop="sale.realName"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.sale.userId"
                    placeholder="请选择销售"
                    style="width: 350px"
                    :disabled="!enable"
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

              <el-form-item
                  label="项目经理"
                  prop="projectManager.realName"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.projectManager.userId"
                    placeholder="请选择项目经理"
                    style="width: 350px"
                    :disabled="!enable"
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
              <el-form-item
                  label="客户"
                  prop="customer.customerId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择客户"
                    style="width: 350px"
                    v-model="form.customer.customerId"
                    :disabled="!enable"
                    filterable
                >
                  <el-option
                      v-for="item in customerOptions"
                      :key="item.customerId"
                      :label="item.customerName"
                      :value="item.customerId"
                  >
                  </el-option>
                </el-select>
                <el-button
                    type="primary"
                    :icon="Plus"
                    style="margin-left: 10px"
                    @click="showAddCustomerDialog"
                    :disabled="!enable"
                />
                <AddCustomerDialog
                    v-model:visible="addCustomerDialogVisible"
                    @success="handleCustomerAdded"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <!--              <el-form-item
                                label="芯片平台"
                                prop="platform"
                                style="display: flex;justify-content: space-between ; width: 50%;"
                            >
                              <el-select
                                  placeholder="请选择芯片平台"
                                  style="width: 350px ;"
                                  v-model="form.division.platform"
                                  filterable
                                  :disabled="!enable"
                                  multiple
                              >
                                <el-option
                                    v-for="item in platformOptions"
                                    :key="item.hardwareId"
                                    :label="item.hardware"
                                    :value="item.hardwareId"
                                >
                                </el-option>
                              </el-select>
                            </el-form-item>

                            <el-form-item
                                label="OS方案"
                                prop="osProgram"
                                style="display: flex;justify-content: space-between ; width: 50%;"
                            >
                              <el-select
                                  placeholder="请选择OS方案"
                                  style="width: 350px ;"
                                  filterable
                                  :disabled="!enable"
                                  v-model="form.division.osProgram"
                              >
                                <el-option
                                    v-for="item in osProgramOptions"
                                    :key="item.programId"
                                    :label="item.programName"
                                    :value="item.programId"
                                >
                                </el-option>
                              </el-select>
                            </el-form-item>-->
              <el-row style="width: 100%">
                <el-form-item
                    label="项目开始时间"
                    prop="startTime"
                    style="display: flex;justify-content: space-between ; width: 50%;"
                >
                  <el-date-picker
                      v-model="form.startTime"
                      placeholder="选择时间"
                      :picker-options="{
          selectableRange: '08:30:00-18:30:00',}"
                      style="width: 350px"
                      :disabled="!enable"
                  ></el-date-picker>
                </el-form-item>
                <el-form-item
                    label="项目结束时间"
                    prop="endTime"
                    style="display: flex;justify-content: space-between ; width: 50%;"
                >
                  <el-date-picker
                      v-model="form.endTime"
                      placeholder="选择时间"
                      :picker-options="{
          selectableRange: '08:30:00-18:30:00',}"
                      style="width: 350px;"
                      :disabled="!enable"
                  ></el-date-picker>
                </el-form-item>
              </el-row>
            </el-row>

          </el-card>
          <CustomTitle title="预算信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >

            <el-row>
              <el-form-item
                  label="人月单价"
                  prop="personMonthUnit"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.personMonthUnit"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="项目金额税后"
                  prop="amount"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.amount"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </el-row>


            <el-row>
              <el-form-item
                  label="人力成本预估"
                  prop="manpowerCost"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.manpowerCost"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="采购成本预估"
                  prop="procureCost"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.procureCost"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </el-row>


            <el-row>
              <el-form-item
                  label="实施成本预估"
                  prop="impleCost"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.impleCost"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="分包成本预估"
                  prop="subcontractCost"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="number"
                    v-model="form.subcontractCost"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </el-row>
          </el-card>


          <!--             <el-form-item
          label="项目评估"
          prop="evaluateId"
        >
          <el-input
            size="large"
            v-model="form.evaluateId"
            style="width: 350px"
            :disabled="!enable"
          ></el-input>
        </el-form-item> -->

        </div>
      </el-form>
    </el-card>
  </el-col>
</template>

<script setup lang="ts">
import {computed, onMounted, reactive, ref, watch} from "vue";
import {ElMessage, ElMessageBox, type FormInstance, type FormRules} from "element-plus";
import {getAllLob, getAllProjectType, saveSummary, updateProject} from "@/api/ProjectApi";
import {getSampleUser} from "@/api/UserApi";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import {getSampleCustomer, saveCustomer} from "@/api/CustomerApi";
import {getSampleHardWare} from "@/api/HardwareApi";
import {getSampleOSProgram} from "@/api/OSProgramApi";
import CommonUtil from "@/utils/CommonUtil";
import CustomTitle from "@/views/components/CustomTitle.vue";
import ExTmProjectEntity from "@/model/entity/ExTmProjectEntity";
import {getSampleExTmProject, updateExTmProject} from "@/api/ExTmProjectApi";
import {Avatar, Help, OfficeBuilding, Phone, Plus, User} from "@element-plus/icons-vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import {json} from "node:stream/consumers";
const props = defineProps<{
  form: ExTmProjectEntity;
}>();
const formRef = ref<FormInstance | null>(null);

const formRef_customer = ref<FormInstance | null>(null);
const emit = defineEmits(['getData'])

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const dialogVisible_warning = ref<boolean>(false);

const loading = ref(false);

const dialogVisible_tmp = ref<boolean>(false);

const validateQuantity_schedule = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('进度必须是数字'));
  } else if (numberValue > 100) {
    return callback(new Error('进度必须小于100'));
  } else {
    return callback();
  }
};
const validateQuantity_work = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('工作量必须是数字'));
  } else {
    return callback();
  }
};

const formRules = ref<FormRules<string>>({
  /*  'lob.lobId': [{required: true, message: "请输入业务成本线", trigger: "blur"}],
    'tmpSerial': [{required: true, message: "请输入项目编号", trigger: "blur"}],
    'tmpName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
    'projectType.projectType': [{required: true, message: "请输入项目类型", trigger: "blur"}],
    'projectManager.realName': [{required: true, message: "请选择项目经理", trigger: "blur"}],
    'customerName': [{required: true, message: "请选择客户", trigger: "blur"}],
    'personMonthUnit': [{validator: validateQuantity_work, trigger: 'blur'}],
    'amount': [{validator: validateQuantity_work, trigger: 'blur'}],
    'manpowerCost': [{validator: validateQuantity_work, trigger: 'blur'}],
    'procureCost': [{validator: validateQuantity_work, trigger: 'blur'}],
    'impleCost': [{validator: validateQuantity_work, trigger: 'blur'}],
    'subcontractCost': [{validator: validateQuantity_work, trigger: 'blur'}],
    'manpower': [{validator: validateQuantity_work, trigger: 'blur'}],
    'personMonth': [{validator: validateQuantity_work, trigger: 'blur'}],*/
});

const tmProjectForm = ref<
    {
      tmpSerial: string;
      tmpName: string
    }
>({tmpSerial: "", tmpName: ""})

const customerRules = {
  customerName: [{required: true, message: "请输入客户名称", trigger: "blur"}],
}

const projectTypeOptions = ref<
    {
      projectTypeId: number;
      projectType: string;
    }[]
>([]);

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const lobOptions = ref<
    {
      lobId: string;
      lobSerial: string;
      lobName: string;
      deptId: string;
      lobDirection: string;
    }[]
>([]);

const transportManagementOptions = ref<
    {
      tmpId: string;
      tmpSerial: string;
      tmpName: string;
    }[]
>([]);

const customerOptions = ref<
    {
      customerId: string;
      customerName: string;
      brief: string;
    }[]
>([]);

const exposureOptions = ref<
    { id: number; value: string }[]
>([
  {id: 0, value: "正常"},
  {id: 1, value: "低风险"},
  {id: 2, value: "中风险"},
  {id: 3, value: "高风险"},
]);

const platformOptions = ref<
    {
      hardwareId: string;
      hardware: string;
      chip: string;
    }[]
>([]);

const osProgramOptions = ref<
    {
      programId: string;
      programName: string;
      brief: string;
    }[]
>([])

const summary = ref<string>('')

const handleClose = (done: () => void) => {
  ElMessageBox.confirm("Are you sure to close this dialog?")
      .then(() => {
        done();
      })
      .catch(() => {
        // catch error
      });
};
const dialogVisible_customer = ref<boolean>(false);

/*const lobName = computed(() => {
  const lob = lobOptions.value.find(lob => lob.lobId === props.form.lobId);
  return lob ? lob.lobName : '';
});*/

const addCustomerDialogVisible = ref<boolean>(false);
const AddCustomerFormRef = ref<InstanceType<typeof FormInstance>>();

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true;
}

function closeAddCustomerDialog() {
  addCustomerDialogVisible.value = false;
}

const handleCustomerAdded = (newCustomer: {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}) => {
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
      const newCustomerInList = customerOptions.value.find(
          customer => customer.customerName === newCustomer.customerName
      );
      // if (newCustomerInList) {
      //   form.customer.customerId = newCustomerInList.customerId;
      // }
    }
  });
}
const creatorRealName = computed(() => {
  try {
    // 尝试解析 JSON 字符串为对象
    const parsedUser = JSON.parse(props.form.createdUser);
    return parsedUser.realName || ''; // 如果 realName 不存在则返回空字符串
  } catch (error) {
    return ''; // 或者返回其他默认值
  }
});

// 添加iconStyle计算属性
const iconStyle = computed(() => {
  return {
    marginRight: '28px',
  }
});
// 添加缺失的lobDataList
const lobDataList = ref<any[]>([]);

function close() {
  dialogVisible_customer.value = false;
  dialogVisible_tmp.value = false;
}

function editEnable() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  isEdit.value = !isEdit.value;
  enable.value = !enable.value;
}

function exitEdit() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = !isEdit.value;
    enable.value = !enable.value;
    emit('getData')
  })
}

/*function showDialog() {
  summary.value = props.form.division?.summary?.summary || '';
  dialogVisible_summary.value = true;
}*/

async function submit() {
  const valid = await formRef.value?.validate();
  if (valid) {
    const projectWithIdDto = transformProjectInfoEntityToDto(props.form);
    updateExTmProject(projectWithIdDto).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: "修改项目成功",
        });
        isEdit.value = !isEdit.value;
        enable.value = !enable.value;
      }
      emit('getData')
    });
  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;
  }
}

function initData() {
  loading.value = true;
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  });
  getAllProjectType().then((res) => {
    if (res.code === 200) {
      projectTypeOptions.value = res.list;
    }
  });
  getSampleExTmProject({}).then((res) => {
    if (res.code === 200) {
      transportManagementOptions.value = res.list;
    }
  });

  let userFilter=[
    {
      type: 'or',
      value: [{
        field: 'status',
        type: 'in',
        value: [1,2]
      }, {
        field: "userId",
        type: 'equal',
        value: props.form.sale.userId
      },{
        field: "userId",
        type: 'equal',
        value: props.form.projectManager.userId
      }],
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
    }
  })
  /*  getSampleHardWare({}).then((res) => {
      if (res.code === 200) {
        platformOptions.value = res.list;
      }
    })
    getSampleOSProgram({}).then((res) => {
      if (res.code === 200) {
        osProgramOptions.value = res.list;
      }
    })*/
  loading.value = false
}



function transformProjectInfoEntityToDto(exTmProjectEntity: ExTmProjectEntity): any {
  if (!exTmProjectEntity) {
    throw new Error('exTmProjectEntity 不能为空');
  }

  // 创建 startTime 和 endTime 的副本以避免修改原始数据
  let startTime = null;
  if (exTmProjectEntity.startTime) {
    startTime = new Date(exTmProjectEntity.startTime);
    // 使用 setUTCHours 确保正确处理时区
    startTime.setUTCHours(startTime.getUTCHours() + 8); // 增加8小时

  }

  let endTime = null;
  if (exTmProjectEntity.endTime) {
    endTime = new Date(exTmProjectEntity.endTime);
    // 增加10小时并使用 UTC 方法确保正确处理时区
    endTime.setUTCHours(endTime.getUTCHours() + 10); // 增加10小时
    console.log('sssss'+endTime)
  }

  // 创建符合后端期望的对象
  return {
    tmpId: exTmProjectEntity.tmpId,  // 确保 tmpId 是数字类型
    lobId: exTmProjectEntity.lob?.lobId ?? null,
    projectManager: exTmProjectEntity.projectManager?.userId ?? null,
    sale: exTmProjectEntity.sale?.userId ?? null,
    customer: exTmProjectEntity.customer?.customerId ?? null,
    tmpSerial: exTmProjectEntity.tmpSerial,
    tmpName: exTmProjectEntity.tmpName,
    projectType: exTmProjectEntity.projectType?.projectType ?? null,
    amount: exTmProjectEntity.amount,
    manpower: exTmProjectEntity.manpower,
    personMonth: exTmProjectEntity.personMonth,
    personMonthUnit: exTmProjectEntity.personMonthUnit,
    manpowerCost: exTmProjectEntity.manpowerCost,
    procureCost: exTmProjectEntity.procureCost,
    impleCost: exTmProjectEntity.impleCost,
    subcontractCost: exTmProjectEntity.subcontractCost,
    startTime,
    endTime,
    projectStatus: exTmProjectEntity.projectStatus,
  };
}
watch(() => props.form, () => {
  initData();
}, {
  immediate: true
})

</script>

<style scoped lang="scss">
:deep(.el-input-group__append) {
  width: 13px;
}
</style>