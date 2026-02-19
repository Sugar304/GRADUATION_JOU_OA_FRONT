<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business' }">PPL</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/businessAdd' }">
          <div style="font-weight: bolder; color: #41b883">新增商机</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
      <div style="width: 300px; height: 50px">
        <el-button type="success" size="default" @click="submit">创建</el-button>
      </div>
    </el-row>
    <el-col class="content">
      <el-form label-width="200px" label-position="right" ref="formRef" :model="form" :rules="formRules"
               v-loading="loading">
        <CustomTitle color="#000000" title="基础信息"/>
        <el-card style="width: 100%; margin-top: 10px;">
          <el-row :gutter="gutter" style="width: 100%; max-width: 1800px" justify="start">
            <el-col :span="24">
              <el-form-item label="商机/项目名称" prop="contractName">
                <el-input style="width: 250px" clearable placeholder="请填写商机/项目名称"
                          v-model="form.contractName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="业务线" prop="lobId">
                <el-select style="width: 250px" clearable filterable placeholder="请选择业务线"
                           v-model="form.lobId" @change="changePPLUsers">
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
            <el-col :span="14">
              <el-form-item label="合同类型" prop="type">
                <el-select style="width: 250px" allow-create clearable filterable placeholder="请选择合同类型"
                           v-model="form.type">
                  <el-option
                      v-for="item in typeOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="产品领域" prop="domain">
                <el-select style="width: 250px" allow-create filterable placeholder="请选择产品领域"
                           v-model="form.domain">
                  <el-option
                      v-for="item in domainOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="14">
              <el-form-item label="细分领域" prop="subdomain">
                <el-select style="width: 250px" allow-create clearable filterable placeholder="请选择细分领域"
                           v-model="form.subdomain">
                  <el-option
                      v-for="item in subdomainOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="产品/解决方案" prop="program">
                <el-input type="textarea" :rows="3" :style="`width: calc(41.67% + ${312 + gutter}px)`" clearable
                          placeholder="请填写产品/解决方案"
                          v-model="form.program"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="10">
              <el-form-item label="销售负责人" prop="manager">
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
            <el-col :span="12">
              <el-form-item label="业主方" prop="supervisor">
                <el-select style="width: 250px" allow-create clearable filterable placeholder="请输入业主方"
                           v-model="form.supervisor">
                  <el-option
                      v-for="item in supervisorOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="24" style="margin-bottom: 18px">
              <el-form-item label="客户" prop="customer" style="margin-bottom: 0">
                <div style="display: flex; align-items: center;">
                  <el-select style="width: 250px" clearable filterable placeholder="请选择客户"
                             v-model="form.customer" @change="onCustomerChange">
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
              <el-row style="width: 100%; padding-left: 200px; margin-top: 8px">
                <el-row style="flex-grow: 1">
                  <el-descriptions
                      border
                      size="small"
                      :style="`width: calc(41.67% + ${312 + gutter}px)`"
                  >
                    <el-descriptions-item :rowspan="2" width="100px" label-width="48px" label="客户">
                      {{ customer.customerName }}
                    </el-descriptions-item>
                    <el-descriptions-item width="80px" label-width="100px" label="客户方联系人">{{
                        customer.contacts
                      }}
                    </el-descriptions-item>
                    <el-descriptions-item width="80px" label-width="120px" label="客户方联系人职位" :span="2">{{
                        customer.position
                      }}
                    </el-descriptions-item>
                    <el-descriptions-item label-width="100px" :span="2" label="客户方联系方式">
                      <el-tag v-if="customer.contactInformation && customer.contactInformation.length"
                              size="small">{{ customer.contactInformation }}
                      </el-tag>
                    </el-descriptions-item>
                    <el-descriptions-item label="备注">
                      {{ customer.brief }}
                    </el-descriptions-item>
                  </el-descriptions>
                </el-row>

              </el-row>
            </el-col>


            <el-col :span="10">
              <el-form-item label="赢率" style="margin-bottom: 30px" prop="rate">
                <el-input style="width: 250px" clearable placeholder="请填写赢率"
                          v-model="form.rate" type="number">
                  <template #suffix>
                    <span>%</span>
                  </template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="14">
              <el-form-item label="预计签约时间" prop="preSigningDate">
                <el-date-picker
                    v-model="form.signingDate"
                    type="date"
                    placeholder="请填写预计签约时间"
                    clearable
                    style="width: 250px"
                />
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="预计交付时间(起止时间)" prop="timeScale">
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
            <el-col :span="24">
              <el-form-item label="备注" prop="brief">
                <el-input
                    clearable
                    placeholder="请填写备注（本输入框可拖拽右下角调整大小）"
                    type="textarea"
                    :rows="3"
                    class="resizable-textarea"
                    v-model="form.brief"
                    :style="`width: calc(41.67% + ${312 + gutter}px)`"
                >
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
        <CustomTitle color="#000000" title="销售合同"/>
        <el-card style="width: 100%; margin-top: 10px;">
          <el-row :gutter="gutter" style="width: 100%; max-width: 1800px" justify="start">
            <el-col :span="10">
              <el-form-item label="销售合同金额" prop="amount">
                <decimal-input v-model="form.amount" style="width: 250px;"></decimal-input>
              </el-form-item>
            </el-col>
            <el-col :span="14">
              <el-form-item label="销售合同税率" prop="taxrate">
                <el-input v-model="form.taxrate" type="number" max="100" min="0" clearable style="width: 250px;">
                  <template #append>%</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="销售合同收入">
                <decimal-input v-model="income" disabled style="width: 250px;"></decimal-input>
                <el-tooltip content="销售合同收入 = 销售合同金额 / (销售合同税率 + 1)">
                  <el-icon :color="'#0cbdbd'" style="margin-left: 8px">
                    <info-filled/>
                  </el-icon>
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="14">
              <el-form-item label="年内可消化收入" prop="availableIncomeAnnual">
                <decimal-input v-model="form.availableIncomeAnnual" style="width: 250px;"></decimal-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="销售合同附加值" prop="addedValue">
                <decimal-input v-model="addedValue" disabled style="width: 250px;"></decimal-input>
                <el-tooltip content="销售合同附加值 = 销售合同收入 - 外采合同成本">
                  <el-icon :color="'#0cbdbd'" style="margin-left: 8px">
                    <info-filled/>
                  </el-icon>
                </el-tooltip>
              </el-form-item>
            </el-col>

            <el-col :span="10">
              <el-form-item label="销售合同利润" prop="profit">
                <decimal-input v-model="profit" style="width: 250px;"></decimal-input>
                <el-tooltip content="销售合同利润 = 销售合同附加值 - 交付人员成本 - 交付实施费用">
                  <el-icon :color="'#0cbdbd'" style="margin-left: 8px">
                    <info-filled/>
                  </el-icon>
                </el-tooltip>
              </el-form-item>
            </el-col>
            <el-col :span="14">
              <el-form-item label="年内可消化利润" prop="availableProfitAnnual">
                <decimal-input v-model="form.availableProfitAnnual" style="width: 250px;"></decimal-input>
              </el-form-item>
            </el-col>

          </el-row>
        </el-card>
        <CustomTitle color="#000000" title="商机成本"/>
        <el-card style="width: 100%; margin-top: 10px">
          <el-row style="width: 100%" justify="start">
            <el-col :span="24">
              <el-form-item label="外采合同成本(元,除税)" style="align-items: center">
                <el-collapse accordion :style="`width: calc(41.67% + ${312 + gutter}px)`">
                  <el-collapse-item name="outsource-contract">
                    <template #title>
                      <decimal-input
                          style="width: 250px"
                          :model-value="outsourceCost"
                          disabled
                          placeholder="自动计算">
                      </decimal-input>
                      <el-icon style="margin-left: 8px">
                        <info-filled/>
                      </el-icon>
                    </template>
                    <el-table :data="form.outsources" border fit :height="400">
                      <template #empty>
                        <el-empty image-size="120"></el-empty>
                      </template>
                      <el-table-column label="编号" prop="id" align="center" width="50">
                        <template v-slot:default="scope">
                          <span style="font-weight: bold">#{{ scope.$index + 1 }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="供应商" prop="supplier" align="center" width="150">
                        <template v-slot:default="scope">
                          <el-select v-if="scope.row.enable" allow-create clearable filterable
                                     placeholder="请输入供应商"
                                     v-model="scope.row.supplier">
                            <el-option-group label="新增">
                              <el-option
                                  v-for="item in getNewOutsourceSuppliers(scope.row)"
                                  :key="item"
                                  :label="item"
                                  :value="item"
                              >
                              </el-option>
                            </el-option-group>
                            <el-option-group label="供应商">
                              <el-option
                                  v-for="item in supplierOptions"
                                  :key="item"
                                  :label="item"
                                  :value="item"
                              >
                              </el-option>
                            </el-option-group>

                          </el-select>
                          <span v-else>{{ scope.row.supplier }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="合同金额(含税)" prop="amount" align="center" width="200">
                        <template v-slot:default="scope">
                          <decimal-input v-if="scope.row.enable" v-model="scope.row.amount"></decimal-input>
                          <span v-else>{{ formatDecimal(scope.row.amount) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="税率" prop="taxrate" align="center" width="160">
                        <template v-slot:default="scope">
                          <el-input v-if="scope.row.enable" v-model="scope.row.taxrate" type="number"
                                    :max="100" :min="0"
                                    :controls="false">
                            <template #append>%</template>
                          </el-input>
                          <span v-else>{{ scope.row.taxrate }}%</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="成本" align="center">
                        <template v-slot:default="scope">
                          {{
                            formatDecimal((scope.row.amount ?? new Decimal(0)).div(new Decimal(1 + (scope.row.taxrate ?? 0))))
                          }}
                        </template>
                      </el-table-column>
                      <el-table-column label="操作" align="center">
                        <template #header>
                          <el-button size="small" type="success" @click="addOutsourceRow">+</el-button>
                        </template>
                        <template v-slot:default="scope">
                          <div v-if="!scope.row.enable">
                            <el-button size="large" type="warning" text @click="enableOutsourceRow(scope.$index)"
                                       style="padding: 0;">
                              <el-tooltip content="修改">
                                <img src="@/assets/img/ic_edit.svg" style="width: 20px; height: 20px"/>
                              </el-tooltip>
                            </el-button>
                            <el-button size="large" type="danger" text @click="delOutsourceRow(scope.$index)"
                                       style="padding: 0">
                              <el-tooltip content="删除">
                                <el-icon size="20">
                                  <delete-filled></delete-filled>
                                </el-icon>
                              </el-tooltip>
                            </el-button>
                          </div>
                          <div v-else>

                            <el-button size="large" type="info" text @click="showOutsourcingDialog(scope.$index)"
                                       style="padding: 0">
                              <el-tooltip content="放大">
                                <el-icon size="20">
                                  <promotion/>
                                </el-icon>
                              </el-tooltip>
                            </el-button>
                            <el-button size="large" type="success" text @click="disableOutsourceRow(scope.$index)"
                                       style="padding: 0">
                              <el-tooltip content="确认">
                                <el-icon size="20">
                                  <circle-check-filled/>
                                </el-icon>
                              </el-tooltip>
                            </el-button>
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>

                  </el-collapse-item>
                </el-collapse>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="交付人员成本(元)" style="align-items: center">
                <el-collapse accordion :style="`width: calc(41.67% + ${312 + gutter}px)`">
                  <el-collapse-item name="outsource-contract">
                    <template #title>
                      <decimal-input
                          style="width: 250px"
                          v-model="laborCost"
                          disabled
                          placeholder="请输入人力投入成本">
                      </decimal-input>
                      <el-icon style="margin-left: 8px">
                        <info-filled/>
                      </el-icon>
                    </template>
                    <el-table :data="form.laborCost" border fit>
                      <template #empty>
                        <el-empty image-size="120"></el-empty>
                      </template>
                      <el-table-column label="人员成本类型" prop="type" align="center" min-width="180">
                        <template v-slot:default="scope">
                          <span style="font-weight: bold">{{ scope.row.type }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="工作量合计(人月)" prop="totalWorkload" align="center" min-width="120">
                        <template v-slot:default="scope">
                          <decimal-input v-model="scope.row.totalWorkload"/>
                        </template>
                      </el-table-column>
                      <el-table-column label="人力平均单价(元/人月)" prop="laborUnitPrice" align="center" min-width="180">
                        <template v-slot:default="scope">
                          <decimal-input v-model="scope.row.laborUnitPrice"/>
                        </template>
                      </el-table-column>
                      <el-table-column label="人力成本" align="center" min-width="200">
                        <template v-slot:default="scope">
                          <decimal-input
                              :model-value="getLaborCost(scope.row)"
                              disabled/>
                        </template>
                      </el-table-column>
                    </el-table>

                  </el-collapse-item>
                </el-collapse>

              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="交付实施成本(元)" prop="otherCost">
                <decimal-input
                    :style="`width: calc(41.67% + ${312 + gutter}px)`"
                    v-model="form.otherCost"
                    clearable
                    placeholder="请输入交付实施成本">
                </decimal-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="其它成本(元)" prop="otherCost">
                <decimal-input
                    :style="`width: calc(41.67% + ${312 + gutter}px)`"
                    v-model="form.otherCost"
                    clearable
                    placeholder="请输入其它成本">
                </decimal-input>
              </el-form-item>
            </el-col>
          </el-row>

        </el-card>
      </el-form>
    </el-col>
    <AddCustomerDialog
        v-model:visible="addCustomerDialogVisible"
        @success="handleCustomerAdded"
    />
    <el-dialog
        v-if="outsource_index != undefined"
        v-model="outsourceDialogVisible"
        :show-close="false"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        class="dialog-outsource"
        style="width: 60%; min-width: 720px; max-width: 1000px; padding: 0">
      <el-card class="outsourcing-item" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>外采合同 #{{ outsource_index + 1 }}</span>
            <el-icon size="24" :color="'#409eff'" @click="closeOutsourcingDialog">
              <CircleCheckFilled/>
            </el-icon>
          </div>
        </template>
        <el-form
            :model="form.outsources[outsource_index]"
            :rules="form_rules_outsource"
            label-width="120px"
            ref="outsourcingFormRef">
          <el-form-item label="供应商" prop="supplier">
            <el-input v-model="form.outsources[outsource_index].supplier" clearable></el-input>
          </el-form-item>
          <el-form-item label="合同金额(含税)" prop="amount">
            <decimal-input v-model="form.outsources[outsource_index].amount" clearable></decimal-input>
          </el-form-item>
          <el-form-item label="税率" prop="taxRate">
            <el-input v-model="form.outsources[outsource_index].taxRate" type="number" clearable>
              <template #append>%</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-card>
    </el-dialog>
  </div>


</template>

<script setup lang="ts">
import {computed, onMounted, reactive, ref, watch} from "vue";
import {
  ArrowRight,
  CircleCheckFilled,
  Delete,
  DeleteFilled,
  EditPen,
  InfoFilled,
  Plus,
  Promotion
} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {type ElForm, ElMessage} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import {getSampleCustomer, infoCustomer} from "@/api/CustomerApi";
import {saveBusinessOpport} from "@/api/BusinessOpportApi";
import {useRouter} from "vue-router";
import {getDeptByType, getRelativeUser} from "@/api/DeptApi";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import Decimal from 'decimal.js';
import DecimalInput from "@/views/components/DecimalInput.vue";
import {getContractOptions, saveContract} from "@/api/business/ContractApi";


interface BusinessOpportunity {
  lobId: string;
  contractName: string;
  type: string | undefined;
  domain: string | undefined;
  subdomain: string | undefined;
  supervisor: string;
  manager: string;
  customer: string;
  program: string;
  rate: number;
  amount: Decimal,
  taxrate: number;
  maori: Decimal;
  availableIncomeAnnual: Decimal;
  availableProfitAnnual: Decimal;
  signingDate: Date | undefined;
  deliverStartDate: Date | undefined;
  deliverEndDate: Date | undefined;
  laborCost: any[];
  outsources: any[];
  otherCost: Decimal;
  brief: string;
}

const formRef = ref<InstanceType<typeof ElForm>>();
const gutter = ref<number>(40)
const $router = useRouter();
const loading = ref<boolean>(true)

const typeOptions = ref<string[]>([])
const domainOptions = ref<string[]>([])
const subdomainOptions = ref<string[]>([])
const supervisorOptions = ref<string[]>([])
const supplierOptions = ref<string[]>([])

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

const form = reactive<BusinessOpportunity>({
  contractName: "",
  lobId: "",
  type: undefined,
  domain: undefined,
  subdomain: undefined,
  supervisor: "",
  manager: "",
  customer: "",
  program: "",
  rate: 0,
  amount: new Decimal(0),
  taxrate: 0,
  maori: new Decimal(0),
  availableIncomeAnnual: new Decimal(0),
  availableProfitAnnual: new Decimal(0),
  signingDate: undefined,
  deliverStartDate: undefined,
  deliverEndDate: undefined,
  laborCost: [
    {
      type: '自有团队人力成本',
      totalWorkload: new Decimal(0),
      laborUnitPrice: new Decimal(0)
    },
    {
      type: '内部借调人力成本',
      totalWorkload: new Decimal(0),
      laborUnitPrice: new Decimal(0)
    },
    {
      type: '外部借调人力成本',
      totalWorkload: new Decimal(0),
      laborUnitPrice: new Decimal(0)
    }
  ],
  otherCost: new Decimal(0),
  outsources: [],
  brief: "",
});
const useFormCalculations = () => {
  const income = computed(() => {
    if (form.amount) {
      return form.amount.div(new Decimal(1 + (form.taxrate ?? 0)))
    } else {
      return new Decimal(0)
    }
  })

  const outsourceCost = computed(() => {
    if (!form.outsources.length) {
      return new Decimal(0)
    } else {
      let cost = new Decimal(0);
      for (let outsource of form.outsources) {
        const amount = outsource.amount
        const taxrate = outsource.taxrate
        if (amount && taxrate >= 0 && taxrate <= 100) {
          cost = cost.add(amount.div(new Decimal(1 + (taxrate ?? 0))))
        }
      }
      return cost
    }
  })

  const laborCost = computed(() => {
    if (!form.laborCost.length) {
      return new Decimal(0)
    } else {
      let cost = new Decimal(0);
      for (let labor of form.laborCost) {
        const totalWorkload = labor.totalWorkload
        const laborUnitPrice = labor.laborUnitPrice
        if (totalWorkload && laborUnitPrice) {
          cost = cost.add(totalWorkload.mul(laborUnitPrice ?? new Decimal(0)))
        }
      }
      return cost
    }
  })

  const addedValue = computed(() => {
    return income.value.minus(outsourceCost.value)
  })

  const profit = computed(() => {
    return addedValue.value.minus(laborCost.value)
  })

  return {income, addedValue, profit, outsourceCost, laborCost}
}

const {income, addedValue, profit, outsourceCost, laborCost} = useFormCalculations()

const customer = reactive<{
  customerId: string
  customerName: string
  contacts: string
  position: string
  contactInformation: string
  brief: string
}>({
  customerId: '',
  customerName: '',
  contacts: '',
  position: '',
  contactInformation: '',
  brief: '',
})

const formRules = ref<any>({
  'contractName': [{required: true, message: "请输入商机名称", trigger: "blur"}],
  'lobId': [{required: true, message: "请选择业务线", trigger: "blur"}],
  'type': [{required: true, message: "请选择合同类型", trigger: "blur"}],
  'domain': [{required: true, message: "请选择业务领域", trigger: "blur"}],
  'manager': [{required: true, message: "请选择销售负责人", trigger: "blur"}],
  'customer': [{required: true, message: "请选择客户", trigger: "blur"}],
  'program': [{required: true, message: "请输入产品/解决方案", trigger: "blur"}],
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
  'signingDate': [{required: true, message: "请选择预计签约时间", trigger: "blur"}],
  'amount': [{required: true, message: "请输入预计合同金额", trigger: "blur"}],
  'taxrate': [{required: true, message: "请输入商业合同税率", trigger: "blur"}],
  'availableIncomeAnnual': [{required: true, message: "请输入年内可消化收入", trigger: "blur"}],
  'availableProfitAnnual': [{required: true, message: "请输入年内可消化收入对应利润", trigger: "blur"}],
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

const form_rules_outsource = {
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

const addCustomerDialogVisible = ref<boolean>(false);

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
        onCustomerChange(newCustomerInList.customerId);
      }
    }
  });
}

function onCustomerChange(value: string) {
  if (value && value.length) {
    infoCustomer(value).then((res: any) => {
      if (res.code == 200) {
        customer.customerId = res.customer.customerId;
        customer.customerName = res.customer.customerName;
        customer.contacts = res.customer.contacts;
        customer.position = res.customer.position;
        customer.contactInformation = res.customer.contactInformation;
        customer.brief = res.customer.brief;
      }
    })
  }
}

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true;

      // 准备提交的数据
      const data = {
        ...form,
      };

      saveContract(data).then((res: any) => {
        if (res.code === 200) {
          ElMessage.success("添加成功！");
          $router.push("/home/commercial/business");
        } else {
          ElMessage.error(res.msg || "添加失败！");
        }
        loading.value = false;
      }).catch(error => {
        ElMessage.error("添加失败！");
        loading.value = false;
      });
    } else {
      ElMessage.warning("请填写必填内容！")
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

  getContractOptions('type').then(res => {
    if (res.code === 200) {
      typeOptions.value = res.list;
    }
  })

  getContractOptions('domain').then(res => {
    if (res.code === 200) {
      domainOptions.value = res.list;
    }
  })

  getContractOptions('subdomain').then(res => {
    if (res.code === 200) {
      subdomainOptions.value = res.list;
    }
  })

  getContractOptions('supervisor').then(res => {
    if (res.code === 200) {
      supervisorOptions.value = res.list;
    }
  })

  getContractOptions('supplier').then(res => {
    if (res.code === 200) {
      supplierOptions.value = res.list;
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

const outsource_index = ref<number | undefined>(undefined)
const outsourceDialogVisible = ref(false)

function changePPLUsers(value: string) {
  getRelativeUser(value).then(res => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  })
}

function showOutsourcingDialog(val: number) {
  form.outsources[val].enable = false
  outsource_index.value = val
  outsourceDialogVisible.value = true
}

function closeOutsourcingDialog() {
  outsourceDialogVisible.value = false
}

const formatDecimal = (value: number | null) => {
  if (value === null || value === undefined) return '0.00';
  return (new Decimal(value)).toFixed(2);
};

const addOutsourceRow = () => {
  for (let i = 0; i < form.outsources.length; i++) {
    if (form.outsources[i].enable) {
      ElMessage.warning(`外采合同#${i + 1}正在编辑中...`)
      return
    }
  }
  form.outsources.push({
    supplier: undefined,
    amount: new Decimal(0),
    taxrate: 0,
    enable: true
  })
}

const delOutsourceRow = (index: number) => {
  form.outsources.splice(index, 1)
}

const enableOutsourceRow = (i: number) => {
  for (let i = 0; i < form.outsources.length; i++) {
    if (form.outsources[i].enable) {
      ElMessage.warning(`外采合同#${i + 1}正在编辑中...`)
      return
    }
  }
  form.outsources[i].enable = true;
}

const disableOutsourceRow = (i: number) => {
  const outsource = form.outsources[i]
  if (!(outsource.supplier && outsource.supplier.trim().length)) {
    ElMessage.warning(`外采合同#${i + 1}未选择供应商`)
    return
  }
  if (!outsource.amount || outsource.amount.lessThanOrEqualTo(new Decimal(0))) {
    ElMessage.warning(`外采合同#${i + 1}合同金额应大于0`)
    return
  }
  form.outsources[i].enable = false
}

const getNewOutsourceSuppliers = (currentRow: any) => {
  const allSuppliers = form.outsources
      .map(val => val.supplier)
      .filter(supplier => supplier !== currentRow.supplier && supplier && supplier.trim().length); // 排除当前行，去除空值

  return Array.from(new Set(allSuppliers));
}

const getLaborCost = (row: any) => {
  return row.totalWorkload.mul(row.laborUnitPrice ?? new Decimal(0))
}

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
    padding: 0 12px 12px 12px;

    :deep(.el-card__body) {
      width: 100%;
      height: 100%;

      .el-form-item {
        .el-form-item__label {
          color: #222121;
          font-weight: bold;
        }
      }
    }

    .el-descriptions {
      --el-descriptions-table-border: 2px solid #edebeb;

      :deep(.el-descriptions__content) {
        background: rgba(244, 241, 241, 0.37);
      }
    }
  }
}

:deep(.dialog-outsource) {
  .el-dialog__header {
    padding-bottom: 0 !important;
  }

  .outsourcing-item {
    margin-bottom: 20px;

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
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

.resizable-textarea {

  :deep(.el-textarea__inner) {
    resize: both;
    min-width: 250px;
    min-height: 80px;
    overflow: auto;
  }
}
</style>