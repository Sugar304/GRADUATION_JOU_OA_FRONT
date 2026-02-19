<template>
  <el-card style="width: 100%; height: 100%;">
    <el-form
        :inline="true"
        :model="form"
        class="form-search"
        style="height: 32px; display: flex; justify-content: space-between; margin-bottom: 12px"
    >
      <el-row>
        <el-form-item>
          <el-select
              v-model="userId"
              placeholder="请选择用户"
              style="width: 200px"
              clearable
              filterable
          >
            <el-option
                v-for="item in userOptions"
                :key="item.userId"
                :label="`${item.realName}(${item.username})`"
                :value="item.userId"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select
              v-model="status"
              placeholder="请选择请求状态"
              style="width: 180px"
              clearable
              filterable
          >
            <el-option
                label="SUCCESS"
                :value="1"
            >
            </el-option>
            <el-option
                label="FAILED"
                :value="0"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
            <el-input v-model="url" placeholder="请输入url">

            </el-input>
        </el-form-item>

        <el-form-item>
          <el-button
              type="primary"
              @click="getData()"
              style="width: 70px; height: 32px"
          >
            <el-icon>
              <Search/>
            </el-icon>
            <span style="font-size: 13px; margin-left: 4px">搜索</span>
          </el-button>
        </el-form-item>
      </el-row>
    </el-form>

    <el-table :data="pageInfo.list" fit
              border
              :highlight-current-row="true"
              style="width: 100%; height: 100%">
      <el-table-column type="expand">
        <template #default="props">
          <el-row style="width: 100%; padding: 10px 20px;">
            <el-table class="table-expand" :data="props.row.sql_" :border="true"
                      header-row-class-name="header-expand"
                      style="width: 100%;">
              <el-table-column label="SQLID" prop="sqlId" min-width="120"/>
              <el-table-column label="SQL" prop="sql" min-width="150" show-overflow-tooltip>
                <template v-slot:default="scope">
                  <el-text truncated>{{ scope.row.sql }}</el-text>
                </template>
              </el-table-column>
              <el-table-column label="Result" prop="result" min-width="30"/>
              <el-table-column label="时间" prop="timestamp">
                <template v-slot:default="scope">
                  {{ CommonUtil.formatDateString(Number(scope.row.timestamp)) }}
                </template>
              </el-table-column>
            </el-table>
          </el-row>
        </template>
      </el-table-column>
      <el-table-column label="URL" prop="url" min-width="100"/>
      <el-table-column label="数据" prop="data" show-overflow-tooltip>
        <template v-slot:default="scope">
          <el-text truncated type="warning">{{ JSON.stringify(scope.row.data) }}</el-text>
        </template>
      </el-table-column>
      <el-table-column label="用户工号" prop="user.username"/>
      <el-table-column label="用户姓名" prop="user.realName"/>
      <el-table-column label="状态" prop="status">
        <template v-slot:default="scope">
          <el-tag v-if="scope.row.status == 1" type="success">success</el-tag>
          <el-tag v-if="scope.row.status == 0" type="danger">failed</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="brief"/>
      <el-table-column label="时间" prop="createdTime">
        <template v-slot:default="scope">
          {{ CommonUtil.formatDateString(scope.row.createdTime).slice(0, -3) }}
        </template>
      </el-table-column>
    </el-table>
    <el-row class="pagination-container">
      <el-pagination :current-page="form.page" :page-size="form.limit" :page-sizes="pageSizes"
                     :total="pageInfo.totalCount" size="small"
                     layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                     @size-change="handleSizeChange"/>
    </el-row>
  </el-card>
</template>

<script setup lang="ts">

import {onMounted, reactive, ref, watch} from "vue";
import {listLog} from "@/api/SysLogApi";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleUser} from "@/api/UserApi";

const props = defineProps<{
  activeTab: string;
}>();

const columns = ref<{
  label: string,
  prop: string
}[]>([])

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageSizes = ref([
  10, 20, 30, 40, 50
])

const pageInfo = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[],
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const userId = ref<string>('')

const status = ref<number | null>(null)

const url = ref<string>('')

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

function handleCurrentChange(val: number) {
  form.page = val
  getData()
}

function handleSizeChange(val: number) {
  form.limit = val
  getData()
}

function getUserOptions() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

function getData() {
  form.extra = []
  if (userId.value && userId.value.length) {
    form.extra.push({
      type: 'equal',
      field: 'userId',
      value: userId.value,
    });
  }
  if (status.value) {
    form.extra.push({
      type: 'equal',
      field: 'status',
      value: status.value,
    });
  }
  if (url.value && url.value.length) {
    form.extra.push({
      type: 'like',
      field: 'url',
      value: url.value,
    });
  }
  listLog(form).then((res) => {
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list;
    }
  })
}

watch(() => props.activeTab, () => {
  if (props.activeTab == 'logger') {
    getUserOptions()
    getData()
  }
}, {
  immediate: true
})
</script>

<style scoped lang="scss">
.el-card {
  border: none;

  :deep(.el-card__body) {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 0;
    border: none;

    .form-search {
      .el-form-item {
        margin-bottom: 0;
      }
    }

    .table-expand {
      :deep(.header-expand) {
        .el-table__cell {
          background-color: #e2edf8;

          .cell {
            font-weight: 500;
            text-align: center;
          }
        }
      }

      :deep(.el-table__cell) {
        background-color: rgba(132, 239, 227, 0.06);
      }
    }

    .header-expand {
      background-color: #2c3e50;
    }

    .pagination-container {
      width: 100%;
      padding-top: 8px;
      padding-right: 20px;
      padding-left: 20px;
      justify-content: end;
    }
  }
}
</style>