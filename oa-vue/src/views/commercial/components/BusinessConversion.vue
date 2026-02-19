<template>
  <el-col class="container-conversion">
    <el-col class="content-business-conversion">
      <el-row style="width: 100%" align="middle">
        <el-row>
          <el-tag>{{ props.selectManipulate.message }}</el-tag>
          <span>></span>
          <el-tag type="warning">信息填写</el-tag>
        </el-row>
        <el-row style="width: 100%;" justify="end">
          <el-button type="warning" size="small" @click="close">取消</el-button>
          <el-button type="success" size="small" @click="submit">提交</el-button>
        </el-row>
      </el-row>
      <el-tabs v-model="_activeTab" class="detail-tabs">
        <el-tab-pane label="详细信息" name="detail">
          <el-form label-position="right" label-width="120px" style="width: 100%">
            <el-row style="width: 100%">
              <el-form-item label="合同/项目名称:">
                <el-input style="height: 30px;width: 160px" v-model="contractName"/>
              </el-form-item>
              <el-form-item label="业务线:">
                <el-tag style="width: 110px">{{ props.selectData.lob?.lobName }}</el-tag>
              </el-form-item>
              <el-form-item label="销售负责人:">
                <el-tag style="width: 110px">{{ props.selectData.manager?.realName }}</el-tag>
              </el-form-item>
              <el-form-item label="客户名称:">
                <el-tag style="width: 110px">{{ props.selectData.customer?.customerName }}</el-tag>
              </el-form-item>
              <el-form-item label="产品类别:">
                <el-tag style="width: 110px">{{ props.selectData.category?.categoryName }}</el-tag>
              </el-form-item>
            </el-row>
            <el-row style="width: 100%">
              <el-form-item v-if="props.selectManipulate.code ==1" label="合同金额:">
                <el-tag style="width: 110px">{{ formatAmount(props.selectData.preSigningAmount) }}</el-tag>
              </el-form-item>
              <el-form-item v-if="props.selectManipulate.code ==1" label="合同收入:">
                <el-tag style="width: 110px">{{ formatAmount(props.selectData.contractIncome) }}</el-tag>
              </el-form-item>
              <el-form-item v-if="props.selectManipulate.code ==1" label="税率:">
                <el-input type="number" style="height: 30px;width: 160px" v-model="rate">
                  <template #suffix>
                    <span>%</span>
                  </template>
                </el-input>
              </el-form-item>
            </el-row>
            <el-row style="width: 100%;min-height: 80px" align="middle">
              <el-form-item label="审批备注:">
                <el-input type="textarea" style="height: 30px;width: 570px" v-model="brief"></el-input>
              </el-form-item>
            </el-row>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="投标信息" name="tender" v-if="props.selectManipulate.code ==2">
          <el-form label-width="200px" label-position="right" :model="tenderData" :rules="formRules" ref="formRef">
            <el-row style="width: 100%">
              <el-form-item label="投标产品" style="margin-bottom: 30px" prop="product">
                <el-input
                    v-model="tenderData.product"
                    placeholder="请填写投标产品"
                    clearable
                    style="width: 200px"
                />
              </el-form-item>
              <el-form-item label="开标时间" style="margin-bottom: 30px" prop="openingTime">
                <el-date-picker
                    v-model="tenderData.openingTime"
                    type="date"
                    placeholder="请填写开标时间"
                    clearable
                    style="width: 200px"
                />
              </el-form-item>
            </el-row>
            <el-row style="width: 100%">
              <el-form-item label="投标数量" style="margin-bottom: 30px" prop="quantity">
                <el-input v-model="tenderData.quantity" clearable filterable placeholder="请填写投标数量"
                          type="number"
                          style="width: 200px"/>
              </el-form-item>
              <el-form-item label="投标单价(元)" style="margin-bottom: 30px" prop="unit">
                <el-input v-model="tenderData.unit" clearable filterable placeholder="请填写投标单价" type="number"
                          style="width: 200px"/>
              </el-form-item>
              <el-form-item label="投标总价(元)" style="margin-bottom: 30px">
                <el-input clearable filterable disabled type="number" style="width: 200px"
                          :placeholder="Number(tenderData.quantity * tenderData.unit).toFixed(5)"/>
              </el-form-item>
            </el-row>
            <el-row style="width: 100%">
              <el-form-item label="税率" style="margin-bottom: 30px" prop="rate">
                <el-input v-model="tenderData.rate" clearable filterable placeholder="请填写税率" type="number"
                          style="width: 200px">
                  <template #suffix>
                    <span>%</span>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="预计成本(元)" style="margin-bottom: 30px" prop="preCost">
                <el-input v-model="tenderData.preCost" clearable filterable placeholder="请填写预计成本" type="number"
                          style="width: 200px"/>
              </el-form-item>
              <el-form-item label="预计利润(元)" style="margin-bottom: 30px" prop="preProfit">
                <el-input v-model="tenderData.preProfit" clearable filterable placeholder="请填写预计利润"
                          type="number"
                          style="width: 200px"/>
              </el-form-item>
            </el-row>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <el-tabs v-model="activeTab" class="demand-tabs">
        <el-tab-pane label="需求产品" name="demand">
          <el-form>
            <el-table
                :border=true
                :stripe="true"
                :data="formData"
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
                  <el-form-item
                      prop="signature"
                      style="width: 100%;"
                  >
                    <el-select
                        v-model="formData[scope.$index].signature"
                        placeholder="请选择签署主体"
                        clearable
                        filterable
                    >
                      <el-option
                          v-for="item in firmOptionList"
                          :key="item.firmId"
                          :label="item.firmName"
                          :value="item.firmId"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                  prop="demandName"
                  label="产品名称"
                  min-width="150" le
              >
                <template v-slot:default="scope">
                  <el-form-item
                      prop="demandName"
                      style="width: 100%;"
                  >
                    <el-input
                        v-model="formData[scope.$index].demandName"
                    ></el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                  prop="category"
                  label="产品类别"
                  min-width="140"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      prop="category"
                      style="width: 100%;"
                  >
                    <el-select
                        v-model="formData[scope.$index].category"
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
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column
                  prop="rate"
                  label="税率"
                  min-width="100"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      prop="rate"
                      style="width: 100%;"
                  >
                    <el-input
                        v-model="formData[scope.$index].rate"
                        type="number"
                    >
                      <template #suffix>
                        <span>%</span>
                      </template>
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column
                  prop="amount"
                  label="数量"
                  min-width="120"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      prop="amount"
                      style="width: 100%;"
                  >
                    <el-input
                        v-model="formData[scope.$index].amount"
                        type="number"
                    ></el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                  prop="unit"
                  label="单价"
                  min-width="110"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      prop="unit"
                      style="width: 100%;"
                  >
                    <el-input
                        v-model="formData[scope.$index].unit"
                        type="number"
                    ></el-input>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column
                  label="总价"
                  min-width="120"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      style="width: 100%;"
                  >
                    <span>{{ Number(scope.row.unit) * Number(scope.row.amount) }}</span>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column
                  label="预计交付时间"
                  prop="preDeliverDate"
                  min-width="200"
                  style="height: 40px;"
              >
                <template v-slot:default="scope">
                  <el-form-item
                      style="width: 100%;"
                  >
                    <el-date-picker
                        type="date"
                        placeholder="请填写预计交付时间"
                        v-model="formData[scope.$index].preDeliverDate"
                        clearable
                        style="width: 250px"
                    />
                  </el-form-item>
                </template>
              </el-table-column>

            </el-table>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-col>
  </el-col>
</template>

<script setup lang="ts">

import {onMounted, ref} from "vue";
import {deleteDemand, getFirmList, listDemand, toContract, toTender} from "@/api/BusinessOpportApi";
import {saveDemandBatch} from "@/api/BusinessOpportApi";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {updateBusinessOpport} from "@/api/BusinessOpportApi";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleCategory, saveCategory} from "@/api/BusinessCategory";
import {confirmTransfer} from "@/api/TransferApi";

interface businessDemand {
  demandId: any;
  demandName: string;
  businessId: string;
  signature: any;
  category: any;
  rate: any;
  amount: any;
  unit: any;
  preDeliverDate: any;
}

interface tenderItem {
  opportId: string;
  tenderName: string;
  openingTime: any;
  product: string;
  quantity: number;
  unit: number;
  rate: number;
  preCost: number;
  preProfit: number;
  brief: string;
}

const props = defineProps<{
  selectData: any;
  selectManipulate: any;
}>();

const formRef = ref<InstanceType<typeof ElForm>>();
const activeTab = ref<string>("demand");
const _activeTab = ref<string>("detail");
const firmOptionList = ref<any>([])
const categoryOptionList = ref<any[]>([])
const tenderOption = ref<any>([{"label": "投标中", "value": 1}, {"label": "中标", "value": 2}, {
  "label": "废标",
  "value": 3
}])


const contractName = ref<string>('')
const rate = ref<number>(0)
const brief = ref<string>("")
const categoryForm = ref<string>('')

const emit = defineEmits(['close', 'getData'])

let formData = ref<businessDemand[]>([])

const tenderData = ref<tenderItem>({
  opportId: props.selectData.opportId,
  tenderName: '',
  openingTime: null,
  product: '',
  quantity: 0,
  unit: 0,
  rate: 0,
  preCost: 0,
  preProfit: 0,
  brief: ''
})

const formRules = ref({
  product: [
    {required: true, message: '投标产品不能为空', trigger: 'blur'}
  ],
  openingTime: [
    {required: true, message: '开标时间不能为空', trigger: 'blur'}
  ],
  quantity: [
    {required: true, message: '数量不能为空', trigger: 'blur'}
  ],
  unit: [
    {required: true, message: '单价不能为空', trigger: 'blur'}
  ],
  rate: [
    {required: true, message: '税率不能为空', trigger: 'blur'}
  ],
  preCost: [
    {required: true, message: '预计成本不能为空', trigger: 'blur'}
  ],
  preProfit: [
    {required: true, message: '预计利润不能为空', trigger: 'blur'}
  ]
});


function close() {
  ElMessageBox.confirm('是否取消添加?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    emit('close')
    formData.value = [{
      demandId: null,
      demandName: '',
      businessId: props.selectData.opportId,
      signature: null,
      category: null,
      rate: null,
      amount: null,
      unit: null,
      preDeliverDate: null,
    }]
  })
}


function addDemand() {
  formData.value.push({
    demandId: null,
    demandName: '',
    businessId: props.selectData.opportId,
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
    if (formData.value[index].demandId != null) {
      deleteDemand([formData.value[index].demandId]).then((res: any) => {
        ElMessage.success("删除成功！")
        formData.value.splice(index, 1);
        getData()
      })
    } else {
      formData.value.splice(index, 1);
    }
  })
}

function formatAmount(amount: any) {
  return (amount / 10000).toFixed(2) + '万元';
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

function submit() {
  let flag: boolean = true;
  
  // 检查合同收入税率
  if (props.selectManipulate.code == 1) {
    if (rate.value === null || rate.value === '') {
      ElMessage.warning("请填写合同税率！");
      return;
    }
    if (rate.value < 0 || rate.value > 100) {
      ElMessage.warning("请填写合理的合同税率（0-100之间）！");
      return;
    }
  }

  // 检查产品税率
  for (let i = 0; i < formData.value.length; i++) {
    const item = formData.value[i];
    // 检查税率是否在合理范围内
    if (item.rate !== null && (item.rate < 0 || item.rate > 100)) {
      ElMessage.warning("请填写合理的产品税率（0-100之间）！");
      return;
    }
    
    if (
        item.demandName === '' ||
        item.signature === null ||
        item.category === null ||
        item.rate === null ||
        item.amount === null ||
        item.unit === null ||
        item.preDeliverDate === null
    ) {
      flag = false;
    }
    if (item.preDeliverDate != null && item.preDeliverDate != "") {
      item.preDeliverDate = CommonUtil.transferUTCDate(item.preDeliverDate)
    }
  }
  if (flag) {
    if (formData.value.length == 0) {
      ElMessage.warning("至少添加一条需求产品！")
    } else {
      if (props.selectManipulate.code == 1) {
        //保存需求产品
        saveDemandBatch(formData.value).then((res) => {
          if (res.code == 200) {
            //生成合同
            let contractData = {
              "opportId": props.selectData.opportId,
              "contractName": contractName.value,
              "rate": rate.value,
              "brief": brief.value
            };
            toContract(contractData).then((res: any) => {
              if (res.code == 200) {
                ElMessage.success("创建成功！")
                emit('close')
                emit('getData')
              }
            })
          }
        })
      } else if (props.selectManipulate.code == 2) {
        formRef.value?.validate((valid: boolean) => {
          if (valid) {
            saveDemandBatch(formData.value).then((res) => {
              if (res.code == 200) {
                tenderData.value.tenderName = contractName.value
                tenderData.value.brief = brief.value
                toTender(tenderData.value).then((res: any) => {
                  if (res.code == 200) {
                    ElMessage.success("创建成功！")
                    emit('close')
                    emit('getData')
                  }
                })
              }
            })
          } else {
            ElMessage.warning("请填写投标信息！")
          }
        })
      }
    }
  } else {
    ElMessage.warning({
      message: '未填写完整产品信息！'
    })
  }
}


function getData() {
  getFirmList({}).then((res: any) => {
    if (res.code === 200) {
      firmOptionList.value = res.list;
    }
  })
  getSampleCategory({}).then((res: any) => {
    if (res.code === 200) {
      categoryOptionList.value = res.list;
    }
  })
  listDemand(props.selectData.opportId, {}).then((res: any) => {
    if (res.code == 200) {
      formData.value = res.page.list.map((res: any) => ({
        demandId: res.demandId,
        demandName: res.demandName,
        businessId: res.businessId,
        signature: res.signature.firmId,
        category: res.category.categoryId,
        rate: res.rate,
        amount: res.amount,
        unit: res.unit,
        preDeliverDate: res.preDeliverDate
      }))
    }
    console.log(JSON.stringify(formData.value))
  })
}

onMounted(() => {
  contractName.value = props.selectData.opportName;
  getData()
})

</script>

<style scoped lang="scss">

.container-conversion {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-y: scroll;

  .content-business-conversion {
    width: 100%;
    display: flex;
    flex-direction: column;

    .detail-tabs {
      display: flex;
      width: 100%;

      :deep(.el-tabs__content) {
        flex: 1;
        width: 100%;
        height: 100%;
      }
    }

    .demand-tabs {
      display: flex;
      width: 100%;

      :deep(.el-tabs__content) {
        flex: 1;
        width: 100%;
        height: 100%;
      }
    }

    .el-table {
      margin-top: 20px;
      --el-table-header-bg-color: rgba(235, 235, 235, 0.3);
    }

  }
}
</style>