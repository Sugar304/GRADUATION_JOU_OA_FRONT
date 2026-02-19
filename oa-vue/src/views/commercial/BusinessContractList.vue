<template>
  <div class="container-contract-list">
    <el-col class="content-contract-list">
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
                placeholder="请输入合同/项目名称"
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
          <el-row style="margin-right: 20px">
            <el-button v-if="isEdit" style="width: 70px; height: 32px" @click="saveEdit()" type="success">保存修改
            </el-button>
            <el-button v-if="isEdit" style="width: 70px; height: 32px" @click="cancelEdit()" type="warning">取消修改
            </el-button>
          </el-row>
          <el-date-picker
              v-model="selectMonths"
              type="months"
              placeholder="Pick one or more months"
              style="margin-right: 20px"
              @change="handleDateChange"
          />
          <el-button type="primary" icon="Plus" @click="toAdd"
          >新建合同
          </el-button>
        </el-form-item>
      </el-row>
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
          @expand-change="handleExpand"
          :cell-style="columnStyle"
      >
        <!--        <el-table-column type="expand" fixed="left">-->
        <!--          <template #default="scope">-->
        <!--            <el-col-->
        <!--                style="width: 100%;display: flex;flex-direction: column; align-items: start; justify-content: center">-->
        <!--              <el-row v-if="scope.row.forecasts && Object.keys(scope.row.forecasts).length"-->
        <!--                      style="justify-content: center;">-->
        <!--                <el-table :data="[1]" border :show-summary="true"-->
        <!--                          :header-cell-style="headerStyleChild" style="width: auto; margin-left: 20px">-->
        <!--                  <el-table-column v-for="key in Object.keys(scope.row.forecasts)" :label="key">-->
        <!--                    <el-table-column label="预测日期" width="140">-->
        <!--                      <template #default="props">-->
        <!--                        {{ CommonUtil.formatUTCDateString(scope.row.forecasts[key].date).slice(0, -9) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="预测类型" width="100">-->
        <!--                      <template #default="props">-->
        <!--                        {{ typeToString(scope.row.forecasts[key].forecastType) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="新签合同额" prop="amount" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].amount) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="收入" prop="income" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].income) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="收入附加值" prop="addedValue" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].addedValue) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="利润" prop="profit" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].profit) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="出货量" prop="deliver" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].deliver) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                    <el-table-column label="回款" prop="payback" width="180">-->
        <!--                      <template #default="props">-->
        <!--                        {{ Number(scope.row.forecasts[key].payback) }}-->
        <!--                      </template>-->
        <!--                    </el-table-column>-->
        <!--                  </el-table-column>-->
        <!--                </el-table>-->
        <!--              </el-row>-->
        <!--              <el-empty v-else description="暂无预测信息"/>-->
        <!--            </el-col>-->
        <!--          </template>-->
        <!--        </el-table-column>-->


        <el-table-column
            align="center"
            prop="contractName"
            label="合同/项目名称"
            width="140"
            fixed="left"
        >
        </el-table-column>

        <el-table-column
            align="center"
            prop="status"
            label="合同状态"
            min-width="100"
            fixed="left"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <span>合同状态</span>
              <el-icon v-if="!columnShow" @click="expandColumn" style="width: 12px">
                <CaretLeft/>
              </el-icon>
              <el-icon v-if="!columnShow" @click="expandColumn" style="width: 12px">
                <CaretRight/>
              </el-icon>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <el-tag v-if="scope.row.status == 1" type="warning">未签署</el-tag>
              <el-tag v-if="scope.row.status == 2" type="success">已签署</el-tag>
              <el-tag v-if="scope.row.status == -1" type="danger">废弃</el-tag>
            </div>
          </template>
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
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
            <span>{{ scope.row.manager ? scope.row.manager.realName : 'N/A' }}</span>
          </template>
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
            label="客户名称"
            min-width="100"
        >
          <template #default="scope">
            <span>{{ scope.row.customer ? scope.row.customer.customerName : 'N/A' }}</span>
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
            label="产品类别"
            min-width="150"
        >
          <template #default="scope">
            <span>{{ scope.row.category ? scope.row.category.categoryName : "N/A" }}</span>
          </template>
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
            prop="amount"
            label="合同金额"
            min-width="100"
        >
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.amount) }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
            prop="contractIncome"
            label="合同收入"
            min-width="100"
        >
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.income) }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
            prop="rate"
            label="税率"
            min-width="100"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <span>税率</span>
              <el-icon v-if="columnShow" @click="expandColumn" style="position: absolute; width: 12px; right: 0;">
                <CaretLeft/>
              </el-icon>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ convertToPercentage(scope.row.rate) }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column align="center" label="操作" width="120" fixed="right">
          <template #default="scope">
            <el-row style="align-items: center;width: 100%" justify="center">
              <el-button type="primary" text size="small" @click="showContractInfo(scope.row)">详情</el-button>
              <el-dropdown @command="(command: number) => handleOperation(command, scope.row)"
                           style="margin-left: 10px">
                <template v-slot:default>
                  <el-button type="primary" size="small" link>
                    申请
                  </el-button>
                </template>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item :command="1">预测管理
                    </el-dropdown-item>
                    <el-dropdown-item :command="2" v-if="scope.row.status != 2 && scope.row.status != -1">签署合同
                    </el-dropdown-item>
                    <el-dropdown-item :command="3" v-if="scope.row.status != 2 && scope.row.status != -1">作废合同
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-row>
          </template>
        </el-table-column>

        <el-table-column v-for="item in sortedMonth" :label="item" align="center" prop="month">
          <el-table-column label="新签合同额" align="center" prop="newAmount" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].amountType_spurt ? pageInfo.overview[item].amountType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].amountType_breakeven ? pageInfo.overview[item].amountType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="新签合同额(万元)"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].amount ? formatAmount(pageInfo.overview[item].amount) : null) :null"
                                :precision="2"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].amount.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? formatAmount(scope.row.forecasts[item].amount.value) : 'N/A') : 'N/A'
                }}
              </el-row>
            </template>
          </el-table-column>
          <el-table-column label="收入" align="center" prop="income" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].incomeType_spurt ? pageInfo.overview[item].incomeType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].incomeType_breakeven ? pageInfo.overview[item].incomeType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="收入(万元)"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].income ? formatAmount(pageInfo.overview[item].income) : null) :null"
                                :precision="2"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].income.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? formatAmount(scope.row.forecasts[item].income.value) : 'N/A') : 'N/A'
                }}
              </el-row>
            </template>
          </el-table-column>
          <el-table-column label="收入附加值" align="center" prop="addedValue" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].addedValueType_spurt ? pageInfo.overview[item].addedValueType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].addedValueType_breakeven ? pageInfo.overview[item].addedValueType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="收入附加值(万元)"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].addedValue ? formatAmount(pageInfo.overview[item].addedValue) : null) :null"
                                :precision="2"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].addedValue.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? formatAmount(scope.row.forecasts[item].addedValue.value) : 'N/A') : 'N/A'
                }}
              </el-row>

            </template>
          </el-table-column>
          <el-table-column label="利润" align="center" prop="profit" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].profitType_spurt ? pageInfo.overview[item].profitType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].profitType_breakeven ? pageInfo.overview[item].profitType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="利润(万元)"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].profit ? formatAmount(pageInfo.overview[item].profit) : null) :null"
                                :precision="2"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].profit.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? formatAmount(scope.row.forecasts[item].profit.value) : 'N/A') : 'N/A'
                }}
              </el-row>

            </template>
          </el-table-column>

          <el-table-column label="出货量" align="center" prop="deliver" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].deliverType_spurt ? pageInfo.overview[item].deliverType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].deliverType_breakeven ? pageInfo.overview[item].deliverType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="出货量"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].deliver ? pageInfo.overview[item].deliver : null) :null"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].deliver.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? scope.row.forecasts[item].deliver.value : 'N/A') : 'N/A'
                }}
              </el-row>
            </template>
          </el-table-column>

          <el-table-column label="回款" align="center" prop="payback" min-width="140px">
            <template #header>
              <el-tooltip placement="top">
                <template #content>
                  冲次数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].paybackType_spurt ? pageInfo.overview[item].paybackType_spurt : 0) : 0
                  }}<br/>保底数合计:{{
                    pageInfo.overview[item] ? (pageInfo.overview[item].paybackType_breakeven ? pageInfo.overview[item].paybackType_breakeven : 0) : 0
                  }}
                </template>
                <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
                  <el-statistic title="回款(万元)"
                                :value="pageInfo.overview[item]  ? (pageInfo.overview[item].payback ? formatAmount(pageInfo.overview[item].payback) : null) :null"
                                :precision="2"/>
                </el-row>
              </el-tooltip>
            </template>
            <template #default="scope">
              <el-row justify="center"
                      :class="scope.row.forecasts ? (scope.row.forecasts[item] ? (scope.row.forecasts[item].payback.type == 1 ? 'spurt_style' : 'breakeven_style') : '') : ''">
                {{
                  scope.row.forecasts ? (scope.row.forecasts[item] ? formatAmount(scope.row.forecasts[item].payback.value) : 'N/A') : 'N/A'
                }}
              </el-row>

            </template>
          </el-table-column>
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
    <el-dialog class="dialog-contract-forecast" v-model="forecastVisible" style="width: 80%; height: 70%"
               destroy-on-close :before-close="handleDemandClose">
      <div class="container-business-forecast">
        <el-form label-position="right" label-width="120px" style="width: 100%;">
          <el-row style="width: 100%">
            <el-form-item label="商机/项目名称:">
              <el-tag>{{ selectData.contractName }}</el-tag>
            </el-form-item>
            <el-form-item label="业务线:">
              <el-tag>{{ selectData.lob.lobName }}</el-tag>
            </el-form-item>
            <el-form-item label="业主方:">
              <el-tag>{{ selectData.supervisor }}</el-tag>
            </el-form-item>
            <el-form-item label="销售负责人:">
              <el-tag>{{ selectData.manager.realName }}</el-tag>
            </el-form-item>
            <el-form-item label="客户名称:">
              <el-tag>{{ selectData.customer.customerName }}</el-tag>
            </el-form-item>
          </el-row>
        </el-form>
        <div style="width: 100%; height: 0; flex: 1; padding-top: 10px; padding-bottom: 10px">
          <BusinessForecast @close="closeForecastDialog()"
                            @getData="getData()"
                            @listHistory="listHistory()"
                            :contract="selectData"></BusinessForecast>
        </div>
      </div>
    </el-dialog>

    <el-dialog class="dialog-contract-info" v-model="infoVisible" :show-close="false"
               style="width: 60%; height: 70%; padding: 0; border-radius: 5px" destroy-on-close>
      <template #header>
        <el-row style="width: 100%; justify-content: center; align-items: center;">
              <span style="font-size: 18px; font-weight: bolder; color: #282828">合同：{{
                  selectData.contractName
                }}</span>
          <el-tooltip content="更多...">
            <el-icon @click="toDetail" style="margin-left: 8px">
              <More/>
            </el-icon>
          </el-tooltip>
        </el-row>
      </template>
      <div class="container-business-contract-info">
        <el-card>
          <BusinessContractInfo :contract="selectData" :show="false" @update="getData"></BusinessContractInfo>
        </el-card>
        <el-card style="margin-top: 8px; width: 100%; height: 100%">
          <BusinessForecastTrender :contract="selectData"></BusinessForecastTrender>
        </el-card>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {onUnmounted, reactive, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {ElButton, ElInput, ElMessage, ElMessageBox} from "element-plus";
import {listBusinessOpport} from "@/api/BusinessOpportApi";
import BusinessConversion from "@/views/commercial/components/BusinessConversion.vue";
import CommonUtil from "../../utils/CommonUtil";
import {getAllLob} from "@/api/ProjectApi";
import BusinessForecast from "@/views/commercial/components/BusinessForecastList.vue";
import {getDeptByType} from "@/api/DeptApi";
import {
  abandonContracts,
  listContracts,
  overviewContracts,
  signContracts,
  updateContracts
} from "@/api/BusinessContractApi";
import BusinessContractInfo from "@/views/commercial/components/BusinessContractInfo.vue";
import {CaretLeft, CaretRight, More} from "@element-plus/icons-vue";
import BusinessForecastTrender from "@/views/commercial/components/BusinessForecastTrender.vue";
import {confirmTransfer} from "@/api/TransferApi";
import BusinessForecastSnap from "@/views/commercial/BussinessForecastSnap.vue";
import router from "@/router";

interface DateItem {
  year: number;
  month: number;
}

const props = defineProps<{
  activeTab: string;
}>();

const manipulateList = [{"code": 3, message: "生成合同"}, {"code": 4, message: "生成投标"}]
const loading = ref<boolean>(true)
const isEdit = ref<boolean>(false)
const searchName = ref("")
const dialogVisible = ref<boolean>(false)
const infoVisible = ref<boolean>(false)
const forecastVisible = ref<boolean>(false)
const progressVisible = ref<boolean>(false)
const selectData = ref<any>(null)
const selectManipulate = ref<any>({})
const selectLob = ref<any>(null)
const selectMonths = ref<any[]>([])
const sortedMonth = ref<any[]>([])
const columnShow = ref<boolean>(true)
const showHistory = ref<boolean>(false)

const lobOptions = ref<
    {
      lobId: string;
      lobName: string;
    }[]
>([]);


const toDetail = () => {
  $router.push(`/home/commercial/business/contract/detail/${selectData.value.contractId}`);
}


const $router = useRouter();
const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
  overview: any;
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
  overview: {}
});

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
  dates_forecast: DateItem[]
}>({
  page: 1,
  limit: 10,
  extra: [],
  dates_forecast: []
});


const pageSizes = ref([10, 20, 30, 40, 50]);


const clearSearch = () => {
  searchName.value = "";
}

const handleDateChange = () => {
  getData()
}


const handleExpand = (row: any, expandedRows: any[]) => {
}

const showContractInfo = (row: any) => {
  selectData.value = row;
  infoVisible.value = true;
}

const columnStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  switch (data.column.property) {
    case 'amount' :
    case 'contractIncome':
    case 'rate':
    case 'status':
      return {background: '#EDF8F8'}
  }
}

const headerStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  switch (data.column.property) {
    case 'amount' :
    case 'contractIncome':
    case 'rate':
      return {background: '#66b2b2', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
    case 'month':
      if (data.columnIndex % 2 == 1) {
        return {background: '#92cdcd', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
      } else {
        return {background: '#b6c1c1', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
      }
    case 'totalType':
      if (data.columnIndex % 2 != 1) {
        return {background: '#a7d8d8', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
      } else {
        return {background: '#d4dfdf', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
      }
    default:
      return {background: '#dfdfdf', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
  }
}

const headerStyleChild = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  return {color: '#000000', fontSize: '12px', fontWeight: 'bolder', background: '#EDF8F8'}
}

function backToList() {
  showHistory.value = false;
}

function listHistory() {
  forecastVisible.value = false;
  showHistory.value = true;
}

function expandColumn() {
  columnShow.value = !columnShow.value
}


function handleLobChange() {
  getData()
}

function toAdd(){
  $router.push('/home/commercial/business/contract/add')
}

function saveEdit() {

}

function cancelEdit() {

}

function typeToString(value: any) {
  switch (Number(value)) {
    case 1:
      return '保底';
    case 2:
      return '冲刺';
  }
}

function handleOperation(command: number, data: any) {
  switch (command) {
    case 1:
      selectData.value = data;
      forecastVisible.value = true;
      break;
    case 2:
      signContract(data)
      break;
    case 3:
      abandonContract(data)
      break;
  }
}

function signContract(data: any) {
  ElMessageBox.confirm('确定签署该合同?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    signContracts(data.contractId).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("操作成功！")
        getData()
      }
    })
  })
}

function abandonContract(data: any) {
  ElMessageBox.confirm('确定作废该合同?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    abandonContracts(data.contractId).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("操作成功！")
        getData()
      }
    })
  })
}

function convertToPercentage(num: number) {
  return num + '%';
}

function formatAmount(amount: any) {
  return (amount / 10000).toFixed(2);
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function handleDemandClose() {
  closeForecastDialog()
  getData()
}


function closeForecastDialog() {
  forecastVisible.value = false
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
  loading.value = true;
  form.extra = []
  form.dates_forecast = []
  if (searchName.value && searchName.value != "") {
    form.extra.push({
      type: "like",
      field: "contractName",
      value: searchName.value,
    });
  }
  if (selectLob.value && selectLob.value != "") {
    form.extra.push({
      type: "equal",
      field: "lobId",
      value: selectLob.value,
    });
  }
  if (selectMonths.value && selectMonths.value.length != 0) {
    form.dates_forecast = selectMonths.value.map((item: any) => {
      const date = new Date(item);
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1
      }
    })
    sortedMonth.value = selectMonths.value.map(date => {
      const d = new Date(date);
      return `${d.getFullYear()}-${d.getMonth() + 1}`;
    }).sort((a, b) => {
      // 按年份和月份进行升序排序
      const [yearA, monthA] = a.split('-').map(Number);
      const [yearB, monthB] = b.split('-').map(Number);
      return yearA !== yearB ? yearA - yearB : monthA - monthB;
    });
  } else {
    const date = new Date();
    const year = date.getFullYear()
    for (let i = 0; i < 12; i++) {
      form.dates_forecast.push({
        year: year,
        month: i + 1
      })
    }
    let tempMonths = []
    for (let month = 1; month <= 12; month++) {
      tempMonths.push(`${year}-${month}`);
    }
    sortedMonth.value = tempMonths
  }

  listContracts(form).then((res: any) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      pageInfo.overview = res.overView.list[0] ? res.overView.list[0].overview : {}
    }
    loading.value = false;
  })
}


watch([() => props.activeTab, () => props.activeTab], () => {
  if (props.activeTab == 'contract') {
    initData()
    getData()
  }
}, {
  immediate: true
})

onUnmounted(() => {
});
</script>

<style scoped lang="scss">

.spurt_style {
  width: 100%;
  color: #3939f8;
}

.breakeven_style {
  width: 100%;
}


.container-contract-list {
  width: 100%;
  height: 100%;

  .content-contract-list {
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

  .dialog-contract-forecast {
    :deep(.el-dialog__header) {
      display: none;
    }

    .container-business-forecast {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
  }

  .dialog-contract-info {
    :deep(.el-dialog__header) {
      padding-bottom: 0;
    }

    .container-business-contract-info {
      width: 100%;
      height: 100%;
      overflow-y: scroll;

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
    }
  }

  :deep(.el-dialog__body) {
    width: 100%;
    height: 100%;
  }
}

</style>