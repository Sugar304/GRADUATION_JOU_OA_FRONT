<template>
  <div class="container-business-tender">
    <el-col class="content-business-tender">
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
          <el-date-picker
              v-model="selectMonths"
              type="months"
              placeholder="Pick one or more months"
              style="margin-right: 20px"
              @change="handleDateChange"
          />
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
          :cell-style="columnStyle"
          @cell-click="handleClick"
      >
        <el-table-column
            align="center"
            prop="tenderName"
            label="商机/项目名称"
            min-width="140"
        >
        </el-table-column>

        <el-table-column
            align="center"
            prop="product"
            label="投标产品"
            min-width="100"
        >
        </el-table-column>

        <el-table-column
            align="center"
            label="投标状态/结果"
            min-width="150"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <span>投标状态/结果</span>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <el-tag v-if="scope.row.status ==1" type="warning">投标中</el-tag>
              <el-tag v-if="scope.row.status ==2" type="success">中标</el-tag>
              <el-tag v-if="scope.row.status ==-1" type="danger">废标</el-tag>
            </div>
          </template>
        </el-table-column>

        <el-table-column
            align="center"
            label="开标时间"
            min-width="100"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <span>开标时间</span>
              <el-icon v-if="!columnShow" @click="expandColumn" style="position: absolute; width: 12px; right: 0;">
                <CaretLeft/>
              </el-icon>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ CommonUtil.formatWithDateString(scope.row.openingTime) }}</span>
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
            <span>{{ scope.row.manager.realName }}</span>
          </template>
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

        <!--        <el-table-column-->
        <!--            v-if="columnShow"-->
        <!--            align="center"-->
        <!--            prop="program"-->
        <!--            label="产品/解决方案"-->
        <!--            min-width="120"-->
        <!--        >-->
        <!--        </el-table-column>-->


        <!--        <el-table-column-->
        <!--            v-if="columnShow"-->
        <!--            align="center"-->
        <!--            label="产品类别"-->
        <!--            min-width="150"-->
        <!--        >-->
        <!--          <template #default="scope">-->
        <!--            <span>{{ scope.row.category.categoryName }}</span>-->
        <!--          </template>-->
        <!--        </el-table-column>-->

        <el-table-column
            v-if="columnShow"
            align="center"
            prop="quantity"
            label="投标数量"
            min-width="100"
        >
        </el-table-column>

        <el-table-column
            v-if="columnShow"
            align="center"
            prop="unit"
            label="投标单价"
            min-width="100"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <span>投标单价</span>
              <el-icon v-if="columnShow" @click="expandColumn" style="position: absolute; width: 12px; right: 0;">
                <CaretLeft/>
              </el-icon>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.unit) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="rate"
            label="税率"
            min-width="100"
        >
          <template #header>
            <el-row align="middle" style="width: 100%; position: relative; justify-content: center">
              <el-icon v-if="!columnShow" @click="expandColumn" style="position: absolute; width: 12px; left: 0;">
                <CaretRight/>
              </el-icon>
              <span>税率</span>
            </el-row>
          </template>
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ convertToPercentage(scope.row.rate) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
            prop="totalAmount"
            align="center"
            label="投标总价"
            min-width="100"
        >
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.unit * scope.row.quantity) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="preCost"
            label="预计成本"
            min-width="100"
        >
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.preCost) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="preProfit"
            label="预计利润"
            min-width="100"
        >
          <template #default="scope">
            <div style="width: 100%;height: 100%">
              <span>{{ formatAmount(scope.row.preProfit) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="reexamine"
            label="复盘填写"
            min-width="150"
        >
          <template #default="scope">
            <span>{{ scope.row.reexamine ? scope.row.reexamine : '无' }}</span>
          </template>
        </el-table-column>

        <el-table-column align="center" label="操作" min-width="175" fixed="right">
          <template #default="scope">
            <el-row style="align-items: center;width: 100%" justify="center">
              <el-dropdown @command="(command: number) => handleOperation(command, scope.row)"
                           style="margin-left: 10px">
                <template v-slot:default>
                  <el-button type="primary" size="small" link>
                    申请
                  </el-button>
                </template>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item :command="1" v-if="scope.row.status == 1">中标</el-dropdown-item>
                    <el-dropdown-item :command="2" v-if="scope.row.status == 1">废标</el-dropdown-item>
                    <el-dropdown-item :command="3" v-else>无</el-dropdown-item>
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
      <el-dialog v-model="reexamineVisible" width="500" :show-close="false"
                 destroy-on-close :close-on-click-modal="false" :close-on-press-escape="false"
                 style="border-radius: 20px">
        <template #header>
          <el-row style="width: 100%; justify-content: center">
          <span style="font-size: 18px; font-weight: bolder">投标
            <span v-if="reexamineVisible === 1" style="font-size: 18px; font-weight: bolder; color: #2e7cda">中标</span>
            <span v-if="reexamineVisible === -1"
                  style="font-size: 18px; font-weight: bolder; color: #bb1e29">废标</span>
          </span>
          </el-row>
        </template>
        <el-form :model="statusForm" :rules="statusFormRules" ref="formRef" label-width="90px">
          <el-row>
            <div v-if="reexamineVisible === 1">
              <el-form-item label="合同名称" prop="contractName">
                <el-input v-model="statusForm.contractName" style="width: 200px"/>
              </el-form-item>
              <el-form-item label="合同税率" prop="rate">
                <el-input-number v-model="statusForm.rate" :controls="false"
                                 :max="100" :min="0" style="width: 200px">
                  <template #suffix>
                    %
                  </template>
                </el-input-number>
              </el-form-item>
              <el-form-item label="合同备注" prop="brief">
                <el-input v-model="statusForm.brief" style="width: 350px"/>
              </el-form-item>
            </div>

            <el-form-item label="投标复盘" prop="reexamine" type="textarea">
              <el-input v-model="statusForm.reexamine" type="textarea" style="width: 350px; height: 200px"/>
            </el-form-item>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelReexamine">取消</el-button>
            <el-button type="primary" @click="submitReexamine">
              确认
            </el-button>
          </div>
        </template>
      </el-dialog>
    </el-col>
  </div>
</template>

<script setup lang="ts">
import {onUnmounted, reactive, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {ElButton, type ElForm, ElInput, ElMessage, ElMessageBox, type FormRules} from "element-plus";
import CommonUtil from "../../utils/CommonUtil";
import {
  listBusinessTender,
  rejectBusinessTender,
  updateBusinesstender,
  winBusinessTender
} from "@/api/BusinessTenderApi";
import {getDeptByType} from "@/api/DeptApi";
import {CaretLeft, CaretRight} from "@element-plus/icons-vue";
import BusinessDetail from "@/views/commercial/components/BusinessOpportInfo.vue";

const columnShow = ref<boolean>(true)
const reexamineVisible = ref<number>(0)
const reexamine = ref<string>('')

interface dateItem {
  year: number;
  month: number;
}

const props = defineProps<{
  activeTab: string;
}>();

const manipulateList = [{"code": 3, message: "生成合同"}, {"code": 4, message: "生成投标"}]
const loading = ref<boolean>(true)
const searchName = ref("")
const selectData = ref<any>(null)
const selectLob = ref<any>(null)
const selectMonths = ref<any>('')

const lobOptions = ref<
    {
      lobId: string;
      lobName: string;
    }[]
>([]);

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
  dates_sign: dateItem[]
}>({
  page: 1,
  limit: 10,
  extra: [],
  dates_sign: []
});

const statusForm = reactive<{
  tenderId: string
  contractName: string | null
  rate: number | null
  brief: string | null
  reexamine: string
}>({
  tenderId: '',
  contractName: null,
  rate: null,
  brief: null,
  reexamine: ''
})

const formRef = ref<InstanceType<typeof ElForm>>();

const statusFormRules = ref<FormRules<string>>({
  'tenderId': [{required: true, trigger: "blur"}],
  'contractName': [{required: true, message: "请输入合同名称", trigger: "blur"}],
  'rate': [{required: true, message: "请输入合同税率", trigger: "blur"}],
  'reexamine': [{required: true, message: "请输入投标复盘", trigger: "blur"}],
})

const pageSizes = ref([10, 20, 30, 40, 50]);

const clearSearch = () => {
  searchName.value = "";
}

const handleDateChange = () => {
  getData()
}


const columnStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {

}

const headerStyle = (data: { row: any, column: any, rowIndex: number, columnIndex: number }) => {
  switch (data.column.property) {
    case 'quantity' :
    case 'unit' :
    case 'rate':
    case 'totalAmount' :
    case 'preCost':
    case 'preProfit':
    case 'reexamine':
      return {background: '#66b2b2', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
    default:
      return {background: '#dfdfdf', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}
  }
}

const handleClick = (row: any, column: any) => {
  switch (column.property) {
    case 'reexamine':
      if (row.status == 1) {
        ElMessage.warning("该投标还未完成！")
      } else {
        selectData.value = row
        reexamine.value = row.reexamine
        reexamineVisible.value = row.status
      }
      break;
  }
}

function expandColumn() {
  columnShow.value = !columnShow.value
}


function handleLobChange() {
  getData()
}

function submitReexamine() {
  if (reexamineVisible.value === 1) {
    formRef.value?.validate((valid: boolean) => {
      if (valid) {
        winTender()
      } else {
        ElMessage.warning("请填写信息完整！")
      }
    })
  } else if (reexamineVisible.value === -1) {
    formRef.value?.validate((valid: boolean) => {
      if (valid) {
        abandonTender()
      } else {
        ElMessage.warning("请填写信息完整！")
      }
    })
  }
}

function cancelReexamine() {
  ElMessageBox.confirm("确定取消修改?", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(() => {
    reexamineVisible.value = 0
  })
}

function winTender() {
  const tempData = {
    tenderId: statusForm.tenderId,
    contractName: statusForm.contractName,
    rate: statusForm.rate,
    brief: statusForm.brief,
    reexamine: statusForm.reexamine,
  }
  winBusinessTender(tempData).then((res: any) => {
    if (res.code == 200) {
      ElMessage.success('修改成功！')
      getData()
    }
    reexamineVisible.value = 0
  })
}

function abandonTender() {
  const tempData = {
    tenderId: statusForm.tenderId,
    reexamine: statusForm.reexamine
  }
  rejectBusinessTender(tempData).then((res: any) => {
    if (res.code == 200) {
      ElMessage.success('修改成功！')
      getData()
    }
    reexamineVisible.value = 0
  })
}


function handleOperation(command: number, data: any) {
  switch (command) {
    case 1:
      statusForm.tenderId = data.tenderId
      statusForm.contractName = data.tenderName
      statusFormRules.value = {
        'tenderId': [{required: true, trigger: "blur"}],
        'contractName': [{required: true, message: "请输入合同名称", trigger: "blur"}],
        'rate': [{required: true, message: "请输入合同税率", trigger: "blur"}],
        'reexamine': [{required: true, message: "请输入投标复盘", trigger: "blur"}],
      }
      reexamineVisible.value = 1
      break;
    case 2:
      statusForm.tenderId = data.tenderId
      statusForm.contractName = data.contractName
      statusFormRules.value = {
        'tenderId': [{required: true, trigger: "blur"}],
        'reexamine': [{required: true, message: "请输入投标复盘", trigger: "blur"}],
      }
      reexamineVisible.value = -1
      break;
  }
}

function convertToPercentage(num: number) {
  return num + '%';
}

function formatAmount(amount: any) {
  if (typeof amount !== 'number' || isNaN(amount)) {
    throw new Error('Invalid amount');
  }

  if (amount < 10000) {
    return `${amount} 元`;
  } else {
    const tenThousand = amount / 10000;
    return `${tenThousand.toFixed(2)} 万元`;
  }
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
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
  form.extra = [{
    type: "notequal",
    field: "status",
    value: 0,
  }, {
    type: "notequal",
    field: "status",
    value: 3,
  }]
  form.dates_sign = []
  if (searchName.value != null && searchName.value != "") {
    form.extra.push({
      type: "like",
      field: "tenderName",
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
      let date = new Date(item);
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1
      }
    })
  }

  listBusinessTender(form).then((res: any) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
    }
  })

  loading.value = false;
}


watch([() => props.activeTab, () => props.activeTab], () => {
  if (props.activeTab == 'tender') {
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
.container-business-tender {
  width: 100%;
  height: 100%;

  .content-business-tender {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    :deep(.el-table .cell) {
      padding: 0;
    }


    .content-fixed {
      width: 100%;
      padding: 12px;
      background-color: #ffffff;
    }

    :deep(.el-textarea__inner) {
      height: 200px;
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
}
</style>