<template>
  <div class="container-business-opport">
    <div v-if="!showHistory" style="height: 100%">
      <el-col class="content-business-opport">
        <el-row style="width:100%;display: flex; justify-content: space-between; align-items: center">
          <el-row>
            <el-form-item>
              <el-select style="width: 250px" clearable filterable placeholder="请选择业务线"
                         v-model="selectLob" @change="handleLobChange">
                <el-option
                    v-for="item in lobOptions"
                    :key="item.lobId"
                    :label="item.lobName"
                    :value="item.lobId"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item style="margin-left:20px">
              <el-input
                  v-model="searchName"
                  placeholder="请输入商机名称"
                  clearable
                  @clear="clearSearch"
                  style="width: 220px"
              ></el-input>
            </el-form-item>
            <el-form-item>
              <el-button
                  type="primary"
                  icon="Search"
                  @click="getData()"
                  style="
                display: flex;
                justify-content: center;
                align-items: center;
                margin-left: 10px;
              "
              >搜索
              </el-button>
            </el-form-item>
          </el-row>
          <el-form-item>
            <el-date-picker
                v-model="selectMonths"
                clearable
                type="months"
                placeholder="Pick one or more months"
                style="margin-right: 20px"
                @change="handleDateChange"
                @clear="handleClearDate"
            />
            <el-button type="primary" icon="Plus" @click="toAdd"
            >添加商机/项目
            </el-button>
          </el-form-item>
        </el-row>
        <!--      <div class="demo-collapse">-->
        <!--        <el-collapse>-->
        <!--          <el-collapse-item title="筛选商机合计(万元)" name="1">-->
        <!--            <el-row>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="合同金额" :value="Number(formatAmount(totalPreSigningAmount))" :precision="2"/>-->
        <!--              </el-col>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="合同附加值" :value="Number(formatAmount(totalContractAddedValue))" :precision="2"/>-->
        <!--              </el-col>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="合同收入" :value="Number(formatAmount(totalContractIncome))" :precision="2"/>-->
        <!--              </el-col>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="年内可消化收入" :value="Number(formatAmount(totalDigestedIncomeYearly))"-->
        <!--                              :precision="2"/>-->
        <!--              </el-col>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="合同利润" :value="Number(formatAmount(totalContractProfit))" :precision="2"/>-->
        <!--              </el-col>-->
        <!--              <el-col :span="4">-->
        <!--                <el-statistic title="年内可消化收入对应利润" :value="Number(formatAmount(totalDigestedProfitYearly))"-->
        <!--                              :precision="2"/>-->
        <!--              </el-col>-->
        <!--            </el-row>-->
        <!--          </el-collapse-item>-->
        <!--        </el-collapse>-->
        <!--      </div>-->

        <!-- 表格组件 -->
        <el-table
            :data="pageInfo.list"
            highlight-current-row
            v-loading="loading"
            :border="true"
            element-loading-text="拼命加载中"
            style="width: 100%; flex: 1; margin-top: 10px"
            :stripe="true"
            table-layout="fixed"
            :header-cell-style="headerStyle"
            :scrollbar-always-on="true"
            :cell-border="true"
            @cell-click="handleClick"
            :cell-style="columnStyle"
        >

          <el-table-column
              align="center"
              prop="contractName"
              label="商机名称"
              width="140"
          >
            <template #default="scope">
              <el-popover
                  :width="400"
                  :disabled="columnShow"
                  popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;"
              >
                <template #reference>
                  <span>{{ scope.row.contractName }}</span>
                </template>
                <template #default>
                  <div style="width: 100%">
                    <el-descriptions
                        :column="4"
                        size="small"
                        border
                        style="width: 100%;"
                    >
                      <el-descriptions-item :span="4" label="商机">{{ scope.row.contractName }}</el-descriptions-item>
                      <el-descriptions-item :span="2" label="销售工号">{{
                          scope.row.manager?.username
                        }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="2" label="销售姓名">{{
                          scope.row.manager?.realName
                        }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="2" label="业主方">{{ scope.row.supervisor }}</el-descriptions-item>
                      <el-descriptions-item :span="2" label="客户">{{
                          scope.row.customer?.customerName
                        }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="4"
                                            :label="`项目进展${scope.row.progress ? CommonUtil.formatUTCDateString(scope.row.progress.createdTime).slice(0, -9) : ''}`">
                        <el-text :line-clamp="3" truncated
                                 style="width: 100%; white-space: normal; word-break: break-word">
                          {{ scope.row.progress ? scope.row.progress.progress : '' }}
                        </el-text>
                      </el-descriptions-item>
                      <el-descriptions-item :span="4" label="赢率">
                        <el-tag size="small">{{ scope.row.rate }} %</el-tag>
                      </el-descriptions-item>
                      <el-descriptions-item :span="2" label="预计交付时间">
                        {{ CommonUtil.formatWithDateString(scope.row.deliverStartDate) }}
                      </el-descriptions-item>
                      <el-descriptions-item :span="2" label="预计签约时间">
                        {{ CommonUtil.formatWithDateString(scope.row.signingDate) }}
                      </el-descriptions-item>
                    </el-descriptions>
                  </div>
                </template>
              </el-popover>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="rate"
              label="赢率"
              min-width="70"
          >
            <template #header>
              <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                <span>赢率</span>
                <el-icon v-if="!columnShow" @click="expandColumn" style="position: absolute; width: 12px; right: 0;">
                  <CaretLeft/>
                </el-icon>
              </el-row>
            </template>
            <template #default="scope">
              <span>{{ scope.row.rate }}%</span>
            </template>
          </el-table-column>

          <el-table-column
              id="column-hide-able"
              v-if="columnShow"
              align="center"
              prop="manager"
              label="销售负责人"
              min-width="90"
          >
            <template #header>
              <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                <el-icon v-if="columnShow" @click="expandColumn" style="position: absolute; width: 12px; left: 0;">
                  <CaretRight/>
                </el-icon>

                <span>销售负责人</span>
              </el-row>
            </template>
            <template #default="scope">
              <span>{{ scope.row.manager.realName }}</span>
            </template>
          </el-table-column>

          <el-table-column
              v-if="columnShow"
              align="center"
              prop="supervisor"
              label="业主方"
              min-width="100"
          >
          </el-table-column>

          <el-table-column
              v-if="columnShow"
              align="center"
              prop="customer"
              label="客户名称"
              min-width="100"
          >
            <template #default="scope">
              <span>{{ scope.row.customer.customerName }}</span>
            </template>
          </el-table-column>

          <el-table-column
              v-if="columnShow"
              align="center"
              prop="type"
              label="合同类型"
              min-width="150"
          >
            <template #default="scope">
              <span>{{ scope.row.type }}</span>
            </template>
          </el-table-column>

          <el-table-column
              v-if="columnShow"
              align="center"
              prop="program"
              label="产品/解决方案"
              min-width="120"
          >
          </el-table-column>

          <el-table-column
              v-if="columnShow"
              align="center"
              prop="signingDate"
              label="预计签约时间"
              min-width="120"
          >
            <template #header>
              <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                <span>预计签约时间</span>
                <el-icon v-if="columnShow" @click="expandColumn" style="position: absolute; width: 12px; right: 0;">
                  <CaretLeft/>
                </el-icon>
              </el-row>
            </template>
            <template #default="scope">
              <span>{{ CommonUtil.formatWithDateString(scope.row.signingDate) }}</span>
            </template>
          </el-table-column>


          <el-table-column
              v-if="columnShow"
              prop="deliverStartDate"
              align="center"
              label="预计交付时间"
              min-width="200"
          >
            <template #default="scope">
              <el-row style="width: 100%" justify="center">
                <div>{{ CommonUtil.formatWithDateString(scope.row.deliverStartDate) }}</div>
                <div>~</div>
                <div>{{ CommonUtil.formatWithDateString(scope.row.deliverEndDate) }}</div>
              </el-row>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="projectProgress"
              label="本周项目进展"
              min-width="200"
          >
            <template #header>
              <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                <span>本周项目进展</span>
                <el-icon v-if="!columnShow" @click="expandColumn" style="position: absolute; width: 12px; left: 0;">
                  <CaretRight/>
                </el-icon>
              </el-row>
            </template>
            <template #default="scope">
              <div style="width: 100%;display: flex;flex-direction: column;align-items: center"
                   v-if="scope.row.progress">
                <el-row style="width: 100%" justify="start">{{
                    scope.row.progress.createdTime ? CommonUtil.transferUTCDate(scope.row.progress.createdTime).toLocaleDateString() : ''
                  }}
                </el-row>
                <el-text style="font-size: 13px; white-space: pre-line; text-align: start; width: 100%">
                  {{ scope.row.progress.progress ?? '' }}
                </el-text>
              </div>
              <span v-else>无</span>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="amount"
              label="合同金额(万元)"
              width="150"
          >
            <template #header>
              <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                <el-statistic title="合同金额(万元)" :value="formatAmount(totalPreSigningAmount)" :precision="2"/>
              </el-row>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.amount) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="income"
              label="合同收入(万元)"
              min-width="128"
          >
            <template #header>
              <el-statistic title="合同收入(万元)" :value="formatAmount(totalContractIncome)" :precision="2"/>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.income) }}</span>
              </div>
            </template>
          </el-table-column>


          <el-table-column
              align="center"
              prop="addedValue"
              label="合同附加值(万元)"
              min-width="128"
          >
            <template #header>
              <el-statistic title="合同附加值(万元)" :value="formatAmount(totalContractAddedValue)"
                            :precision="2"/>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.addedValue) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="profit"
              label="合同利润(万元)"
              min-width="128"
          >
            <template #header>
              <el-statistic title="合同利润(万元)" :value="formatAmount(totalContractProfit)" :precision="2"/>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.profit) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="availableIncomeAnnual"
              label="年内可消化收入(万元)"
              min-width="128"
          >
            <template #header>
              <el-statistic title="年内可消化收入(万元)" :value="formatAmount(totalDigestedIncomeYearly)"
                            :precision="2"/>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.availableIncomeAnnual) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              prop="availableProfitAnnual"
              label="年内可消化收入对应利润(万元)"
              min-width="180"
          >
            <template #header>
              <el-statistic title="年内可消化收入对应利润(万元)" :value="formatAmount(totalDigestedProfitYearly)"
                            :precision="2"/>
            </template>
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <span>{{ formatAmount(scope.row.availableProfitAnnual) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              align="center"
              label="状态"
              min-width="80"
              fixed="right"
              width="80"
          >
            <template #default="scope">
              <div style="width: 100%;height: 100%">
                <el-tag v-if="scope.row.status === 1" style="background-color: #7db2ff; color: white;width: 60px">正常
                </el-tag>
                <el-tag v-if="scope.row.status === 2" style="width: 60px;background-color: #fffc86; color: black">
                  审批中
                </el-tag>
                <el-tag v-if="scope.row.status === -1" style="width: 60px;background-color: #ff6e6e; color: white">
                  废弃
                </el-tag>
                <el-tag v-if="scope.row.status === 5" type="danger">
                  驳回
                </el-tag>
              </div>
            </template>
          </el-table-column>

          <el-table-column align="center" label="操作" min-width="100" fixed="right">
            <template #default="scope">
              <el-row style="align-items: center;width: 100%" justify="center">
                <el-button type="primary" size="small" link @click="showDetail(scope.row)">
                  详情
                </el-button>
                <el-dropdown 
                  @command="(command: number) => handleOperation(command, scope.row)"
                  style="margin-left: 10px"
                  v-if="scope.row.status !== -1"
                >
                  <template v-slot:default>
                    <el-button type="primary" size="small" link>
                      申请
                    </el-button>
                  </template>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item :command="1" v-if="scope.row.status === 1 || scope.row.status === 5">生成合同
                      </el-dropdown-item>
                      <el-dropdown-item :command="2" v-if="scope.row.status === 1 || scope.row.status === 5">生成投标
                      </el-dropdown-item>
                      <el-dropdown-item :command="3" v-if="scope.row.status != 1">审批流程
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </el-row>
            </template>
          </el-table-column>


        </el-table>

        <!-- 分页组件 -->
        <el-row class="pagination-container">
          <el-pagination
              :current-page="form.page"
              :page-size="form.limit"
              :page-sizes="pageSizes"
              :total="pageInfo.totalCount"
              size="small"
              layout="total, sizes, prev, pager, next, jumper"
              @current-change="handleCurrentChange"
              @size-change="handleSizeChange"
          />
        </el-row>
      </el-col>
    </div>
    <div v-else>
      <BussinessOpportSnap
          :opportId="selectData.opportId"
          @backToList="backToList()"/>
    </div>

    <el-dialog v-model="dialogVisible" style="width: 80%; height: 70%" destroy-on-close :show-close="false"
               :before-close="handleDemandClose">
      <BusinessConversion @close="closeDemandDialog()"
                          @getData="getData()"
                          :select-data="selectData" :select-manipulate="selectManipulate"></BusinessConversion>
    </el-dialog>

    <el-dialog v-model="progressVisible" style="width: 60%; height: 70%"
               destroy-on-close
               :show-close="false"
               :before-close="handleProgressClose">
      <BusinessProgress @close="closeProgressDialog()"
                        @getData="getData()"
                        :business="selectData"></BusinessProgress>
    </el-dialog>

    <el-dialog class="dialog-detail" v-model="detailVisible"
               destroy-on-close
               :show-close="false"
               :before-close="handleDetailClose"
               style="width: 75%; height: 70%;">
      <template v-slot:default>
        <BusinessOpportInfo @close="closeDetailDialog()"
                            @getData="getData()"
                            :opportId="selectData.opportId"
                            @listHistory="listHistory()"
        ></BusinessOpportInfo>
      </template>

    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {onUnmounted, reactive, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {ElButton, ElInput} from "element-plus";
import {listBusinessOpport} from "@/api/BusinessOpportApi";
import BusinessConversion from "@/views/commercial/components/BusinessConversion.vue";
import CommonUtil from "../../utils/CommonUtil";
import BusinessForecast from "@/views/commercial/components/BusinessForecastList.vue";
import BusinessProgress from "@/views/commercial/components/BusinessProgress.vue";
import BusinessOpportInfo from "@/views/commercial/components/BusinessOpportInfo.vue";
import {getDeptByType} from "@/api/DeptApi";
import {CaretLeft, CaretRight} from "@element-plus/icons-vue";
import BussinessOpportSnap from "@/views/commercial/components/BussinessOpportSnap.vue";
import {listOpportunity} from "@/api/business/ContractApi";
import Decimal from "decimal.js";
import {types} from "sass";
import Number = types.Number;

const props = defineProps<{
  activeTab: string;
}>();

const manipulateList = [{"code": 1, message: "生成合同"}, {"code": 2, message: "生成投标"}]
const loading = ref<boolean>(true)
const searchName = ref("")
const dialogVisible = ref<boolean>(false)
const forecastVisible = ref<boolean>(false)
const progressVisible = ref<boolean>(false)
const detailVisible = ref<boolean>(false)
const selectData = ref<any>(null)
const selectManipulate = ref<any>({})
const selectLob = ref<any>(null)
const selectMonths = ref<any[]>([])

const totalPreSigningAmount = ref<Decimal>(new Decimal(0))
const totalContractAddedValue = ref<Decimal>(new Decimal(0))
const totalContractIncome = ref<Decimal>(new Decimal(0))
const totalDigestedIncomeYearly = ref<Decimal>(new Decimal(0))
const totalContractProfit = ref<Decimal>(new Decimal(0))
const totalDigestedProfitYearly = ref<Decimal>(new Decimal(0))

const columnShow = ref<boolean>(true)

const showHistory = ref<boolean>(false)

const lobOptions = ref<
    {
      lobId: string;
      lobName: string;
    }[]
>([]);


const generateContracts = (value: any) => {
  selectManipulate.value = manipulateList[0]
  selectData.value = value;
  dialogVisible.value = true;
}

const generatingBids = (value: any) => {
  selectManipulate.value = manipulateList[1]
  selectData.value = value;
  dialogVisible.value = true;
}


const toAdd = () => {
  $router.push("/home/commercial/businessAdd");
}

const $router = useRouter();
const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
  dates_sign: any[]
}>({
  page: 1,
  limit: 10,
  extra: [],
  dates_sign: []
});


const pageSizes = ref([10, 20, 30, 40, 50]);


const clearSearch = () => {
  searchName.value = "";
}

const handleDateChange = () => {
  getData()
}

const handleClearDate = () => {
  selectMonths.value = [];
  getData()
}

const handleClick = (row: any, column: any) => {
  switch (column.property) {
    case 'projectProgress':
      selectData.value = row;
      progressVisible.value = true;
      break;
  }
}

const columnStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  switch (data.column.property) {
    case 'preSigningAmount' :
    case 'addedValue' :
    case 'income':
    case 'profit':
    case 'availableIncomeAnnual' :
    case 'availableProfitAnnual':
      return {background: '#EDF8F8'}
    case 'projectProgress':
      return {background: '#E2FAD6'}
  }

}

const headerStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  switch (data.column.property) {
    case 'preSigningAmount' :
    case 'addedValue' :
    case 'income':
    case 'profit':
    case 'availableIncomeAnnual' :
    case 'availableProfitAnnual':
      return {background: '#66b2b2', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
    case 'projectProgress':
      return {background: '#9ecb70', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
    default:
      return {background: '#dfdfdf', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
  }
}


function handleProgressClose() {
  closeProgressDialog()
  getData()
}

function handleDetailClose() {
  closeDetailDialog()
  getData()
}

function handleForecastClose() {
  closeForecastDialog()
  getData()
}

function handleDemandClose() {
  closeDemandDialog()
  getData()
}


function handleLobChange() {
  getData()
}

function expandColumn() {
  columnShow.value = !columnShow.value
}

function showDetail(data: any) {
  selectData.value = data;
  detailVisible.value = true;
}

function listHistory(){
  detailVisible.value = false;
  showHistory.value = true;
}

function backToList(){
  showHistory.value = false;
}

function handleOperation(command: number, data: any) {
  switch (command) {
    case 1:
      generateContracts(data);
      break;
    case 2:
      generatingBids(data);
      break;
    case 3:
      $router.push(`/home/commercial/businessApproval/${data.opportId}`)
      break;
  }
}

function formatAmount(amount: Decimal) {
  return (amount.div(new Decimal(10000))).toFixed(2);
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function closeDemandDialog() {
  dialogVisible.value = false
}

function closeForecastDialog() {
  forecastVisible.value = false
}

function closeProgressDialog() {
  progressVisible.value = false
}

function closeDetailDialog() {
  detailVisible.value = false
}

function initData() {
  getDeptByType(3).then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list.map((val: any) => ({
        lobId: val.deptId,
        lobName: val.deptName
      }));
    }
  })
}


function getData() {
  loading.value = false;
  totalPreSigningAmount.value = new Decimal(0);
  totalContractAddedValue.value = new Decimal(0);
  totalContractIncome.value = new Decimal(0);
  totalDigestedIncomeYearly.value = new Decimal(0);
  totalContractProfit.value = new Decimal(0);
  totalDigestedProfitYearly.value = new Decimal(0);
  form.extra = [{
    type: "in",
    field: "status",
    value: ["OPPORTUNITY"]
  }]
  form.dates_sign = []
  if (searchName.value != "") {
    form.extra.push({
      type: "like",
      field: "opportName",
      value: searchName.value,
    });
  }
  if (selectLob.value != null && selectLob.value != "") {
    form.extra.push({
      type: "equal",
      field: "lobId",
      value: selectLob.value,
    });
  }
  if (selectMonths.value != null && selectMonths.value.length != 0) {
    form.dates_sign = selectMonths.value.map((item: any) => {
      const date = new Date(item);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      return {
        year: year,
        month: month
      };
    });
  }

  listOpportunity(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;


      pageInfo.list = res.page.list.map((val: any) => {
      const temp: any = {
        contractId: val.contractId,
        contractName: val.contractName,
        lob: val.lob,
        manager: val.manager,
        supervisor: val.supervisor,
        customer: val.customer,
        type: val.type,
        program: val.program,
        rate: val.rate,
        signingDate: new Date(val.signingDate),
        deliverStartDate: new Date(val.deliverStartDate),
        deliverEndDate: new Date(val.deliverEndDate),
        amount: new Decimal(val.amount ?? 0),
        taxrate: new Decimal(val.taxrate ?? 0),
        availableIncomeAnnual: new Decimal(val.availableIncomeAnnual ?? 0),
        availableProfitAnnual: new Decimal(val.availableProfitAnnual ?? 0),
        outsourceCost: new Decimal(val.outsourceCost ?? 0),
        laborCost: new Decimal(val.laborCost ?? 0),
        otherCost: new Decimal(val.otherCost ?? 0),
        status: val.status,
        forecasts: val.forecasts,
        brief: val.brief,
      }
      temp.income = temp.amount.div(temp.taxrate.plus(new Decimal(1)))
        temp.addedValue =  temp.income.minus(temp.outsourceCost)
        temp.profit = temp.addedValue.minus(temp.laborCost)
        return temp
      });
      pageInfo.list.forEach((receipt: any) => {
        totalPreSigningAmount.value = receipt.amount.add(totalPreSigningAmount.value);
        totalContractAddedValue.value = receipt.addedValue.add(totalContractAddedValue.value);
        totalContractIncome.value = receipt.income.add(totalContractIncome.value);
        totalContractProfit.value = receipt.profit.add(totalContractProfit.value);
        totalDigestedIncomeYearly.value = receipt.availableIncomeAnnual.add(totalDigestedIncomeYearly.value)
        totalDigestedProfitYearly.value = receipt.availableProfitAnnual.add(totalDigestedProfitYearly.value)
      });
    }
    loading.value = false;
  })
}


watch([() => props.activeTab, () => props.activeTab], () => {
  if (props.activeTab == 'opport') {
    initData()
    getData()
  } else {
  }
}, {
  immediate: true
})

onUnmounted(() => {
});
</script>

<style scoped lang="scss">

.container-business-opport {
  width: 100%;
  height: 100%;

  .content-business-opport {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    :deep(.el-table .el-table__header .cell) {
      padding-left: 0;
      padding-right: 0;
    }

    .pagination-container {
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: row;
      justify-content: end;
    }
  }

  :deep(.el-statistic__head) {
    color: white;
  }

  :deep(.el-statistic__number){
    color: white;
  }

  :deep(.el-dialog__header) {
    display: none;
  }

  :deep(.el-dialog__body) {
    width: 100%;
    height: 100%;
  }


}


</style>