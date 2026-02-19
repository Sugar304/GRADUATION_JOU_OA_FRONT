<template>
  <div id="content-business-forecast" class="content-business-forecast">
    <el-row style="width: 100%;margin-bottom: 10px" justify="space-between">
      <el-row style="width: 100%" justify="space-between">
        <el-date-picker
            v-model="selectDate"
            type="month"
            style="width: 250px"
            @change="handleDateChange"
        ></el-date-picker>

        <el-dropdown @command="(command: number) => handleSnapshot(command)"
                     style="margin-left: 10px">
          <template v-slot:default>
            <el-icon>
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

      <el-row v-if="pageInfo.list.length > 0">
        <el-button v-if="isEdit" type="danger" @click="editExit">取消</el-button>
        <el-button v-if="isEdit" type="success" @click="saveChange">保存</el-button>
      </el-row>
    </el-row>
    <el-form style="display: flex; flex-direction: column; flex: 1; width: 100%; height: 0;">
      <el-table
          :border=true
          :stripe="true"
          table-layout="fixed"
          :data="pageInfo.list"
          :scrollbar-always-on="true"
          :cell-border="true"
          :row-class-name="getRowClassName"
          style="width: 100%; flex: 1; margin-top: 10px;height: 450px"
      >
        <el-table-column
            label="操作"
            min-width="80"
        >
          <template #header>
            <el-button
                type="primary"
                size="small"
                @click="addForecast()"
                style="width: 48px; height: 24px; font-size: 13px"
            >新增
            </el-button>
          </template>
          <template v-slot:default="scope">
            <el-row style="width: 100%; justify-content: start; align-items: center; margin-left: 20px">
              <el-icon
                  type="danger"
                  size="large"
                  :color="'#f65555'"
                  @click="delForecast(scope.row,scope.$index)"
              >
                <DeleteFilled/>
              </el-icon>
              <el-icon
                  v-if="scope.row.type === 0"
                  size="large"
                  :color="'#33caff'"
                  style="margin-left: 10px"
                  @click="save(scope.$index,scope.row)"
              ><Select/></el-icon>
            </el-row>
          </template>
        </el-table-column>

        <el-table-column
            prop="amount"
            label="预测日期"
            min-width="130"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="amount"
                style="width: 100%;"
            >
              <el-date-picker v-if="scope.row.type === 0"
                              :disabled="scope.row.type === null"
                              v-model="pageInfo.list[scope.$index].date" style="margin-top: 35px"/>
              <span v-else style="width: 100%; text-align: center;margin-top: 35px">{{ scope.row.date }}</span>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="amount"
            label="新签合同额(元)"
            min-width="120"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="amount"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,1)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(amountType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].amount.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].amount.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="income"
            label="收入(元)"
            min-width="120"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="income"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,2)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(incomeType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].income.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].income.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column
            prop="addedValue"
            label="收入附加值(元)"
            min-width="120"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="addedValue"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,3)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(addedValueType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].addedValue.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].addedValue.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="profit"
            label="利润(元)"
            min-width="120"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="profit"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,4)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(profitType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].profit.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].profit.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="deliver"
            label="出货量"
            min-width="120"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="deliver"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,5)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(deliverType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].deliver.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].deliver.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column
            prop="payback"
            label="回款(元)"
            min-width="120"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="payback"
                style="width: 100%;"
            >
              <el-col>
                <el-dropdown trigger="click" :disabled="scope.row.type == null"
                             @command="(command: number) => handleOperation(command, scope.$index,6)">
                  <span class="el-dropdown-link" v-if="scope.row.type == 0">
                    {{ typeToString(paybackType) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <span class="el-dropdown-link" v-if="scope.row.type == null">
                    {{ typeToString(pageInfo.list[scope.$index].payback.type) }}
                    <el-icon class="el-icon--right"><caret-bottom/></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item class="clearfix" :command="1">
                        保底
                      </el-dropdown-item>
                      <el-dropdown-item class="clearfix" :command="2">
                        冲刺
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
                <el-input
                    :disabled="scope.row.type == null"
                    v-model="pageInfo.list[scope.$index].payback.value"
                    type="number"
                    @input="editChange(scope.row)"
                ></el-input>
              </el-col>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="createdTime"
            label="创建时间"
            min-width="150"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="createdTime"
                style="width: 100%;"
            >
                <span style="margin-top: 35px">{{
                    scope.row.createdTime == null ? '' : CommonUtil.formatUTCDateString(scope.row.createdTime)
                  }}</span>
            </el-form-item>
          </template>
        </el-table-column>

      </el-table>
    </el-form>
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
  </div>
</template>

<script setup lang="ts">

import {onMounted, reactive, ref} from "vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {ElMessage, ElMessageBox} from "element-plus";
import CommonUtil from "@/utils/CommonUtil";
import {deleteForecast, getSampleForecast, listForecasts, saveForecast} from "@/api/BusinessContractApi";
import {CaretBottom, Delete, DeleteFilled} from "@element-plus/icons-vue";
import {infoBusiness} from "@/api/BusinessOpportApi";
import {getSampleAll, saveSnapshot} from "@/api/SnapshotApi";
import {useRouter} from "vue-router";

interface businessForecast {
  forecastId: string;
  businessId: string;
  predictedDate: any;
  forecastType: number;
  year: number;
  month: number;
  amount: any;
  income: any;
  addedValue: any;
  profit: any;
  deliver: any;
  payback: any;
  type?: number;
}


defineExpose({
  getData
})

const $router = useRouter();
const selectDate = ref<any>(new Date())
const isEdit = ref<boolean>(false)
const amountType = ref<number>(2)
const incomeType = ref<number>(2)
const addedValueType = ref<number>(2)
const profitType = ref<number>(2)
const deliverType = ref<number>(2)
const paybackType = ref<number>(2)

const forecastOption = [{"label": "冲刺", "value": 1}, {"label": "保底", "value": 2}]
const pageSizes = ref([10, 20, 30, 40, 50]);
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: []
});

const _form = reactive<{
  extra: any[];
}>({
  extra: []
});


const props = defineProps<{
  contract: any;
}>();

const emit = defineEmits(['close', 'getData', 'update', 'listHistory'])

const formData = ref<any>([])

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

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function editChange(data: any) {
  if (data.type != null && data.type === 0) {
  } else {
    isEdit.value = true
  }
}

function editExit() {
  ElMessageBox.confirm("取消则丢失已编辑内容！", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(async () => {
    isEdit.value = false
    getData()
  })
}

function typeToString(type: number) {
  switch (type) {
    case 1:
      return '冲刺';
    case 2:
      return '保底';
  }
}

function handleOperation(command: number, index: number, field: number) {
  switch (field) {
    case 1:
      if (command == 1) {
        amountType.value = 2
      } else if (command == 2) {
        amountType.value = 1
      }
      break;
    case 2:
      if (command == 1) {
        incomeType.value = 2
      } else if (command == 2) {
        incomeType.value = 1
      }
      break;
    case 3:
      if (command == 1) {
        addedValueType.value = 2
      } else if (command == 2) {
        addedValueType.value = 1
      }
      break;
    case 4:
      if (command == 1) {
        profitType.value = 2
      } else if (command == 2) {
        profitType.value = 1
      }
      break;
    case 5:
      if (command == 1) {
        deliverType.value = 2
      } else if (command == 2) {
        deliverType.value = 1
      }
      break;
    case 6:
      if (command == 1) {
        paybackType.value = 2
      } else if (command == 2) {
        paybackType.value = 1
      }
      break;
  }
}

function handleSnapshot(command: number) {
  switch (command) {
    case 1:
      ElMessageBox.confirm(`是否保存当前时间段预测数据?   ` + CommonUtil.formatDateString(String(new Date())), '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        getSampleForecast(props.contract.contractId, _form).then((res: any) => {
          if (res.code == 200) {
            let temp_data = {
              quoteId: props.contract.contractId,
              snapshotType: 2,
              shotContent: JSON.stringify(res.list)
            };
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
      // emit('listHistory')
      $router.push(`/home/commercial/business/contract/forecastSnap/${props.contract.contractId}`);
      break;
  }
}

const getRowClassName = (data: {
  row: any;
  rowIndex: number
}) => {
  if (data.row.type == 0) {
    return 'insert-row'
  }
}

function saveChange() {
  CommonUtil.load(true)
  //保存修改
  const _data = pageInfo.list.filter((item: any) => {
    let flag = true
    formData.value.forEach((raw: any) => {
      if (raw.forecastId === item.forecastId && dataCheck(item, raw)) {
        flag = false
        return
      }
    })
    if (flag) {
      return item
    }
  })

  function dataCheck(val1: any, val2: any) {
    if (val1 && val2) {
      return (Number(val1.forecastType) == Number(val2.forecastType)) &&
          (Number(val1.amount) == Number(val2.amount)) &&
          (Number(val1.income) == Number(val2.income)) &&
          (Number(val1.addedValue) == Number(val2.addedValue)) &&
          (Number(val1.profit) == Number(val2.profit)) &&
          (Number(val1.deliver) == Number(val2.deliver)) &&
          (Number(val1.payback) == Number(val2.payback))
    }
    return false
  }

  let temp_data = _data.filter(item => item.businessId);
  // updateFore(temp_data).then((res: any) => {
  //   if (res.code == 200) {
  //     ElMessage.success("修改成功！")
  //     getData()
  //     CommonUtil.load(false)
  //   }
  // })
}


function handleDateChange(value: any) {
  getData()
}

function close() {

}


function addForecast() {
  if (props.contract.status == 1) {
    if (pageInfo.list.length > 0 && pageInfo.list[0].type === 0) {
      ElMessage.warning("请先保存新建内容！")
    } else {
      pageInfo.list.unshift({
        businessId: '',
        forecastType: 1,
        date: selectDate.value,
        amount: {
          type: 2,
          value: 0
        },
        income: {
          type: 2,
          value: 0
        },
        addedValue: {
          type: 2,
          value: 0
        },
        profit: {
          type: 2,
          value: 0
        },
        deliver: {
          type: 2,
          value: 0
        },
        payback: {
          type: 2,
          value: 0
        },
        type: 0
      })
    }
  } else if (props.contract.status == 2) {
    ElMessage.warning("该合同已经签署，无法添加预测！")
  } else if (props.contract.status == 3) {
    ElMessage.warning("该合同转化失败，无法添加预测！")
  } else if (props.contract.status == -1) {
    ElMessage.warning("该合同已经废弃，无法添加预测！")
  }
}

function delForecast(data: any, index: number) {
  if (props.contract.status == 1) {
    ElMessageBox.confirm("确定删除该条预测?", "提示", {
      cancelButtonText: "取消",
      confirmButtonText: "确定",
      type: "warning",
    }).then(async () => {
      if (data.businessId == "" || data.businessId == null) {
        pageInfo.list.splice(index, 1);
      } else {
        deleteForecast([data.forecastId]).then((res: any) => {
          if (res.code == 200) {
            getData()
          }
        })
      }
    })
  } else if (props.contract.status == 2) {
    ElMessage.warning("该合同已经签署，无法删除预测！")
  } else if (props.contract.status == 3) {
    ElMessage.warning("该合同转化失败，无法删除预测！")
  } else if (props.contract.status == -1) {
    ElMessage.warning("该合同已经废弃，无法删除预测！")
  }
}

function upForecast(index: number, data: any) {

}

function save(index: number, data: any) {
  if ((data.amount && data.amount.value === '') || (data.income && data.income.value === '') || (data.addedValue && data.addedValue.value === '') || (data.profit && data.profit.value === '') || (data.deliver && data.deliver.value === '') || (data.payback && data.payback.value === '')) {
    ElMessage.warning('请填写数据完整！');
  } else {
    let tempData = {
      "contractId": props.contract.contractId,
      "date": data.date,
      "amount": data.amount.value,
      "amountType": amountType.value,
      "income": data.income.value,
      "incomeType": incomeType.value,
      "addedValue": data.addedValue.value,
      "addedValueType": addedValueType.value,
      "profit": data.profit.value,
      "profitType": profitType.value,
      "deliver": data.deliver.value,
      "deliverType": deliverType.value,
      "payback": data.payback.value,
      "paybackType": paybackType.value
    };
    saveForecast(tempData).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("创建成功")
        amountType.value = 2;
        incomeType.value = 2;
        addedValueType.value = 2;
        profitType.value = 2;
        deliverType.value = 2;
        paybackType.value = 2;
      } else {
      }
      getData()
    })
  }

}

function submit() {

}


function getData() {
  isEdit.value = false;
  emit('update')
  form.extra = []
  if (selectDate.value !== '' && selectDate.value !== null) {
    let date = new Date(selectDate.value);
    form.extra.push({
      type: "equal",
      field: "month",
      value: date.getMonth() + 1
    })
    form.extra.push({
      type: "equal",
      field: "year",
      value: date.getFullYear()
    })
  }
  listForecasts(props.contract.contractId, form).then((res: any) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      formData.value = JSON.parse(JSON.stringify(res.page.list));
    }
  })
}

onMounted(() => {
  getData()
})

</script>

<style scoped lang="scss">

.content-business-forecast {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;

  .el-table {
    --el-table-header-bg-color: rgba(235, 235, 235, 0.3);

    :deep(.insert -row) {
      background-color: #e0f3ee !important
    }

    :deep(.insert-row :hover) {
      background-color: #e0f3ee !important; /* 保持鼠标悬停时的颜色 */
    }
  }

  /* styles.css */
  @keyframes gradientAnimation {
    0% {
      background: linear-gradient(90deg, #ff7e5f, #feb47b);
    }
    50% {
      background: linear-gradient(90deg, #6a11cb, #2575fc);
    }
    100% {
      background: linear-gradient(90deg, #ff7e5f, #feb47b);
    }
  }

  .animated-divider {
    border: none; /* 取消默认的边框 */
    height: 2px; /* 设置高度来替代 border-width */
    background: linear-gradient(90deg, #ff7e5f, #feb47b);
    background-size: 200% 100%;
    animation: gradientAnimation 3s ease infinite;
    margin-top: 20px;
    margin-bottom: 20px;
  }

  .pagination-container {
    margin-top: 10px;
    display: flex;
    flex-direction: row;
    justify-content: end;
  }

  :deep(.el-popper.is-customer-breakeven) {
    /* Set padding to ensure the height is 32px */
    padding: 6px 12px;
    background: linear-gradient(90deg, rgb(60, 162, 48), rgb(144, 144, 144));
  }

  :deep(.el-popper.is-customer-breakeven .el-popper__arrow::before) {
    background: linear-gradient(45deg, #1f350f, #1a22ab);
    right: 0;
  }
}

</style>