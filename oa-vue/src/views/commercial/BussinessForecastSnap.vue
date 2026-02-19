<template>
  <div class="container-forecastSnap">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business' }">PPL</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: 'commercial/business/contract/forecastSnap/:contractId' }">
          <div style="font-weight: bolder; color: #41b883">预测历史记录</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content-forecastSnap">
      <el-row style="height: 90%">
        <el-table highlight-current-row
                  :data="pageInfo.list"
                  :border="true"
                  element-loading-text="拼命加载中"
                  style="width: 100%; flex: 1; margin-top: 10px"
                  :stripe="true"
                  table-layout="fixed"
                  :scrollbar-always-on="true"
                  :cell-border="true">

          <el-table-column
              label="创建时间"
              align="center"
              prop="createdTime"
          >
            <template #default="scope">
              <span>{{ CommonUtil.formatUTCDateString(scope.row.createdTime) }}</span>
            </template>

          </el-table-column>
          <el-table-column
              label="创建用户"
              align="center"
              prop="createdUser">
            <template #default="scope">
              <span>{{ scope.row.createdUser.realName }}</span>
            </template>
          </el-table-column>
          <el-table-column
              label="类型"
              align="center"
              prop="snapshotType"
          >
            <template #default="scope">
              <span>{{ typeToString(scope.row.snapshotType) }}</span>
            </template>
          </el-table-column>
          <el-table-column
              label="操作"
              align="center">
            <template #default="scope">
              <el-button type="primary" text size="small"
                         @click="showContractInfo(scope.row.contractId,scope.row.snapshotId)">详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-row>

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

    <el-dialog style="width: 80%; height: 70%" destroy-on-close v-model="dialogShow" :show-close="false">
      <div class="container-business-forecast">
        <div style="width: 100%; height: 0; flex: 1; padding-bottom: 10px">
          <BusinessForecastHistory :contract-id="selectContractId"
                                   :snapshot-id="selectSnapshotId"></BusinessForecastHistory>
        </div>
      </div>
    </el-dialog>
  </div>

</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {listSnapshot} from "@/api/SnapshotApi";
import {ArrowRight} from "@element-plus/icons-vue";
import {useRoute} from "vue-router";
import CommonUtil from "../../utils/CommonUtil";
import {ElButton} from "element-plus";
import BusinessForecastHistory from "@/views/commercial/components/BusinessForecastHistory.vue";

const $route = useRoute()
const pageSizes = ref([10, 20, 30, 40, 50]);
const dialogShow = ref<boolean>(false)
const selectContractId = ref<string>("")
const selectSnapshotId = ref<string>("")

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

function typeToString(type: number) {
  switch (type) {
    case 1:
      return "商机";
    case 2:
      return "预测";
  }
}

function showContractInfo(contractId: string, snapshotId: string) {
  selectContractId.value = contractId
  selectSnapshotId.value = snapshotId
  dialogShow.value = true;
}


function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function getData() {
  form.extra.push({
    type: 'equal',
    field: 'quoteId',
    value: $route.params.contractId as string
  })

  listSnapshot(form).then((res: any) => {
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
    }
  })
}

onMounted(() => {
  getData()
})
</script>

<style scoped lang="scss">
.container-forecastSnap {
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .content-forecastSnap {
    width: 100%;
    height: calc(100% - 36px);
    padding: 12px;
    display: flex;
    flex-direction: column;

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

  .container-business-forecast {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  :deep(.el-dialog__body) {
    width: 100%;
    height: 100%;
  }

}
</style>