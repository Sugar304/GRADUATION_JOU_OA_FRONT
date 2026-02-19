<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-row style="width: 100%; position: relative" justify="center" align="middle">
        <span style="font-size: 18px; font-weight: bold">商机详情: {{form.opportName}}</span>
        <el-row style="position: absolute; right: 80px; align-items: center">
          <div v-if="!isEdit">
            <el-button type="primary" plain @click="editEnable()"
            >点击编辑
            </el-button
            >
          </div>
          <div v-else>
            <el-button type="warning" plain @click="exitEdit()"
            >退出编辑
            </el-button
            >
            <el-button type="success" plain @click="submit()"
            >提交修改
            </el-button
            >
          </div>
          <el-dropdown @command="(command: number) => handleCommand(command)"
                       style="margin-left: 20px">
            <template v-slot:default>
              <el-icon size="20px">
                <Setting/>
              </el-icon>
            </template>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :command="1">保存快照
                </el-dropdown-item>
                <el-dropdown-item :command="2">历史记录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </el-row>
      </el-row>
    </el-row>
<!--    <el-divider/>-->
    <div class="content">
      <el-form label-width="150px" label-position="right" ref="formRef" :model="form" :rules="formRules"
      style="width: 100%;">
        <CustomTitle color="#000000" title="基础信息"/>
        <el-row justify="center">
          <el-card style="width: 100%; display: flex;flex-direction: column;">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="商机/项目名称" style="margin-bottom: 30px" prop="opportName">
                  <el-input style="width: 250px" clearable placeholder="请填写商机/项目名称"
                            v-model="form.opportName" :disabled="!isEdit"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="业务线" style="margin-bottom: 30px" prop="lobId">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择业务线"
                             v-model="form.lobId" :disabled="!isEdit">
                    <el-option
                        v-for="item in lobOptions"
                        :key="item.lobId"
                        :label="item.lobName"
                        :value="item.lobId"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="产品类别" style="margin-bottom: 30px" prop="category">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择产品类别"
                             v-model="form.category" :disabled="!isEdit">
                    <el-option
                        v-for="item in categoryOptionList"
                        :key="item.categoryId"
                        :label="item.categoryName"
                        :value="item.categoryId"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="产品/解决方案" style="margin-bottom: 30px" prop="program">
                  <el-input style="width: 250px" clearable placeholder="请填写产品/解决方案"
                            v-model="form.program" :disabled="!isEdit"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="销售负责人" style="margin-bottom: 30px" prop="manager">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择销售负责人"
                             v-model="form.manager" :disabled="!isEdit">
                    <el-option
                        v-for="item in userOptions"
                        :key="item.userId"
                        :label="`${item.realName}(${item.username})`"
                        :value="item.userId"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="业主方" style="margin-bottom: 30px" prop="supervisor">
                  <el-input style="width: 250px" clearable placeholder="请填写业主方名称"
                            v-model="form.supervisor" :disabled="!isEdit">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="客户名称" style="margin-bottom: 30px" prop="customer">
                  <div style="display: flex; align-items: center; width: 250px">
                    <el-select style="width: 195px" clearable filterable placeholder="请选择客户"
                               v-model="form.customer" @change="changeCustomer" :disabled="!isEdit">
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
                        :disabled="!isEdit"
                    />
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户方联系人" style="margin-bottom: 30px">
                  <el-input style="width: 250px" clearable placeholder="客户方联系人" disabled
                            v-model="contacts"></el-input>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="客户方联系人职位" style="margin-bottom: 30px">
                  <el-input style="width: 250px" clearable placeholder="客户方联系人职位" disabled v-model="position">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户方联系方式" style="margin-bottom: 30px">
                  <el-input style="width: 250px" clearable placeholder="客户方联系方式" disabled
                            v-model="contactInformation">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="合同金额(元)" style="margin-bottom: 30px" prop="preSigningAmount">
                  <el-input style="width: 250px" clearable placeholder="请填写合同金额"
                            v-model="form.preSigningAmount" type="number" :disabled="!isEdit">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预计签约时间" style="margin-bottom: 30px" prop="preSigningDate">
                  <el-date-picker
                      v-model="form.preSigningDate"
                      type="date"
                      placeholder="请填写预计签约时间"
                      clearable
                      style="width: 250px"
                      :disabled="!isEdit"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="赢率" style="margin-bottom: 30px" prop="rate">
                  <el-input style="width: 250px" clearable placeholder="请填写赢率"
                            v-model="form.rate" type="number" :disabled="!isEdit">
                    <template #suffix>
                      <span>%</span>
                    </template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="状态" style="margin-bottom: 30px" prop="status">
                  <el-select 
                    v-model="form.status" 
                    style="width: 250px"
                    :disabled="!isEdit || form.status === 2 || form.status === 5"
                    :placeholder="statusText"
                  >
                    <el-option :value="2" label="审批中" v-if="form.status === 2">
                      <el-tag style="width: 60px;background-color: #fffc86; color: black">审批中</el-tag>
                    </el-option>
                    <el-option :value="5" label="驳回" v-if="form.status === 5">
                      <el-tag type="danger">驳回</el-tag>
                    </el-option>
                    <el-option :value="1" label="正常">
                      <el-tag style="width: 60px;background-color: #7db2ff; color: white">正常</el-tag>
                    </el-option>
                    <el-option :value="-1" label="废弃">
                      <el-tag style="width: 60px;background-color: #ff6e6e; color: white">废弃</el-tag>
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row style="width: 100%">
              <el-col :span="24">
                <el-form-item label="备注" style="margin-bottom: 30px" prop="brief">
                  <el-input style="width: 100%" clearable placeholder="请填写备注"
                            type="textarea" v-model="form.brief" :disabled="!isEdit"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </el-row>

        <!--        <CustomTitle color="#000000" title="预测信息"/>-->
        <el-row justify="center">
          <el-card style="width: 100%; margin-top: 10px; margin-bottom: 10px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="外采合同成本(元,除税)"
                              style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 195px"
                        v-model="form.outsourcingCost"
                        disabled
                        placeholder="自动计算"
                        :value="formatDecimal(form.outsourcingCost)">
                    </el-input>
                    <el-button
                        type="primary"
                        :icon="Plus"
                        style="margin-left: 10px"
                        @click="showOutsourcingDialog"
                        :disabled="!isEdit"
                    />
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12" >
                <el-form-item label="人力投入成本(元)"
                              style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 195px"
                        v-model="form.laborCost"
                        disabled
                        placeholder="自动计算"
                        :value="formatDecimal(form.laborCost)">
                    </el-input>
                    <el-button
                        type="primary"
                        :icon="Plus"
                        style="margin-left: 10px"
                        @click="showLaborCostDialog"
                        :disabled="!isEdit"
                    />
                  </div>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row style="width: 100%">
              <el-col :span="12">
                  <el-form-item label="销售合同收入(元,除税)"
                              style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 195px"
                        v-model="form.salesRevenue"
                        disabled
                        placeholder="自动计算"
                        :value="formatDecimal(form.salesRevenue)">
                    </el-input>
                    <el-button
                        type="primary"
                        :icon="Plus"
                        style="margin-left: 10px"
                        @click="showContractTaxDialog"
                        :disabled="!isEdit"
                    />
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12" >
                <el-form-item label="其它成本(元)"
                              style="margin-bottom: 30px"
                              prop="otherCost">
                  <el-input
                      style="width: 250px"
                      v-model="form.otherCost"
                      clearable
                      placeholder="请输入其它成本"
                      @input="calculateProfit"
                      type="number"
                      :disabled="!isEdit">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="合同收入(元)"
                              style="margin-bottom: 30px"
                              prop="income">
                  <el-input style="width: 250px" clearable placeholder="请填写合同收入" v-model="form.income"
                            type="number" :disabled="!isEdit">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12" >
                <el-form-item label="合同利润(元)"
                              style="margin-bottom: 30px"
                              prop="profit">
                  <el-input style="width: 250px" clearable placeholder="请填写合同利润"
                            v-model="form.profit" type="number" :disabled="!isEdit"
                            :formatter="(value: number) => formatDecimal(value)"
                            :parser="(value: string) => value.replace(/[^\d.]/g, '')"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="合同附加值(元)"
                              style="margin-bottom: 30px"
                              prop="addedValue">
                  <el-input style="width: 250px" clearable placeholder="请填写合同附加值"
                            v-model="form.addedValue" type="number" :disabled="!isEdit"
                            :formatter="(value: number) => formatDecimal(value)"
                            :parser="(value: string) => value.replace(/[^\d.]/g, '')"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="年内可消化收入(元)"
                              style="margin-bottom: 30px"
                              prop="availableIncomeAnnual">
                  <el-input style="width: 250px" clearable placeholder="请填写年内可消化收入"
                            v-model="form.availableIncomeAnnual" type="number" :disabled="!isEdit"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="年内可消化收入对应利润(元)"
                              style="margin-bottom: 50px"
                              label-width="200px"
                              prop="availableProfitAnnual">
                  <el-input style="width: 200px" clearable
                            placeholder="请填写年内可消化收入对应利润" v-model="form.availableProfitAnnual"
                            type="number" :disabled="!isEdit"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="预计交付时间(起止时间)"
                              style="margin-bottom: 30px;display: flex;"
                              label-width="180px"
                              prop="timeScale">
                  <el-date-picker
                      v-model="form.timeScale"
                      type="daterange"
                      range-separator="至"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      style="width: 60px; flex-shrink: 0;"
                      :disabled="!isEdit"
                  ></el-date-picker>
                </el-form-item>
              </el-col>

            </el-row>

          </el-card>
        </el-row>
      </el-form>
    </div>
  </el-col>
  <AddCustomerDialog
      v-model:visible="addCustomerDialogVisible"
      @success="handleCustomerAdded"
  />
  <el-dialog
      v-model="outsourcingDialogVisible"
      title="外采合同明细"
      width="600px"
      align-center
  >
    <div class="outsourcing-list">
      <div v-for="(item, index) in outsourcingList" :key="index">
        <el-card class="outsourcing-item" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>外采合同 #{{ index + 1 }}</span>
              <el-button
                  type="danger"
                  :icon="Delete"
                  circle
                  @click="removeOutsourcingItem(index)"
                  :disabled="!isEdit"
              />
            </div>
          </template>
          <el-form
              :model="item"
              :rules="outsourcingRules"
              label-width="120px"
              ref="outsourcingFormRef">
            <el-form-item label="供应商" prop="supplier">
              <el-input v-model="item.supplier" clearable :disabled="!isEdit"></el-input>
            </el-form-item>
            <el-form-item label="合同金额(含税)" prop="amount">
              <el-input v-model="item.amount" type="number" clearable :disabled="!isEdit"></el-input>
            </el-form-item>
            <el-form-item label="税率" prop="taxRate">
              <el-input v-model="item.taxRate" type="number" clearable :disabled="!isEdit">
                <template #suffix>%</template>
              </el-input>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="addOutsourcingItem" :disabled="!isEdit">
          <el-icon><Plus /></el-icon>
          添加外采合同
        </el-button>
        <div class="dialog-actions">
          <el-button @click="outsourcingDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmOutsourcing" :disabled="!isEdit">确定</el-button>
        </div>
      </div>
    </template>
  </el-dialog>
  <el-dialog
      v-model="laborCostDialogVisible"
      title="人力成本明细"
      width="500px"
      align-center
  >
    <el-form
        :model="laborCostForm"
        :rules="laborCostRules"
        label-width="160px"
        class="labor-cost-form"
        ref="laborFormRef">
      <el-form-item label="预估工作量(人月)" prop="workAmount">
        <el-input v-model="laborCostForm.workAmount" type="number" clearable style="width: 200px" :disabled="!isEdit"></el-input>
      </el-form-item>
      <el-form-item label="预估人力单价(元)" prop="unitPrice">
        <el-input v-model="laborCostForm.unitPrice" type="number" clearable style="width: 200px" :disabled="!isEdit"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="laborCostDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmLaborCost" :disabled="!isEdit">确定</el-button>
    </template>
  </el-dialog>
  <el-dialog
      v-model="contractTaxDialogVisible"
      title="销售合同明细"
      width="500px"
      align-center
  >
    <el-form
        :model="contractTaxForm"
        :rules="contractTaxRules"
        label-width="160px"
        ref="contractTaxFormRef">
      <el-form-item label="合同金额(含税)" prop="amount">
        <el-input v-model="contractTaxForm.amount" type="number" clearable style="width: 200px" :disabled="!isEdit"></el-input>
      </el-form-item>
      <el-form-item label="税率" prop="taxRate">
        <el-input v-model="contractTaxForm.taxRate" type="number" clearable style="width: 200px" :disabled="!isEdit">
          <template #suffix>%</template>
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="contractTaxDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmContractTax" :disabled="!isEdit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch, computed} from "vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import {getSampleCustomer, infoCustomer, listCustomer} from "@/api/CustomerApi";
import {infoBusiness, updateBusinessOpport} from "@/api/BusinessOpportApi";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleCategory} from "@/api/BusinessCategory";
import {getDeptByType} from "@/api/DeptApi";
import {saveSnapshot} from "@/api/SnapshotApi";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import { Plus, Delete } from '@element-plus/icons-vue'

interface businessItem {
  opportId: string;
  lobId: string;
  opportName: string;
  category: any;
  manager: string;
  supervisor: string;
  customer: string;
  program: string;
  rate: number;
  status: number;
  preSigningAmount: number;
  preSigningDate: any;
  preDeliverStartDate: any;
  preDeliverEndDate: any;
  income: number;
  profit: number;
  addedValue: number;
  availableIncomeAnnual: number;
  availableProfitAnnual: number;
  brief: string;
  timeScale: any[]
  outsourcingCost: number;
  laborCost: number;
  salesRevenue: number;
  otherCost: number;
  outsourceDetails: string;
  laborDetails: string;
  salesDetails: string;
}

const props = defineProps<{
  opportId: any;
}>()

const emit = defineEmits(['close', 'getData', 'listHistory'])

const formRef = ref<InstanceType<typeof ElForm>>();
const $router = useRouter();
const isEdit = ref<boolean>(false);

const businessTypeList = [{"code": 0, "message": "普通商机"}, {"code": 1, "message": "合同"}, {
  "code": 2,
  "message": "投标"
}]

const categoryOptionList = ref<any[]>([])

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
      lobName: string;
    }[]
>([]);

const customerOptions = ref<any[]>([])

const contacts = ref("")
const position = ref("")
const contactInformation = ref("")
const businessId = ref("")

const form = reactive<businessItem>({
  opportId: props.opportId,
  lobId: '',
  opportName: '',
  category: '',
  manager: '',
  supervisor: '',
  customer: '',
  program: '',
  rate: 0,
  status: 1,
  preSigningAmount: 0,
  preSigningDate: null,
  preDeliverStartDate: null,
  preDeliverEndDate: null,
  income: 0,
  profit: 0,
  addedValue: 0,
  availableIncomeAnnual: 0,
  availableProfitAnnual: 0,
  brief: '',
  timeScale: [],
  outsourcingCost: 0,
  laborCost: 0,
  salesRevenue: 0,
  otherCost: 0,
  outsourceDetails: '',
  laborDetails: '',
  salesDetails: ''
})

const formRules = ref<any>({
  'opportName': [{required: true, message: "请输入商机/项目名称名称", trigger: "blur"}],
  'lobId': [{required: true, message: "请选择业务线", trigger: "blur"}],
  'category': [{required: true, message: "请选择产品类别", trigger: "blur"}],
  'manager': [{required: true, message: "请选择销售负责人", trigger: "blur"}],
  'customer': [{required: true, message: "请选择客户", trigger: "blur"}],
  'rate': [
    {required: true, message: "请输入赢率", trigger: "blur"},
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value < 0 || value > 100) {
          callback(new Error('请填写合理的赢率（0-100之间）'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  'preSigningDate': [{required: true, message: "请选择预计签约时间", trigger: "blur"}],
  'income': [{required: true, message: "请输入合同收入", trigger: "blur"}],
  'profit': [{required: true, message: "请输入合同利润", trigger: "blur"}],
  'addedValue': [{required: true, message: "请输入合同附加值", trigger: "blur"}],
  'availableIncomeAnnual': [{required: true, message: "请输入年内可消化收入", trigger: "blur"}],
  'availableProfitAnnual': [{required: true, message: "请输入年内可消化收入对应利润", trigger: "blur"}],
  'preSigningAmount': [{required: true, message: "请输入合同金额", trigger: "blur"}],
  'timeScale': [{required: true, message: "请输入预计交付时间(起止时间)", trigger: "blur"}],
})

const addCustomerDialogVisible = ref<boolean>(false)

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true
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
      customerOptions.value = res.list
      const newCustomerInList = customerOptions.value.find(
          customer => customer.customerName === newCustomer.customerName
      )
      if (newCustomerInList) {
        form.customer = newCustomerInList.customerId
        // 更新联系人信息
        changeCustomer(newCustomerInList.customerId)
      }
    }
  })
}

function changeCustomer(value: any) {
  infoCustomer(value).then((res: any) => {
    if (res.code == 200) {
      contacts.value = res.customer.contacts;
      position.value = res.customer.position;
      contactInformation.value = res.customer.contactInformation;
    }
  })
}

function editEnable() {
  isEdit.value = !isEdit.value;
}

function exitEdit() {
  getData();
  isEdit.value = !isEdit.value;
}

function handleCommand(command: number) {
  switch (command) {
    case 1:
      ElMessageBox.confirm('是否保存当前时间段商机数据?', '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        infoBusiness(businessId.value).then((res: any) => {
          if (res.code == 200) {
            let temp_data = {quoteId: businessId.value, snapshotType: 1, shotContent: JSON.stringify(res.opport)};
            saveSnapshot(temp_data).then((res: any) => {
              if (res.code == 200) {
                ElMessage.success("添加成功！")
              }
            })
          }
        })
      })
      break;
    case 2:
      emit('listHistory');
      break;
  }
}


function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      // 检查赢率是否在合理范围内
      console.log("form.rate:" + form.rate);
      console.log("合理范围:" + (form.rate < 0 || form.rate > 100));
      if (form.rate !== null && (form.rate < 0 || form.rate > 100)) {
        ElMessage.warning("请填写合理的赢率（0-100之间）！");
        return;
      }

      let temp_data = form.timeScale
      form.preDeliverStartDate = temp_data[0];
      form.preDeliverEndDate = temp_data[1];
      form.preSigningDate = CommonUtil.transferUTCDate(form.preSigningDate);
      form.preDeliverStartDate = CommonUtil.transferUTCDate(form.preDeliverStartDate);
      form.preDeliverEndDate = CommonUtil.transferUTCDate(form.preDeliverEndDate);
      updateBusinessOpport(form).then((res: any) => {
        if (res.code == 200) {
          ElMessage.success("修改成功！")
          isEdit.value = false;
        }
      })
    }
  })
}

function getData() {
  getDeptByType(3).then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list.map((val: any) => ({
        lobId: val.deptId,
        lobName: val.deptName
      }));
    }
  })

  getSampleCategory({}).then((res: any) => {
    if (res.code === 200) {
      categoryOptionList.value = res.list;
    }
  })

  getSampleUser([]).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });

  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list
    }
  })

  infoBusiness(businessId.value).then((res: any) => {
    if (res.code == 200) {
      console.log('返回的数据:', res.opport);
      form.lobId = res.opport.lob.lobId;
      form.opportName = res.opport.opportName;
      form.category = String(res.opport.category.categoryId);
      form.manager = res.opport.manager.userId;
      form.supervisor = res.opport.supervisor;
      form.customer = res.opport.customer.customerId;
      form.program = res.opport.program;
      form.rate = res.opport.rate;
      form.preSigningAmount = res.opport.preSigningAmount;
      form.preSigningDate = CommonUtil.formatDateString(res.opport.preSigningDate);
      form.preDeliverStartDate = res.opport.preDeliverStartDate;
      form.preDeliverEndDate = res.opport.preDeliverEndDate;
      form.income = res.opport.income;
      form.profit = res.opport.profit;
      form.addedValue = res.opport.addedValue;
      form.availableIncomeAnnual = res.opport.availableIncomeAnnual;
      form.availableProfitAnnual = res.opport.availableProfitAnnual;
      form.brief = res.opport.brief;
      form.timeScale = [res.opport.preDeliverStartDate, res.opport.preDeliverEndDate];
      contacts.value = res.opport.customer.contacts;
      position.value = res.opport.customer.position;
      contactInformation.value = res.opport.customer.contactInformation;

      // 确保数值正确转换
      form.outsourcingCost = res.opport.outsourcingCost ? parseFloat(res.opport.outsourcingCost) : 0;
      form.laborCost = res.opport.laborCost ? parseFloat(res.opport.laborCost) : 0;
      form.salesRevenue = res.opport.contractIncomeExclTax ? parseFloat(res.opport.contractIncomeExclTax) : 0;
      form.otherCost = res.opport.otherCost ? parseFloat(res.opport.otherCost) : 0;

      // 保存明细数据到 form
      form.outsourceDetails = res.opport.outsourceDetails;
      form.laborDetails = res.opport.laborDetails;
      form.salesDetails = res.opport.salesDetails;

      // 如果有明细数据，解析并加载
      if (res.opport.outsourceDetails) {
        try {
          const details = JSON.parse(res.opport.outsourceDetails);
          // 确保数值类型正确
          outsourcingList.value = details.map((item: any) => ({
            supplier: item.supplier,
            amount: parseFloat(item.amount),
            taxRate: parseFloat(item.taxRate)
          }));
          console.log('外采合同明细:', outsourcingList.value);
        } catch (e) {
          console.error('解析外采合同明细失败:', e);
        }
      }

      if (res.opport.laborDetails) {
        try {
          const details = JSON.parse(res.opport.laborDetails);
          if (details.length > 0) {
            laborCostForm.value = {
              workAmount: parseFloat(details[0].workAmount),
              unitPrice: parseFloat(details[0].unitPrice)
            };
          }
        } catch (e) {
          console.error('解析人力成本明细失败:', e);
        }
      }

      if (res.opport.salesDetails) {
        try {
          const details = JSON.parse(res.opport.salesDetails);
          if (details.length > 0) {
            contractTaxForm.value = {
              amount: parseFloat(details[0].amount),
              taxRate: parseFloat(details[0].taxRate)
            };
          }
        } catch (e) {
          console.error('解析销售合同明细失败:', e);
        }
      }

      // 计算附加值和利润
      calculateAddedValue();
      calculateProfit();
      form.status = res.opport.status;
    }
  })
}

onMounted(() => {
  businessId.value = props.opportId;
  getData()
});

// 外采合同列表
const outsourcingList = ref<any[]>([])
const outsourcingDialogVisible = ref(false)

// 人力成本表单
const laborCostForm = ref({
  workAmount: 0,
  unitPrice: 0
})
const laborCostDialogVisible = ref(false)

// 销售合同表单
const contractTaxForm = ref({
  amount: 0,
  taxRate: 0
})
const contractTaxDialogVisible = ref(false)

// 显示对话框方法
function showOutsourcingDialog() {
  if (form.outsourceDetails) {
    try {
      const details = JSON.parse(form.outsourceDetails);
      // 确保数值类型正确
      outsourcingList.value = details.map((item: any) => ({
        supplier: item.supplier,
        amount: parseFloat(item.amount),
        taxRate: parseFloat(item.taxRate)
      }));
      console.log('外采合同明细:', outsourcingList.value);
    } catch (e) {
      console.error('解析外采合同明细失败:', e)
    }
  }
  outsourcingDialogVisible.value = true
}

function showLaborCostDialog() {
  if (form.laborDetails) {
    try {
      const details = JSON.parse(form.laborDetails);
      if (details.length > 0) {
        const laborData = details[0];
        laborCostForm.value = {
          workAmount: parseFloat(laborData.workAmount),
          unitPrice: parseFloat(laborData.unitPrice)
        };
      }
      console.log('人力成本明细:', laborCostForm.value);
    } catch (e) {
      console.error('解析人力成本明细失败:', e)
    }
  }
  laborCostDialogVisible.value = true
}

function showContractTaxDialog() {
  if (form.salesDetails) {
    try {
      const details = JSON.parse(form.salesDetails);
      if (details.length > 0) {
        const salesData = details[0];
        contractTaxForm.value = {
          amount: parseFloat(salesData.amount),
          taxRate: parseFloat(salesData.taxRate)
        };
      }
      console.log('销售合同明细:', contractTaxForm.value);
    } catch (e) {
      console.error('解析销售合同明细失败:', e)
    }
  }
  contractTaxDialogVisible.value = true
}

// 外采合同相关方法
function addOutsourcingItem() {
  outsourcingList.value.push({
    supplier: '',
    amount: 0,
    taxRate: 13
  })
}

function removeOutsourcingItem(index: number) {
  outsourcingList.value.splice(index, 1)
}

const outsourcingRules = {
  amount: [
    { required: true, message: '请输入合同金额', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value <= 0) {
          callback(new Error('合同金额必须大于0'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  taxRate: [
    { required: true, message: '请输入税率', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value < 0 || value > 100) {
          callback(new Error('税率必须在0-100之间'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
}

const laborCostRules = {
  workAmount: [
    { required: true, message: '请输入工作量', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value <= 0) {
          callback(new Error('工作量必须大于0'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  unitPrice: [
    { required: true, message: '请输入单价', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value <= 0) {
          callback(new Error('单价必须大于0'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
}

const contractTaxRules = {
  amount: [
    { required: true, message: '请输入合同金额', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value <= 0) {
          callback(new Error('合同金额必须大于0'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  taxRate: [
    { required: true, message: '请输入税率', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value < 0 || value > 100) {
          callback(new Error('税率必须在0-100之间'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
}

// 计算方法
function calculateAddedValue() {
  // 确保所有值都是数字
  const salesRevenue = parseFloat(form.salesRevenue) || 0;
  const outsourcingCost = parseFloat(form.outsourcingCost) || 0;
  const laborCost = parseFloat(form.laborCost) || 0;
  const otherCost = parseFloat(form.otherCost) || 0;

  form.addedValue = salesRevenue - outsourcingCost - laborCost - otherCost;
}

function calculateProfit() {
  // 确保所有值都是数字
  const salesRevenue = parseFloat(form.salesRevenue) || 0;
  const outsourcingCost = parseFloat(form.outsourcingCost) || 0;
  const laborCost = parseFloat(form.laborCost) || 0;
  const otherCost = parseFloat(form.otherCost) || 0;

  form.profit = salesRevenue - outsourcingCost - laborCost - otherCost;
}

// 监听成本和收入变化
watch([
  () => form.outsourcingCost,
  () => form.laborCost,
  () => form.salesRevenue,
  () => form.otherCost
], () => {
  calculateAddedValue()
  calculateProfit()
})

async function confirmOutsourcing() {
  const validPromises = outsourcingList.value.map((item, index) => {
    const formRef = ref<InstanceType<typeof ElForm>>()
    return formRef.value?.validate()
  })

  try {
    await Promise.all(validPromises)

    form.outsourcingCost = outsourcingList.value.reduce((sum, item) => {
      return sum + (item.amount / (1 + item.taxRate / 100))
    }, 0)

    form.outsourceDetails = JSON.stringify(outsourcingList.value)

    calculateAddedValue()
    calculateProfit()

    outsourcingDialogVisible.value = false
  } catch (error) {
    ElMessage.error('请检查表单填写是否正确')
  }
}

async function confirmLaborCost() {
  const laborFormRef = ref<InstanceType<typeof ElForm>>()

  try {
    await laborFormRef.value?.validate()

    form.laborCost = laborCostForm.value.workAmount * laborCostForm.value.unitPrice

    form.laborDetails = JSON.stringify(laborCostForm.value)

    calculateProfit()

    laborCostDialogVisible.value = false
  } catch (error) {
    ElMessage.error('请检查表单填写是否正确')
  }
}

async function confirmContractTax() {
  const contractTaxFormRef = ref<InstanceType<typeof ElForm>>()

  try {
    await contractTaxFormRef.value?.validate()

    form.salesRevenue = contractTaxForm.value.amount / (1 + contractTaxForm.value.taxRate / 100)

    form.salesDetails = JSON.stringify(contractTaxForm.value)

    calculateAddedValue()
    calculateProfit()

    contractTaxDialogVisible.value = false
  } catch (error) {
    ElMessage.error('请检查表单填写是否正确')
  }
}

// 在 script setup 部分添加格式化方法
const formatDecimal = (value: number | null) => {
  if (value === null || value === undefined) return '0.00';
  return Number(value).toFixed(2);
};

// 在script setup部分添加计算属性
const statusText = computed(() => {
  switch (form.status) {
    case 1:
      return "正常";
    case 2:
      return "审批中";
    case 5:
      return "驳回";
    case -1:
      return "废弃";
    default:
      return "未知状态";
  }
});
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;

  .content {
    width: 100%;
    height: 0;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-y: scroll;

    .card-content {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px; /* 项目间距 */
      padding: 0;
    }

    .card-content-small {
      width: 50%;
      display: flex;
      align-items: flex-start; /* 左对齐 */
      gap: 20px; /* 项目间距 */
      padding: 0;
    }
  }
}

.outsourcing-list {
  max-height: 60vh;
  overflow-y: auto;
  padding: 10px;
}

.outsourcing-item {
  margin-bottom: 20px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;

  .dialog-actions {
    display: flex;
    gap: 10px;
  }
}

.labor-cost-form {
  display: flex;
  flex-direction: column;
  align-items: center;

  :deep(.el-form-item) {
    width: 100%;
    max-width: 400px;
    margin-right: 0;
  }
}
</style>