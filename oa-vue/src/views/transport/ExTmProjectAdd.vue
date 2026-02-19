<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/tmp' }">
          <div style="font-weight: bolder; color: black">运营项目管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/transport/ExTmProject/add' }">
          <div style="font-weight: bolder; color: #41b883">新建项目</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-col class="content">
      <el-form
          ref="formRef"
          :model="form"
          :rules="formRules"
          style="display: flex; flex-direction: column; width: 100%; align-items: center"
          v-loading="loading"
      >
        <el-card style="width: 90%">
          <el-col>
            <CustomTitle title="基本信息" color="black" style="color: black"></CustomTitle>

            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="项目名称"
                  label-width="100px"
                  prop="tmpName"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    placeholder="请输入项目名称"
                    v-model="form.tmpName"
                    @change="(value: string) => form.tmpName = value"
                    style="width: 250px"
                ></el-input>
              </el-form-item>
              <el-form-item
                  label="项目编号"
                  label-width="100px"
                  prop="tmpSerial"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    placeholder="请输入项目编号"
                    v-model="form.tmpSerial"
                    @change="(value: string) => form.tmpSerial = value"
                    style="width: 250px"
                ></el-input>
              </el-form-item>
              <el-form-item
                  label="项目类型"
                  label-width="100px"
                  prop="projectType"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-select
                    v-model="form.projectType"
                    placeholder="请选择项目类型"
                    style="width: 250px"
                    filterable
                    clearable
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
            </el-row>

            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%; ">
              <el-form-item
                  label="业务领域"
                  label-width="100px"
                  prop="lob.lobId"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-select
                    v-model="form.lobId"
                    placeholder="请选择业务领域"
                    style="width: 250px"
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

              <el-form-item
                  label="项目状态"
                  label-width="100px"
                  prop="projectStatus"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    v-model="form.projectStatus"
                    placeholder="请输入项目状态"
                    type="textarea"
                    style="width: 250px"
                >
                </el-input>
              </el-form-item>
              <el-form-item
                  label-width="100"
                  visable="false"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-text
                    style="width: 250px"
                    visable="false"
                >
                </el-text>
              </el-form-item>
            </el-row>

            <CustomTitle title="详细信息" color="black" style="color: black"></CustomTitle>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="销售"
                  label-width="100px"
                  prop="sale"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-select
                    v-model="form.sale"
                    placeholder="请选择销售"
                    style="width: 250px"
                    filterable
                    clearable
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
                  label-width="100px"
                  prop="projectManager"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-select
                    v-model="form.projectManager"
                    placeholder="请选择项目经理"
                    style="width: 250px"
                    filterable
                    clearable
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
                  label-width="100px"
                  prop="customer"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <div style="display: flex;justify-content: flex-start; width: 100%">
                  <el-select
                      v-model="form.customer"
                      placeholder="请选择客户"
                      style="width: 250px"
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
                  />
                </div>
              </el-form-item>
            </el-row>

            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="开始时间"
                  label-width="100px"
                  prop="startTime"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-date-picker
                    v-model="form.startTime"
                    placeholder="选择时间"
                    :picker-options="{
                  selectableRange: '08:30:00-18:30:00',}"
                    style="width: 250px "
                ></el-date-picker>
              </el-form-item>
              <el-form-item
                  label="结束时间"
                  label-width="100px"
                  prop="endTime"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-date-picker
                    v-model="form.endTime"
                    placeholder="选择时间"
                    :picker-options="{selectableRange: '08:30:00-18:30:00'}"
                    style="width: 250px"
                ></el-date-picker>
              </el-form-item>
              <el-form-item
                  label-width="100"
                  prop="projectStatus"
                  visable="false"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-text
                    style="width: 250px"
                    visable="false"
                >
                </el-text>
              </el-form-item>
            </el-row>


            <CustomTitle title="预算信息" color="black" style="color: black"></CustomTitle>

            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;" class="budgetInformation">
              <el-form-item
                  label="人月单价"
                  label-width="100px"
                  prop="personMonthUnit"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.personMonthUnit"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="项目金额税后"
                  label-width="100px"
                  prop="amount"
                  style="display: flex;justify-content: space-between ; width: 30%; font-size: 13px"
              >
                <el-input
                    type="number"
                    v-model="form.amount"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="人力成本(预估)"
                  label-width="100px"
                  prop="manpowerCost"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.manpowerCost"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
              <el-form-item
                  label="采购成本(预估)"
                  label-width="100px"
                  prop="procureCost"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.procureCost"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="实施成本(预估)"
                  label-width="100px"
                  prop="impleCost"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.impleCost"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="分包成本(预估)"
                  label-width="100px"
                  prop="subcontractCost"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.subcontractCost"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="人力成本"
                  label-width="100px"
                  prop="manpower"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.manpower"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="人月统计(预估)"
                  label-width="100px"
                  prop="personMonth"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-input
                    type="number"
                    v-model="form.personMonth"
                    style="width: 250px ; "
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label-width="100"
                  visable="false"
                  style="display: flex;justify-content: space-between ; width: 30%;"
              >
                <el-text
                    style="width: 250px"
                    visable="false"
                >
                </el-text>
              </el-form-item>

            </el-row>
            <!--          <el-form-item><el-text style="width: 250px"></el-text></el-form-item>-->


          </el-col>
        </el-card>

        <el-row class="button_row"
                style="display: flex; justify-content: space-around; margin-top: 50px;margin-bottom: 50px">
          <el-button
              @click=""
          >退出
          </el-button>
          <el-button
              type="success"
              plain
              @click="submit()"
          >提交
          </el-button>
        </el-row>
      </el-form>s
    </el-col>
  </el-col>
  <AddCustomerDialog
      v-model:visible="addCustomerDialogVisible"
      @success="handleCustomerAdded"
  />
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {
  getAllLob,
  getAllProjectType,
} from "@/api/ProjectApi";
import {getSampleUser} from "@/api/UserApi";
import {useRouter} from "vue-router";
import {ArrowRight, Plus} from "@element-plus/icons-vue";
import {ElMessage, ElMessageBox, type FormInstance} from "element-plus";
import {getSampleCustomer, saveCustomer} from "@/api/CustomerApi";
import {getSampleOSProgram} from "@/api/OSProgramApi";
import {getSampleHardWare} from "@/api/HardwareApi";
import AddExTmProjectEntity from "@/model/entity/AddExTmProjectEntity";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {getSampleExTmProject, saveExTmProject} from "@/api/ExTmProjectApi";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'

const form = reactive<AddExTmProjectEntity>({
  lobId: '',
  sale: '',
  customer: null,
  tmpSerial: '',
  tmpName: '',
  projectType: null ,
  osProgram: '',
  projectManager: '',
  startTime: new Date,
  endTime: new Date,
  projectStatus: '',
  personMonthUnit: 0,
  amount: 0,
  manpowerCost: 0,
  procureCost: 0,
  impleCost: 0,
  subcontractCost: 0,
  manpower: 0,
  personMonth: 0,
});

const formRef = ref<FormInstance | null>(null);

const customerRef = ref<FormInstance | null>(null);

const tmProjectRef = ref<FormInstance | null>(null);

const $router = useRouter();

const dialogVisible_status = ref<boolean>(false);

const dialogVisible_customer = ref<boolean>(false);

const dialogVisible_tmp = ref<boolean>(false);

const active = ref<number>(0);

const loading = ref(false);

const projectTypeOptions = ref<
    {
      projectTypeId: string;
      projectType: string;
      brief: string;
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
>([])

const platformOptions = ref<
    {
      hardwareId: string;
      hardware: string;
    }[]
>([])

const exposureOptions = ref<
    { id: number; value: string }[]
>([
  {id: 0, value: "正常"},
  {id: 1, value: "低风险"},
  {id: 2, value: "中风险"},
  {id: 3, value: "高风险"},
])

const osProgramOptions = ref<
    {
      programId: string;
      programName: string;
    }[]
>([])

const formRules = ref<any>({
  'tmpName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
  // 'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}]
  'tmpSerial': [{required: true, message: "请输入项目编号", trigger: "blur"}],
  'projectType': [{required: true, message: "请选择项目类型", trigger: "blur"}],
  // 'lob.lobId': [{required: true, message: "请输入业务领域", trigger: "blur"}],
  'sale': [{required: true, message: "请选择销售", trigger: "blur"}],
  'projectManager': [{required: true, message: "请选择项目经理", trigger: "blur"}],
  'customer': [{required: true, message: "请选择客户", trigger: "blur"}],
})

const addCustomerDialogVisible = ref<boolean>(false);

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true;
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
      if (newCustomerInList) {
        form.customer = newCustomerInList.customerId;
      }
    }
  });
}

function close() {
  dialogVisible_customer.value = false;
  dialogVisible_tmp.value = false;
}

function submit() {
  dialogVisible_status.value = false;
  formRef.value?.validate(valid => {
    if (valid) {
      saveExTmProject(form).then((res) => {
        if (res.code == 200) {
          ElMessage.success({
            message: "新建项目成功，将在2秒后跳转详情页面",
          });
          let tmpId = res.tmpId;
          setTimeout(() => {
            $router.push(`detail/${tmpId}`);
          }, 2000)
        }
      });
    } else {
      ElMessage.error({
        message: "信息填写有误，请完善"
      })
    }
  })
}

function getData() {
  loading.value = true;
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  })
  getSampleExTmProject({}).then((res) => {
    if (res.code === 200) {
      transportManagementOptions.value = res.list;
    }
  });
  getAllProjectType().then((res) => {
    if (res.code === 200) {
      projectTypeOptions.value = res.list;
    }
  })

  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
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
  getSampleHardWare({}).then((res) => {
    if (res.code === 200) {
      platformOptions.value = res.list;
    }
  })
  getSampleOSProgram({}).then((res) => {
    if (res.code === 200) {
      osProgramOptions.value = res.list;
    }
  })
  loading.value = false
}

onMounted(() => {
  getData();
});
</script>
<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  padding: 10px;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    //padding: 12px;
    align-items: center;
    display: flex;
    justify-content: center;
    flex-direction: column; /* 确保是垂直方向的列 */

    .el-card {

      width: 80%; /* 或者您希望的宽度 */
      margin-top: 20px;
      //display: flex;
      flex-flow: row;
      justify-content: center;
      margin-top: 12px;

      .el-card__body {
        width: 100%;

        .el-steps {
          display: flex;
          width: 100%;
        }
      }

    }

    .button_row {
      width: 100%;
    }

    .el-dialog {
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    .el-form {
      .el-form-item {
        --el-form-label-font-size: 13px;
      }
    }

  }
}

.infoList {
  display: flex;
  //flex-wrap: wrap;
  justify-content: space-around;
  width: 80%;
  padding: 0%;
  margin-top: 12px;

  .el-card {
    width: 100%;
    padding: 0%;
  }
}

:deep(.el-input-group__append) {
  width: 13px;
}
</style>