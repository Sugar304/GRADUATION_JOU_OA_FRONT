<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business' }">PPL</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business/contract/add' }">
          <div style="font-weight: bolder; color: #41b883">新建合同</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
      <div style="width: 300px; height: 50px">
        <el-button type="success" size="default" @click="submit">创建</el-button>
      </div>
    </el-row>
    <el-col class="content">
      <el-form label-width="200px" label-position="right" ref="formRef" :model="form" :rules="formRules"
               v-loading="loading">
        <CustomTitle color="#000000" title="商机信息"/>
        <el-row justify="center">
          <el-card style="width: 99%;margin-top: 10px;display: flex;flex-direction: column;align-items: center;">
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="商机/项目名称" style="margin-bottom: 30px" prop="opportName">
                  <el-input style="width: 250px" clearable placeholder="请填写商机/项目名称"
                            v-model="form.opportName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="业务线" style="margin-bottom: 30px" prop="lobId">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择业务线"
                             v-model="form.lobId">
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
              <el-col :span="8">
                <el-form-item label="合同类型" style="margin-bottom: 30px" prop="category">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择合同类型"
                             v-model="form.type">
                    <template #header>
                      <el-row style="width: 100%">
                        <el-input
                            v-model="categoryForm"
                            class="option-input"
                            placeholder="输入产品类别名"
                            size="small"
                            style="width: 100%"
                            @keydown.enter="submitCategory"
                        >
                          <template #append>
                            <el-icon @click="submitCategory"><Select/></el-icon>
                          </template>
                        </el-input>
                      </el-row>
                    </template>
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
                            v-model="form.program"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="业主方" style="margin-bottom: 30px" prop="supervisor">
                  <el-input style="width: 250px" clearable placeholder="请填写业主方名称"
                            v-model="form.supervisor">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="销售负责人" style="margin-bottom: 30px" prop="manager">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择销售负责人"
                             v-model="form.manager">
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
              <el-col :span="8">
                <el-form-item label="客户名称" style="margin-bottom: 30px" prop="customer">
                  <div style="display: flex; align-items: center;">
                    <el-select style="width: 250px" clearable filterable placeholder="请选择客户"
                               v-model="form.customer" @change="changeCustomer">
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
              </el-col>
              <el-col :span="12">
                <el-form-item label="客户方联系人" style="margin-bottom: 30px">
                  <el-input style="width: 250px" clearable placeholder="客户方联系人" disabled
                            v-model="contacts"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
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
              <el-col :span="8">
                <el-form-item label="赢率" style="margin-bottom: 30px" prop="rate">
                  <el-input style="width: 250px" clearable placeholder="请填写赢率"
                            v-model="form.rate" type="number">
                    <template #suffix>
                      <span>%</span>
                    </template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="预计签约时间" style="margin-bottom: 30px" prop="preSigningDate">
                  <el-date-picker
                      v-model="form.preSigningDate"
                      type="date"
                      placeholder="请填写预计签约时间"
                      clearable
                      style="width: 250px"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注" style="margin-bottom: 30px" prop="brief">
                  <el-input
                      clearable
                      placeholder="请填写备注（本输入框可拖拽右下角调整大小）"
                      type="textarea"
                      :rows="3"
                      class="resizable-textarea"
                      v-model="form.brief">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </el-row>

        <!--        <CustomTitle color="#000000" title="预测信息"/>-->
        <el-row justify="center">
          <el-card style="width: 99%;margin-top: 10px">
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="外采合同成本(元,除税)" style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 250px"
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
                    />
                  </div>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="人力投入成本(元)" style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 250px"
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
                    />
                  </div>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="销售合同收入(元,除税)" style="margin-bottom: 30px">
                  <div style="display: flex; align-items: center;">
                    <el-input
                        style="width: 250px"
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
                    />
                  </div>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="其它成本(元)" style="margin-bottom: 30px" prop="otherCost">
                  <el-input
                      style="width: 250px"
                      v-model="form.otherCost"
                      clearable
                      placeholder="请输入其它成本"
                      @input="calculateProfit"
                      type="number">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="合同金额(元)" style="margin-bottom: 30px" prop="preSigningAmount">
                  <el-input style="width: 250px" clearable placeholder="请填写合同金额"
                            v-model="form.preSigningAmount" type="number">
                  </el-input>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="合同税率" style="margin-bottom: 30px" prop="categoryRate">
                  <el-input style="width: 250px" clearable placeholder="请填写合同税率" v-model="form.categoryRate"
                            type="number">
                    <template #suffix>
                      <span>%</span>
                    </template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="合同附加值(元)" style="margin-bottom: 30px">
                  <el-input style="width: 250px"
                            v-model="form.addedValue"
                            clearable
                            :placeholder="hasAutoCalculatedData ? '自动计算的结果，可修改' : '请填写合同附加值'"
                            type="number">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="合同收入(元)" style="margin-bottom: 30px" prop="contractIncome">
                  <el-input style="width: 250px" clearable placeholder="请填写合同收入" v-model="form.income"
                            type="number">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="年内可消化收入(元)" style="margin-bottom: 30px" prop="availableIncomeAnnual">
                  <el-input style="width: 250px" clearable placeholder="请填写年内可消化收入"
                            v-model="form.availableIncomeAnnual" type="number"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="合同利润(元)" style="margin-bottom: 30px">
                  <el-input style="width: 250px"
                            v-model="form.profit"
                            clearable
                            :placeholder="hasAutoCalculatedData ? '自动计算的结果，可修改' : '请填写合同利润'"
                            type="number">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 100%" justify="start">
              <el-col :span="8">
                <el-form-item label="年内可消化收入对应利润(元)" style="margin-bottom: 30px"
                              prop="availableProfitAnnual">
                  <el-input style="width: 250px" clearable
                            placeholder="请填写年内可消化收入对应利润" v-model="form.availableProfitAnnual"
                            type="number"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="预计交付时间(起止时间)" style="margin-bottom: 30px"
                              prop="timeScale">
                  <el-date-picker
                      v-model="form.timeScale"
                      type="daterange"
                      range-separator="至"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      style="width: 250px"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </el-row>

        <!-- 产品信息 -->
        <CustomTitle color="#000000" title="产品信息"/>
        <el-row justify="center" class="demand-tabs">
          <el-card style="width: 99%; margin-bottom: 10px">
            <el-table
                :border=true
                :stripe="true"
                :data="form.demand"
                table-layout="fixed"
                :scrollbar-always-on="true"
                :cell-border="true"
                style="width: 100%; flex: 1; margin-top: 10px"
            >
              <el-table-column
                  label="操作"
                  min-width="80"
              >
                <template #header>
                  <el-button
                      type="primary"
                      size="small"
                      @click="addDemand()"
                      style="width: 48px; height: 24px; font-size: 13px"
                  >新增
                  </el-button>
                </template>
                <template v-slot:default="scope">
                  <el-button
                      type="danger"
                      style="width: 48px; height: 24px; font-size: 13px"
                      @click="delDemand(scope.$index)"
                  >删除
                  </el-button>
                </template>
              </el-table-column>
              <!-- 模块/领域列 -->
              <el-table-column
                  prop="signature"
                  label="签署主体"
                  min-width="150"
              >
                <template v-slot:default="scope">

                  <el-select
                      v-model="form.demand[scope.$index].signature"
                      placeholder="请选择签署主体"
                      clearable
                      filterable
                      style="margin-left: 0"
                  >
                    <el-option
                        v-for="item in firmOptionList"
                        :key="item.firmId"
                        :label="item.firmName"
                        :value="item.firmId"
                    >
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                  prop="demandName"
                  label="产品名称"
                  min-width="150" le
              >
                <template v-slot:default="scope">

                  <el-input
                      v-model="form.demand[scope.$index].demandName"
                  ></el-input>
                </template>
              </el-table-column>
              <el-table-column
                  prop="category"
                  label="产品类别"
                  min-width="140"
              >
                <template v-slot:default="scope">

                  <el-select
                      v-model="form.demand[scope.$index].category"
                      placeholder="请选择产品类别"
                      clearable
                      filterable
                  >
                    <template #header>
                      <el-row style="width: 100%">
                        <el-input
                            v-model="categoryForm"
                            class="option-input"
                            placeholder="输入产品类别名"
                            size="small"
                            style="width: 100%"
                            @keydown.enter="submitCategory"
                        >
                          <template #append>
                            <el-icon @click="submitCategory"><Select/></el-icon>
                          </template>
                        </el-input>
                      </el-row>
                    </template>
                    <el-option
                        v-for="item in categoryOptionList"
                        :key="item.categoryId"
                        :label="item.categoryName"
                        :value="item.categoryId"
                    >
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>

              <el-table-column
                  prop="rate"
                  label="税率"
                  min-width="100"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-input
                      v-model="form.demand[scope.$index].rate"
                      type="number"
                  >
                    <template #suffix>
                      <span>%</span>
                    </template>
                  </el-input>
                </template>
              </el-table-column>

              <el-table-column
                  prop="amount"
                  label="数量"
                  min-width="120"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-input
                      v-model="form.demand[scope.$index].amount"
                      type="number"
                  ></el-input>
                </template>
              </el-table-column>
              <el-table-column
                  prop="unit"
                  label="单价"
                  min-width="110"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-input
                      v-model="form.demand[scope.$index].unit"
                      type="number"
                  ></el-input>
                </template>
              </el-table-column>

              <el-table-column
                  label="总价"
                  min-width="120"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <span>{{ Number(scope.row.unit) * Number(scope.row.amount) }}</span>
                </template>
              </el-table-column>

              <el-table-column
                  label="预计交付时间"
                  prop="preDeliverDate"
                  min-width="200"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-date-picker
                      type="date"
                      placeholder="请填写预计交付时间"
                      v-model="form.demand[scope.$index].preDeliverDate"
                      clearable
                      style="width: 250px"
                  />
                </template>
              </el-table-column>

            </el-table>
          </el-card>
        </el-row>
      </el-form>
    </el-col>

    <AddCustomerDialog
        v-model:visible="addCustomerDialogVisible"
        @success="handleCustomerAdded"
    />
    <el-dialog
        v-model="outsourcingDialogVisible"
        title="外采合同明细"
        width="600px">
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
                />
              </div>
            </template>
            <el-form
                :model="item"
                :rules="outsourcingRules"
                label-width="120px"
                ref="outsourcingFormRef">
              <el-form-item label="供应商" prop="supplier">
                <el-input v-model="item.supplier" clearable></el-input>
              </el-form-item>
              <el-form-item label="合同金额(含税)" prop="amount">
                <el-input v-model="item.amount" type="number" clearable></el-input>
              </el-form-item>
              <el-form-item label="税率" prop="taxRate">
                <el-input v-model="item.taxRate" type="number" clearable>
                  <template #suffix>%</template>
                </el-input>
              </el-form-item>
            </el-form>
          </el-card>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="addOutsourcingItem">
            <el-icon>
              <Plus/>
            </el-icon>
            添加外采合同
          </el-button>
          <div class="dialog-actions">
            <el-button @click="outsourcingDialogVisible = false">取消</el-button>
            <el-button type="primary" @click="confirmOutsourcing">确定</el-button>
          </div>
        </div>
      </template>
    </el-dialog>
    <el-dialog
        v-model="laborCostDialogVisible"
        title="人力成本明细"
        width="500px">
      <el-form
          :model="laborCostForm"
          :rules="laborCostRules"
          label-width="160px"
          class="labor-cost-form"
          ref="laborFormRef">
        <el-form-item label="预估工作量(人月)" prop="workAmount">
          <el-input v-model="laborCostForm.workAmount" type="number" clearable style="width: 200px"></el-input>
        </el-form-item>
        <el-form-item label="预估人力单价(元)" prop="unitPrice">
          <el-input v-model="laborCostForm.unitPrice" type="number" clearable style="width: 200px"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="laborCostDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmLaborCost">确定</el-button>
      </template>
    </el-dialog>
    <el-dialog
        v-model="contractTaxDialogVisible"
        title="销售合同明细"
        width="500px">
      <el-form
          :model="contractTaxForm"
          :rules="contractTaxRules"
          label-width="180px"
          ref="contractTaxFormRef">
        <el-form-item label="销售合同金额(含税)" prop="amount">
          <el-input v-model="contractTaxForm.amount" type="number" clearable style="width: 200px"></el-input>
        </el-form-item>
        <el-form-item label="税率" prop="taxRate">
          <el-input v-model="contractTaxForm.taxRate" type="number" clearable style="width: 200px">
            <template #suffix>%</template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="contractTaxDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmContractTax">确定</el-button>
      </template>
    </el-dialog>
  </el-col>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch, computed} from "vue";
import {ArrowRight, Plus, Delete} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import {getSampleCustomer, infoCustomer} from "@/api/CustomerApi";
import {getFirmList} from "@/api/BusinessOpportApi";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleCategory, saveCategory} from "@/api/BusinessCategory";
import {getDeptByType} from "@/api/DeptApi";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import {saveWithOpport} from "@/api/BusinessContractApi";
import Decimal from 'decimal.js';

interface BusinessDemand {
  demandName: string;
  signature: any;
  category: any;
  rate: any;
  amount: any;
  unit: any;
  preDeliverDate: any;
}

interface BusinessContract {
  lobId: string;
  opportName: string;
  type: string | undefined;
  domain: string | undefined;
  subdomain: string | undefined;
  supervisor: string;
  manager: string;
  customer: string;
  program: string;
  rate: any;
  preSigningDate: any;
  income: Decimal;
  profit: Decimal;
  addedValue: Decimal;
  availableIncomeAnnual: Decimal;
  availableProfitAnnual: Decimal;
  preSigningAmount: Decimal;
  preDeliverStartDate: any;
  preDeliverEndDate: any;
  timeScale: any
  outsourcingCost: number | null
  laborCost: number | null
  otherCost: number | null
  outsourceDetails: string | null
  laborDetails: string | null
  salesDetails: string | null
  demand: BusinessDemand[]
  brief: string;
}

const formRef = ref<InstanceType<typeof ElForm>>();
const $router = useRouter();
const loading = ref<boolean>(true)
const categoryForm = ref<string>('')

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
const firmOptionList = ref<any>([])

const form = reactive<BusinessContract>({
  opportName: "",
  lobId: "",
  type: undefined,
  domain: undefined,
  subdomain: undefined,
  supervisor: "",
  manager: "",
  customer: "",
  program: "",
  rate: undefined,
  preSigningDate: undefined,
  brief: "",
  income: new Decimal(0),
  profit: new Decimal(0),
  addedValue: new Decimal(0),
  availableIncomeAnnual: new Decimal(0),
  availableProfitAnnual: new Decimal(0),
  preSigningAmount: new Decimal(0),
  preDeliverStartDate: [],
  preDeliverEndDate: null,
  timeScale: null,
  outsourcingCost: null,
  laborCost: null,
  otherCost: null,
  outsourceDetails: null,
  laborDetails: null,
  salesDetails: null,
  demand: []
})

function decimalBinding(field: keyof BusinessContract) {
  return computed({
    get: () => form[field]?.toString() ?? '0',
    set: (val: string) => {
      if (/^-?\d*\.?\d*$/.test(val)) {
        form[field] = new Decimal(val || '0');
      }
    },
  });
}

const formRules = ref<any>({
  'opportName': [{required: true, message: "请输入商机/项目名称名称", trigger: "blur"}],
  'lobId': [{required: true, message: "请选择业务线", trigger: "blur"}],
  'category': [{required: true, message: "请选择产品类别", trigger: "blur"}],
  'prescription': [{required: true, message: "请输入产品/解决方案", trigger: "blur"}],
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
  'profit': [
    {required: true, message: '请输入合同利润', trigger: 'blur'},
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请输入合同利润'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  'addedValue': [
    {required: true, message: '请输入合同附加值', trigger: 'blur'},
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请输入合同附加值'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  'availableIncomeAnnual': [{required: true, message: "请输入年内可消化收入", trigger: "blur"}],
  'availableProfitAnnual': [{required: true, message: "请输入年内可消化收入对应利润", trigger: "blur"}],
  'preSigningAmount': [{required: true, message: "请输入合同金额", trigger: "blur"}],
  'categoryRate': [{required: true, message: "请输入合同税率", trigger: "blur"},
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value < 0 || value > 100) {
          callback(new Error('请填写合理的合同税率（0-100之间）'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  'timeScale': [{required: true, message: "请输入预计交付时间(起止时间)", trigger: "blur"}],
  'otherCost': [
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value && value < 0) {
          callback(new Error('其它成本不能为负数'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
})

const addCustomerDialogVisible = ref<boolean>(false);


function addDemand() {
  form.demand.push({
    // demandId: null,
    demandName: '',
    // businessId: form.opportId, //商机Id
    signature: null,
    category: null,
    rate: null,
    amount: null,
    unit: null,
    preDeliverDate: null,
  })
}


function delDemand(index: number) {
  ElMessageBox.confirm('是否确认删除该产品?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    form.demand.splice(index, 1);

    // if (form.demand[index].demandId != null) {
    //   deleteDemand([form.demand[index].demandId]).then((res: any) => {
    //     ElMessage.success("删除成功！")
    //     getData()
    //   })
    // } else {
    //   form.demand.splice(index, 1);
    // }
  })
}

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true;
}

function handleCustomerAdded(newCustomer: {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}) {
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
      const newCustomerInList = customerOptions.value.find(
          customer => customer.customerName === newCustomer.customerName
      );
      if (newCustomerInList) {
        form.customer = newCustomerInList.customerId;
        changeCustomer(newCustomerInList.customerId);
      }
    }
  });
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

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true;

      // 准备提交的数据
      const submitData = {
        ...form,
        // 确保新增字段的数据类型正确
        outsourcingCost: form.outsourcingCost || null,
        laborCost: form.laborCost || null,
        contractIncomeExclTax: form.salesRevenue || null,
        otherCost: form.otherCost || null,
        // 保存明细数据
        outsourceDetails: form.outsourceDetails || null,
        laborDetails: form.laborDetails || null,
        salesDetails: form.salesDetails || null,
        // 处理日期
        preDeliverStartDate: form.timeScale ? form.timeScale[0] : null,
        preDeliverEndDate: form.timeScale ? form.timeScale[1] : null,
      };


      let flag: boolean = true;
      // 检查产品税率
      for (let i = 0; i < form.demand.length; i++) {
        const item = form.demand[i];
        // 检查税率是否在合理范围内
        if (item.rate == null || item.rate < 0 || item.rate > 100) {
          ElMessage.warning("请填写合理的产品税率（0-100之间）！");
          loading.value = false;
          return;
        }
        if (
            item.demandName === '' ||
            item.signature === null ||
            item.category === null ||
            item.amount === null ||
            item.unit === null ||
            item.preDeliverDate === null
        ) {
          ElMessage.warning("请填写需求产品的全部信息！");
          flag = false;
        }
        if (item.preDeliverDate != null && item.preDeliverDate != "") {
          item.preDeliverDate = CommonUtil.transferUTCDate(item.preDeliverDate)
        }
      }

      if (flag) {
        if (form.demand.length == 0) {
          ElMessage.warning("至少添加一条需求产品！")
          loading.value = false;
        } else {
          saveWithOpport(submitData).then((res: any) => {
            if (res.code === 200) {
              ElMessage.success("添加成功！");
              $router.push("/home/commercial/business");
            } else {
              ElMessage.error(res.msg || "添加失败！");
            }
            loading.value = false;
          }).catch(error => {
            console.error('保存合同失败:', error);
            ElMessage.error("添加失败！");
            loading.value = false;
          });
        }
      } else {
        loading.value = false;
      }
    } else {
      ElMessage.warning("请填写必填内容！")
    }
  })
}

function submitCategory() {
  if (categoryForm.value == '') {
    ElMessage.warning("产品类别不能为空！")
  } else {
    let temp_data = {
      categoryId: "",
      categoryName: categoryForm.value
    }
    saveCategory(temp_data).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("添加成功！")
        getSampleCategory({}).then((res: any) => {
          if (res.code === 200) {
            categoryOptionList.value = res.list;
          }
        })
      }
    })
  }
}

function getData() {
  getFirmList({}).then((res: any) => {
    if (res.code === 200) {
      firmOptionList.value = res.list;
    }
  })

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

  loading.value = false;
}

onMounted(() => {
  getData()
});

const outsourcingDialogVisible = ref(false)
const laborCostDialogVisible = ref(false)
const contractTaxDialogVisible = ref(false)

const outsourcingList = ref<Array<{
  supplier: string
  amount: number
  taxRate: number
}>>([])

function calculateOutsourcingCost() {
  form.outsourcingCost = outsourcingList.value.reduce((sum, item) => {
    return sum + item.amount / (1 + item.taxRate / 100)
  }, 0)
  calculateAddedValue()
  calculateProfit()
}

function calculateAddedValue() {
  if (hasAutoCalculatedData.value) {
    if (form.salesRevenue !== null && form.salesRevenue !== undefined) {
      form.addedValue = (form.salesRevenue || 0) - (form.outsourcingCost || 0)
    }
  }
}

function calculateProfit() {
  if (hasAutoCalculatedData.value) {
    if (form.salesRevenue !== null && form.salesRevenue !== undefined) {
      form.profit = (form.salesRevenue || 0) -
          (form.outsourcingCost || 0) -
          (form.laborCost || 0) -
          (form.otherCost || 0)
    }
  }
}

function showOutsourcingDialog() {
  if (outsourcingList.value.length === 0) {
    addOutsourcingItem()
  }
  outsourcingDialogVisible.value = true
}

function showLaborCostDialog() {
  laborCostDialogVisible.value = true
}

function showContractTaxDialog() {
  contractTaxDialogVisible.value = true
}

function addOutsourcingItem() {
  outsourcingList.value.push({
    supplier: '',
    amount: 0,
    taxRate: 0
  })
}

function removeOutsourcingItem(index: number) {
  outsourcingList.value.splice(index, 1)
}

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

const laborCostForm = ref({
  workAmount: 0,
  unitPrice: 0
})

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

const contractTaxForm = ref({
  amount: 0,
  taxRate: 0
})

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

const outsourcingRules = {
  amount: [
    {required: true, message: '请输入合同金额', trigger: 'blur'},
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
    {required: true, message: '请输入税率', trigger: 'blur'},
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
    {required: true, message: '请输入工作量', trigger: 'blur'},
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
    {required: true, message: '请输入单价', trigger: 'blur'},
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
    {required: true, message: '请输入合同金额', trigger: 'blur'},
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
    {required: true, message: '请输入税率', trigger: 'blur'},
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

watch([
  () => form.outsourcingCost,
  () => form.laborCost,
  () => form.salesRevenue,
  () => form.otherCost
], () => {
  calculateAddedValue()
  calculateProfit()
})

const hasAutoCalculatedData = computed(() => {
  return form.outsourcingCost !== null ||
      form.laborCost !== null ||
      form.salesRevenue !== null ||
      form.otherCost !== null
})

const formatDecimal = (value: number | null) => {
  if (value === null || value === undefined) return '0.00';
  return Number(value).toFixed(2);
};
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;

  .content-fixed {
    width: 100%;
    position: fixed;
    height: 50px;
    padding: 12px;
    display: flex;
    z-index: 100;
    justify-content: space-between;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .content-fixed-fit {
    width: 100%;
    padding: 18px;
  }


  .content {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 50px;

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
    //margin-right: 0;
  }
}

.resizable-textarea {
  width: 250px;

  :deep(.el-textarea__inner) {
    resize: both;
    min-width: 250px;
    min-height: 80px;
    max-width: 800px;
    max-height: 300px;
    overflow: auto;
  }
}

.demand-tabs {
  display: flex;
  width: 100%;
  padding: 0;

  .el-table {
    width: 100%;
    padding: 0; /* 确保没有额外的 padding */
    .el-table-column {
      :deep(.el-form-item) {
        margin-left: 0;
      }
    }
  }
}

</style>