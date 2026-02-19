<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business' }">PPL</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/approvalProgress' }">
          <div style="font-weight: bolder; color: #41b883">审批进度</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row style="width: 100%" justify="center">
      <el-card v-loading="loading" style="width: 95%;margin-top: 10px;">
        <el-row style="width: 100%" justify="space-between">
          <el-row style="width: 100%;padding-left: 10px">
            <span style="font-size: 15px;font-weight: bolder">{{ approveData.approveName }}</span>
          </el-row>
          <el-divider/>

          <el-descriptions style="width: 70%;padding-left: 10px">
            <el-descriptions-item label="创建用户">
              {{ approveData.createdUser ? approveData.createdUser.realName : '' }}
            </el-descriptions-item>
            <el-descriptions-item label="工号">{{ approveData.createdUser ? approveData.createdUser.username : '' }}
            </el-descriptions-item>
            <el-descriptions-item label="创建时间">
              {{ approveData.createdTime ? CommonUtil.formatUTCDateString(approveData.createdTime) : '' }}
            </el-descriptions-item>
            <el-descriptions-item label="类型">
              <el-tag v-if="approveData.type == 200011">商机转化合同</el-tag>
              <el-tag v-if="approveData.type == 200012">商机转化投标</el-tag>
            </el-descriptions-item>

            <el-descriptions-item label="备注">
              {{ approveData.approveContent ? approveData.approveContent : '' }}
            </el-descriptions-item>
          </el-descriptions>

          <el-row style="width: 100%" justify="center">
            <el-collapse style="width: 100%" v-model="activeCollapse">
              <el-collapse-item name="1">
                <template #title>
                  <CustomTitleWithoutBorder title="商机信息" color="" style="width: 100%"></CustomTitleWithoutBorder>
                </template>
                <el-row justify="center" align="middle">
                  <el-card style="width: 100%">
                    <el-descriptions :column="3" size="default" border>
                      <el-descriptions-item :span="3" label="商机名称">{{ form.opportName }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="业务线">{{ form.lob }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="产品类别">{{ form.category }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="产品/解决方案">{{ form.program }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="销售负责人">{{ form.manager }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="业主方">{{ form.supervisor }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="客户名称">
                        {{ form.customer ? form.customer.customerName : '' }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="客户方联系人">
                        {{ form.customer ? form.customer.contacts : '' }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="客户方联系人职位">
                        {{ form.customer ? form.customer.position : '' }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="客户方联系方式">
                        {{ form.customer ? form.customer.contactInformation : '' }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="合同金额(元)">{{ form.preSigningAmount }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="预计签约时间">
                        {{ CommonUtil.formatWithDateString(form.preSigningDate) }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="赢率">{{
                          convertToPercentage(form.rate)
                        }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="3" label="备注">{{ form.brief }}</el-descriptions-item>

                      <el-descriptions-item :span="1" label="合同收入(元)">
                        {{ form.income }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="合同利润(元)">
                        {{ form.profit }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="合同附加值(元)">
                        {{ form.addedValue }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="年内可消化收入(元)">
                        {{ form.availableIncomeAnnual }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="年内可消化收入对应利润(元)">{{ form.availableProfitAnnual }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="预计交付时间(起始时间)">
                        {{
                          CommonUtil.formatWithDateString(form.preDeliverStartDate) + '~' + CommonUtil.formatWithDateString(form.preDeliverEndDate)
                        }}
                      </el-descriptions-item>
                    </el-descriptions>
                  </el-card>
                </el-row>
              </el-collapse-item>
              <el-collapse-item name="2">
                <template #title>
                  <CustomTitleWithoutBorder title="需求产品" color="" style="width: 100%"></CustomTitleWithoutBorder>
                </template>
                <el-row justify="center" align="middle">
                  <el-card style="width: 100%">
                    <el-table :data="demandList">
                      <el-table-column label="签署主体">
                        <template #default="scope">
                          <span>{{ scope.row.signature.firmName }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="产品名称" prop="demandName">
                      </el-table-column>
                      <el-table-column label="产品类别">
                        <template #default="scope">
                          <span>{{ scope.row.category.categoryName }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="税率" prop="rate">
                        <template #default="scope">
                          <span>{{ convertToPercentage(scope.row.rate) }}</span>
                        </template>
                      </el-table-column>
                      <el-table-column label="数量" prop="amount">
                      </el-table-column>
                      <el-table-column label="单价(元)" prop="unit">
                      </el-table-column>
                      <el-table-column label="总价(元)" prop="unit">
                      </el-table-column>
                      <el-table-column label="预计交付时间">
                        <template #default="scope">
                          <span>{{ CommonUtil.formatWithDateString(scope.row.preDeliverDate) }}</span>
                        </template>
                      </el-table-column>
                    </el-table>
                  </el-card>
                </el-row>
              </el-collapse-item>
              <el-collapse-item name="3" v-if="approveData.type == 200012">
                <template #title>
                  <CustomTitleWithoutBorder title="投标信息" color="" style="width: 100%"></CustomTitleWithoutBorder>
                </template>
                <el-row justify="center" align="middle">
                  <el-card style="width: 100%">
                    <el-descriptions :column="3" size="default" border>
                      <el-descriptions-item :span="2" label="投标产品">{{ tenderData.productName }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="开标时间">
                        {{ CommonUtil.formatWithDateString(tenderData.openingTime) }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="投标数量">{{ tenderData.quantity }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="投标单价(元)">{{ tenderData.unit }}</el-descriptions-item>
                      <el-descriptions-item :span="1" label="投标总价(元)">{{
                          tenderData.quantity * tenderData.unit
                        }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="税率">
                        {{ convertToPercentage(tenderData.rate) }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="预计成本(元)">
                        {{ tenderData.preCost }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="1" label="预计利润(元)">
                        {{ tenderData.preProfit }}
                      </el-descriptions-item>
                    </el-descriptions>
                  </el-card>
                </el-row>
              </el-collapse-item>
              <el-collapse-item name="4">
                <template #title>
                  <CustomTitleWithoutBorder title="审批流程" color="" style="width: 100%">
                  </CustomTitleWithoutBorder>
                </template>
                <el-row style="width: 100%" justify="start">
                  <el-timeline style="width: 100%;margin-top: 10px">
                    <el-timeline-item
                        v-for="(item,index) in approveData.approveStep"
                        :key="index"
                        :icon="handleIcon(Number(item.status))"
                        type="primary"
                        :color="handleIconColor(Number(item.status))">
                      <el-col style="width: 100%;border: 1px solid #dad1d1;padding: 10px">
                        <el-row style="width: 100%" justify="space-between">
                          <span>{{ item.title }}</span>
                          <span style="font-size: 13px;color: #9d9d9d">{{
                              CommonUtil.formatUTCDateString(item.createdTime)
                            }}</span>
                        </el-row>
                        <el-row style="width: 100%;padding-left: 10px;margin-top: 10px" justify="space-between"
                                align="middle">
                          <el-row>
                            <span style="margin-right: 10px"> {{ item.approver.realName }}</span>
                            <el-tag v-if="item.status === 1" style="background-color: #49ebeb; color: white">已通过
                            </el-tag>
                            <el-tag v-if="item.status === 0" type="warning">待审批</el-tag>
                            <el-tag v-if="item.status === -1" type="danger">驳回</el-tag>
                          </el-row>
                          <el-row v-if="item.status == 0 && item.approver.userId == user.userId">
                            <el-button type="danger" size="small" @click="rejectApprove(item.stepId)">驳回</el-button>
                            <el-button type="success" size="small" @click="pass(item.stepId)">通过</el-button>
                          </el-row>
                          <el-row v-else>
                            <span style="margin-left: 100px"
                                  v-if="item.status === 1 || item.status === -1">审批意见：{{ item.result }}</span>
                          </el-row>
                        </el-row>
                      </el-col>
                    </el-timeline-item>
                  </el-timeline>
                </el-row>
              </el-collapse-item>
            </el-collapse>
          </el-row>

        </el-row>
      </el-card>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight, MoreFilled, Select, Close} from "@element-plus/icons-vue";
import {onMounted, onUnmounted, reactive, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {infoBusiness, listDemand, updateBusinessOpport} from "@/api/BusinessOpportApi";
import {ElMessage, ElMessageBox} from "element-plus";
import {confirm, reject, infoApprove} from "@/api/ApproveApi";
import CommonUtil from "../../utils/CommonUtil";
import CustomTitleWithoutBorder from "@/views/components/CustomTitleWithoutBorder.vue";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {infoBusinessTender} from "@/api/BusinessTenderApi";
import Decimal from "decimal.js";

const loading = ref<boolean>(false)
const user = ref(Storage.get(Constants.STORAGE_USER));
const $router = useRouter();
const $route = useRoute();
const businessId = ref("");
const active = ref(1)
const activeCollapse = ref(['4'])
const form = reactive<any>({
  opportId: '',
  lob: '',
  opportName: '',
  category: '',
  status: null,
  manager: '',
  supervisor: '',
  customer: null,
  program: '',
  preSigningAmount: '',
  preSigningDate: null,
  rate: 0,
  preDeliverStartDate: null,
  preDeliverEndDate: null,
  income: 0,
  profit: 0,
  addedValue: 0,
  availableIncomeAnnual: 0,
  availableProfitAnnual: 0,
  brief: ''
})

const approveData = reactive<any>({
  approveId: '',
  approveName: '',
  approveContent: '',
  quoteId: '',
  type: null,
  status: null,
  createdTime: null,
  createdUser: null,
  approveStep: []
})

const tenderData = reactive<any>({
  productName: '',
  openingTime: new Date(),
  quantity: 0,
  unit: 0,
  rate: 0,
  preCost: 0,
  preProfit: 0
})

const demandList = ref<any[]>([])

const formData = reactive<{
  extra: any[];
}>({
  extra: []
});

const handleIcon = (status: number) => {
  switch (status) {
    case 0:
      return MoreFilled;
    case 1:
      return Select;
    case -1:
      return Close;
  }
}

const handleIconColor = (status: number) => {
  switch (status) {
    case 0:
      return '#FFA07A';
    case 1:
      return '#00FFFF';
    case -1:
      return '#FF0000';
  }
}

function formatAmount(amount: any) {
  return (amount / 10000).toFixed(2);
}

function convertToPercentage(num: number) {
  return num + '%';
}

async function getData() {
  loading.value = true
  let tempData = {
    "extra": [{
      type: "equal",
      field: "quoteId",
      value: businessId.value,
    }]
  }
  await infoApprove(tempData).then((res: any) => {
    if (res.code == 200) {
      approveData.approveId = res.approve[0].approveId;
      approveData.approveName = res.approve[0].approveName;
      approveData.approveContent = res.approve[0].approveContent;
      approveData.quoteId = res.approve[0].quoteId;
      approveData.type = res.approve[0].type;
      approveData.status = res.approve[0].status;
      approveData.createdTime = res.approve[0].createdTime;
      approveData.createdUser = res.approve[0].createdUser;
      approveData.approveStep = res.approve[0].approveStep;

      if (res.approve[0].type == 200012) {
        if (res.approve[0].status == 0) {
          formData.extra.push({
            type: "equal",
            field: "opportId",
            value: approveData.quoteId,
          })
          formData.extra.push({
            type: "equal",
            field: "status",
            value: 0,
          })
        } else if (res.approve[0].status == -1) {
          formData.extra.push({
            type: "equal",
            field: "opportId",
            value: approveData.quoteId,
          })
          formData.extra.push({
            type: "equal",
            field: "status",
            value: 3,
          })
        }

        infoBusinessTender(formData).then((res: any) => {
          if (res.code == 200) {
            tenderData.productName = res.businessTender.product;
            tenderData.openingTime = res.businessTender.openingTime;
            tenderData.quantity = res.businessTender.quantity;
            tenderData.unit = res.businessTender.unit;
            tenderData.rate = res.businessTender.rate;
            tenderData.preCost = res.businessTender.preCost;
            tenderData.preProfit = res.businessTender.preProfit;
          }
        })

      }
    }
  })
  await infoBusiness(businessId.value).then((res) => {
    if (res.code == 200) {
      form.opportId = res.opport.opportId;
      form.lob = res.opport.lob.lobName;
      form.opportName = res.opport.opportName;
      form.category = res.opport.category.categoryName;
      form.status = res.opport.status;
      form.manager = res.opport.manager.realName;
      form.supervisor = res.opport.supervisor;
      form.customer = res.opport.customer;
      form.program = res.opport.program;
      form.preSigningAmount = res.opport.preSigningAmount;
      form.preSigningDate = res.opport.preSigningDate;
      form.rate = res.opport.rate;
      form.preDeliverStartDate = res.opport.preDeliverStartDate;
      form.preDeliverEndDate = res.opport.preDeliverEndDate;
      form.income = new Decimal(res.opport.income);
      form.profit = new Decimal(res.opport.profit);
      form.addedValue = new Decimal(res.opport.addedValue);
      form.availableIncomeAnnual = new Decimal(res.opport.availableIncomeAnnual);
      form.availableProfitAnnual = new Decimal(res.opport.availableProfitAnnual);
      form.brief = res.opport.brief;
    }
  })

  await listDemand(businessId.value, {}).then((res: any) => {
    if (res.code == 200) {
      demandList.value = res.page.list
    }
  })
  loading.value = false
}

function undo() {

}

function turnDown() {

}

function pass(stepId: any) {
  ElMessageBox.prompt('确认通过该审批?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确认',
    type: 'warning'
  }).then((val) => {
    confirm({
      stepId: stepId,
      result: val.value
    }).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("审批通过成功！")
        getData()
      }
    })
  })
}

function rejectApprove(stepId: any) {
  ElMessageBox.prompt('是否驳回该审批?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确认',
    type: 'warning'
  }).then((val) => {
    reject({
      stepId: stepId,
      result: val.value
    }).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("操作成功！")
        getData()
      }
    })
  })
}

onMounted(() => {
  businessId.value = $router.currentRoute.value.params.businessId as string;
  getData()
})

onUnmounted(() => {

});

watch(() => $route.path, () => {
  businessId.value = $router.currentRoute.value.params.businessId as string;
  getData();
})


</script>


<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
  }

}
</style>