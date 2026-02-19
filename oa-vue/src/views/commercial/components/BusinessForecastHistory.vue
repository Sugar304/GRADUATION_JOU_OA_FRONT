<template>
  <div class="content-business-forecastHistory">
    <el-col style="display: flex; flex-direction: column; flex: 1; width: 100%; height: 0;">
      <el-table
          :border=true
          :stripe="true"
          table-layout="fixed"
          :data="snapData"
          :scrollbar-always-on="true"
          :cell-border="true"
          style="width: 100%; flex: 1"
      >

        <el-table-column
            prop="amount"
            label="预测日期"
            min-width="130"
            align="center"
        >
          <template v-slot:default="scope">
            <el-form-item
                prop="amount"
                style="width: 100%;"
            >
              <span style="width: 100%; text-align: center;margin-top: 35px">{{ scope.row.date }}</span>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column
            prop="amount"
            label="新签合同额(元)"
            min-width="120"
            align="center"
        >
          <template v-slot:default="scope">
            <el-col>
              <span
                  :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{
                  scope.row.amount ? scope.row.amount.value : '无'
                }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.amount ? scope.row.amount.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>

        <el-table-column
            prop="income"
            label="收入(元)"
            min-width="120"
            align="center"
        >
          <template v-slot:default="scope">
            <el-col>
              <span :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{ scope.row.income ? scope.row.income.value : '无' }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.income ? scope.row.income.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>


        <el-table-column
            prop="addedValue"
            label="收入附加值(元)"
            min-width="120"
            align="center"
        >
          <template v-slot:default="scope">
            <el-col>
              <span :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{ scope.row.addedValue ? scope.row.addedValue.value : '无' }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.addedValue ? scope.row.addedValue.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>

        <el-table-column
            prop="profit"
            label="利润(元)"
            min-width="120"
            align="center"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-col>
              <span :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{ scope.row.profit ? scope.row.profit.value : '无' }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.profit ? scope.row.profit.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>

        <el-table-column
            prop="deliver"
            label="出货量"
            min-width="120"
            align="center"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-col>
              <span :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{ scope.row.deliver ? scope.row.deliver.value : '无' }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.deliver ? scope.row.deliver.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>


        <el-table-column
            prop="payback"
            label="回款(元)"
            min-width="120"
            align="center"
            style="height: 40px;"
        >
          <template v-slot:default="scope">
            <el-col>
              <span :class="scope.row.amount ? (scope.row.amount.type == 1 ?'spurt_style':'breakeven_style') : 'breakeven_style'">{{ scope.row.payback ? scope.row.payback.value : '无' }}</span>
              <el-dropdown trigger="click" disabled style="margin-left: 10px">
            <span class="el-dropdown-link">
              {{ typeToString(scope.row.payback ? scope.row.payback.type : 0) }}
            </span>
              </el-dropdown>
            </el-col>
          </template>
        </el-table-column>

        <el-table-column
            prop="createdTime"
            label="创建时间"
            min-width="150"
            style="height: 40px;"
            align="center"
        >
          <template v-slot:default="scope">
                  <span style="margin-top: 35px">{{
                      scope.row.createdTime == null ? '' : CommonUtil.formatUTCDateString(scope.row.createdTime)
                    }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-col>
  </div>
</template>

<script setup lang="ts">

import CommonUtil from "@/utils/CommonUtil";
import {onMounted, ref} from "vue";
import {getSampleAll} from "@/api/SnapshotApi";

const snapData = ref<any[]>([])

const props = defineProps<{
  snapshotId: string;
  contractId: string;
}>()

function typeToString(type: number) {
  switch (type) {
    case 1:
      return '冲刺';
    case 2:
      return '保底';
    default:
      return '无';
  }
}


function getData() {
  let tempData = {
    extra: [{
      type: 'equal',
      field: 'snapshotId',
      value: props.snapshotId
    }]
  }

  getSampleAll(tempData).then(res => {
    if (res.code == 200) {
      snapData.value = res.list[0].shotContent
    }
  })
}

onMounted(() => {
  getData()
})

</script>

<style style scoped lang="scss">
.spurt_style {
  width: 100%;
  color: #3939f8;
}

.breakeven_style {
  width: 100%;
}

.content-business-forecastHistory {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>

