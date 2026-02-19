<template>
  <div class="container-business-contract-detail">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business#contract' }">
          合同列表
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="$route.fullPath">
          <div style="font-weight: bolder; color: #41b883">合同详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-business-contract-detail" style="width: 100%; flex: 1; overflow-y: scroll">
      <CustomTitle title="基本信息"></CustomTitle>
      <el-card style="width: 100%;">
        <BusinessContractInfo :contract="contract" :show="true" size="normal"  @update="getData"></BusinessContractInfo>
      </el-card>
      <CustomTitle title="合同预测"></CustomTitle>
      <el-row style="width: 100%; height: 600px; justify-content: space-between">
        <transition tag="div" name="expand-transition">
          <div class="card-forecasts"
               :style="{width: expand_forecast ? 0 : 'calc(50% - 10px)', height: '100%'}">
            <el-card style="width: 100%; height: 100%">
              <BusinessForecastTrender ref="forecastTrender" :contract="contract"></BusinessForecastTrender>
            </el-card>
          </div>
        </transition>
        <transition name="expand-transition">
          <div class="card-forecasts"
               :style="{width: expand_forecast ? '100%' : 'calc(50% - 10px)', height: '100%'}">
            <el-card style="width: 100%; height: 100%; position: relative">
              <el-icon v-if="expand_forecast" class="expand-forecast-icon" @click="expand_forecast = false"
                       style="position: absolute; top: 50%; left: 0">
                <DArrowRight/>
              </el-icon>
              <el-icon v-else class="expand-forecast-icon" @click="expand_forecast = true"
                       style="position: absolute; top: 50%; left: 0">
                <DArrowLeft/>
              </el-icon>
              <BusinessForecastList ref="forecastList" :contract="contract"
                                    @update="forecastUpdate"></BusinessForecastList>
            </el-card>
          </div>
        </transition>
      </el-row>
      <CustomTitle title="历史信息"></CustomTitle>
      <el-row style="width: 100%; justify-content: center">
        <el-steps
            class="mb-4"
            :space="contract.origin === 1 ? 400 : 300"
            :active="1"
            finish-status="success"
            align-center
            style="width: 100%; display: flex; flex-direction: row; justify-content: center"
        >
          <el-step :title="`商机: ${contract.opport ? contract.opport.opportName : ''}`" status="finish">
            <template #icon>
              <el-image :src="assets.ic_business_opport" alt=""></el-image>
            </template>
            <template #title>
              <span style="font-size: 18px; font-weight: bolder; color: #81c1bd">{{
                  `商机: ${contract.opport ? contract.opport.opportName : ''}`
                }}</span>
            </template>
            <template #description>
              <span style="color: #5d5d5d">{{
                  contract.opport ? `${contract.opport.createdUser}于${CommonUtil.formatUTCDateString(contract.opport.createdTime).slice(0, -3)}创建` : ''
                }}</span>
            </template>
          </el-step>
          <el-step title="审批" status="finish">
            <template #icon>
              <el-image :src="assets.ic_approve"></el-image>
            </template>
            <template #title>
              <span v-if="contract.origin === 1" style="font-size: 18px; font-weight: bolder; color: #eeca40">审批: 商机转化合同</span>
              <span v-else-if="contract.origin === 2" style="font-size: 18px; font-weight: bolder; color: #eeca40">审批: 商机转化投标</span>
            </template>
          </el-step>
          <el-step v-if="contract.origin === 2" title="投标" status="finish">
            <template #icon>
              <el-image :src="assets.ic_business_tender"></el-image>
            </template>
            <template #title>
              <span style="font-size: 18px; font-weight: bolder; color: #0E87F7">投标</span>
            </template>
            <template #description>
              <span style="color: #5d5d5d">{{
                  contract.tender ? `${contract.tender.createdUser}于${CommonUtil.formatUTCDateString(contract.tender.createdTime).slice(0, -3)}创建` : ''
                }}</span>
            </template>
          </el-step>
          <el-step title="转为合同" status="finish">
            <template #icon>
              <el-image :src="assets.ic_business_contract"></el-image>
            </template>
            <template #title>
              <span style="font-size: 18px; font-weight: bolder; color: #96d37a">转为合同</span>
            </template>
          </el-step>
        </el-steps>
      </el-row>
      <el-row :gutter="20" style="width: 100%; margin-top: 8px">
        <el-col :span="12" style="height: 100%">
          <el-card style="width: 100%; height: 100%">
            <el-row style="width: 100%; justify-content: center">
              <span style="text-align: center; font-size: 18px; font-weight: bolder">商机信息</span>
            </el-row>
            <el-descriptions
                v-if="contract.opport && contract.opport.opportId"
                :column="4"
                size="default"
                border
                style="width: 100%;"
            >
              <el-descriptions-item :span="4" label="商机">{{ contract.opport.opportName }}</el-descriptions-item>
              <el-descriptions-item :span="4" label="赢率">
                <el-tag size="small">{{ contract.opport.rate }} %</el-tag>
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计签约时间">
                {{ CommonUtil.formatWithDateString(contract.opport.preSigningDate) }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计签约额">
                {{ contract.opport.preSigningAmount }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计交付开始时间">
                {{ CommonUtil.formatWithDateString(contract.opport.preDeliverStartDate) }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计交付完成时间">
                {{ CommonUtil.formatWithDateString(contract.opport.preDeliverEndDate) }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="合同收入">
                {{ contract.opport.income }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="合同利润">
                {{ contract.opport.profit }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="合同附加值">
                {{ contract.opport.addedValue }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="年内可消化收入">
                {{ contract.opport.availableIncomeAnnual }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="年内可消化收入对应利润(万元)">
                {{ contract.opport.availableProfitAnnual }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="商机状态">
                <el-tag v-if="contract.opport.status === 1" style="background-color: #7db2ff; color: white;width: 60px">
                  正常
                </el-tag>
                <el-tag v-if="contract.opport.status === 2" style="width: 60px;background-color: #fffc86; color: black">
                  审批中
                </el-tag>
                <el-tag v-if="contract.opport.status === 3"
                        style="width: 60px; background-color: #4def81; color: #4e4c4c">
                  已转为合同
                </el-tag>
                <el-tag v-if="contract.opport.status === 4"
                        style="width: 60px;background-color: #1fe1d8; color: #4e4c4c">
                  已转为投标
                </el-tag>
                <el-tag v-if="contract.opport.status === -1"
                        style="width: 60px;background-color: #ff6e6e; color: white">
                  废弃
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="备注">
                {{ contract.opport.brief }}
              </el-descriptions-item>
            </el-descriptions>
            <el-empty v-else></el-empty>
          </el-card>
        </el-col>
        <el-col :span="12" style="height: 100%">
          <el-card style="width: 100%; height: 100%">
            <el-row style="width: 100%; justify-content: center">
              <span style="text-align: center; font-size: 18px; font-weight: bolder">投标信息</span>
            </el-row>
            <el-descriptions v-if="contract.tender && contract.tender.tenderId"
                             :column="4"
                             size="default"
                             border
                             style="width: 100%;">
              <el-descriptions-item :span="4" label="投标">{{ contract.tender.tenderName }}</el-descriptions-item>
              <el-descriptions-item :span="4" label="开标时间">
                {{ CommonUtil.formatUTCDateString(contract.tender.openingTime).slice(0, -9) }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="投标产品">
                {{ contract.tender.product }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="数量">
                {{ contract.tender.quantity }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="单价">
                {{ contract.tender.unit }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="总价">
                {{ (contract.tender.unit ?? 0) * (contract.tender.quantity ?? 0) }}
              </el-descriptions-item>
              <el-descriptions-item :span="4" label="税率">
                <el-tag size="small">{{ contract.tender.rate }}%</el-tag>
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计成本(元)">
                {{ contract.tender.preCost }}
              </el-descriptions-item>
              <el-descriptions-item :span="2" label="预计利润(元)">
                {{ contract.tender.preProfit }}
              </el-descriptions-item>
              <el-descriptions-item :span="4" label="投标状态">
                <el-tag v-if="contract.tender.status ==1" type="warning">投标中</el-tag>
                <el-tag v-if="contract.tender.status ==2" type="success">中标</el-tag>
                <el-tag v-if="contract.tender.status ==-1" type="danger">废标</el-tag>
              </el-descriptions-item>
              <el-descriptions-item :span="4" label="备注">
                {{ contract.tender.brief }}
              </el-descriptions-item>
              <el-descriptions-item :span="4" label="投标复盘">
                {{ contract.tender.reexamine }}
              </el-descriptions-item>

            </el-descriptions>
            <el-empty v-else></el-empty>
          </el-card>
        </el-col>
      </el-row>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import BusinessContractInfo from "@/views/commercial/components/BusinessContractInfo.vue";
import {onMounted, reactive, ref} from "vue";
import {infoContracts} from "@/api/BusinessContractApi";
import {useRoute, useRouter} from "vue-router";
import {ArrowRight, DArrowLeft, DArrowRight} from "@element-plus/icons-vue";
import BusinessForecastTrender from "@/views/commercial/components/BusinessForecastTrender.vue";
import BusinessForecastList from "@/views/commercial/components/BusinessForecastList.vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {assets} from "@/utils/Constants";
import BusinessDetail from "@/views/commercial/components/BusinessOpportInfo.vue";
import CommonUtil from "@/utils/CommonUtil";

const $router = useRouter()
const $route = useRoute()

const forecastTrender = ref()
const forecastList = ref()
const expand_forecast = ref<boolean>(false)

const contract = reactive<{
  contractId: string;
  contractName: string;
  origin: number;
  lob: {
    lobId: string;
    lobName: string;
  },
  manager: {
    userId: string;
    username: string;
    realName: string;
  },
  customer: {
    customerId: string;
    customerName: string;
  },
  category: {
    categoryId: string;
    categoryName: string;
  },
  opport: any | null;
  tender: any | null;
}>({
  contractId: $route.params.contractId as string,
  contractName: '',
  origin: 0,
  lob: {
    lobId: '',
    lobName: '',
  },
  manager: {
    userId: '',
    username: '',
    realName: ''
  },
  customer: {
    customerId: '',
    customerName: '',
  },
  category: {
    categoryId: '',
    categoryName: ''
  },
  opport: null,
  tender: null
})

const forecastUpdate = () => {
  forecastTrender.value.getData()
}

function getData() {
  infoContracts($route.params.contractId as string).then((res: any) => {
    if (res.code === 200) {
      Object.assign(contract, res.contract)
    }
  })
}

onMounted(() => {
  getData()
})
</script>

<style scoped lang="scss">
$shake-distance: 10px; // 定义晃动距离
$shake-duration: 0.5s; // 定义晃动速度

.container-business-contract-detail {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding-left: 12px;
  padding-right: 12px;
  padding-bottom: 12px;


  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;
  }

  .content-business-contract-detail {
    :deep(.el-card__body) {
      width: 100%;
      height: 100%;
    }

    &::-webkit-scrollbar {
      width: 10px;
    }

    &::-webkit-scrollbar-track {
      background: #f5f5f5;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #888;
      border-radius: 10px;
      border: 2px solid #f5f5f5;
    }

    &::-webkit-scrollbar-thumb:hover {
      background-color: #555;
    }

    .card-forecasts {
      transition: width 1s ease;

      &.expand-transition-enter-active,
      &.expand-transition-leave-active {
        transition: all 1s ease;
      }
    }

    .expand-forecast-icon {
      animation: shake $shake-duration infinite alternate ease-in-out;
    }

    @keyframes shake {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX($shake-distance); // 使用变量控制晃动距离
      }
    }
  }
}
</style>