<template>
  <div class="container-user">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/Customer' }">
          <div style="font-weight: bolder; color: #41b883">客户管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-container class="content-page" style="display: flex; flex-direction: column; flex: 1">
      <el-row>
        <el-input
            v-model="searchValue"
            placeholder="输入客户/销售名称"
            clearable
            style="width: 200px;"
            @clear="clearSearch"
            @keyup.enter="getData()"
        ></el-input>

        <el-button
            type="primary"
            icon="Search"
            @click="getData()"
            style="width: 100px; margin-left: 20px"
        >搜索
        </el-button>

        <el-button
            type="primary"
            icon="Plus"
            @click="showAddDialog()"
            style="width: 100px; margin-left: 20px"
        >新增客户
        </el-button>
      </el-row>
      <el-table
          :data="pageInfo.list"
          border
          stripe
          v-loading="loading"
          style="width: 100%; flex: 1; margin-top: 10px"
      >
        <el-table-column
            prop="customerName"
            label="客户名称"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="lob.lobName"
            label="业务线"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="sale.realName"
            label="销售负责人"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="contacts"
            label="客户方联系人"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="position"
            label="客户方联系人职位"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="contactInformation"
            label="客户方联系方式"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            prop="brief"
            label="备注"
            align="center"
            min-width="80"
        >
        </el-table-column>

        <el-table-column
            align="center"
            prop="opeation"
            label="操作"
            width="150"
            fixed="right"
        >
          <template v-slot:default="scope">
            <el-button @click="showDialog(scope.row.customerId)" size="small">详情</el-button>
            <el-button size="small" type="danger" @click="deleteById(scope.row.customerId)">删除</el-button>
          </template>
        </el-table-column>

      </el-table>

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

      <AddCustomerDialog
          v-model:visible="addDialogVisible"
          @success="handleCustomerAdded"
      />

      <el-dialog v-model="dialogVisible" width="60%" :destroy-on-close="true" :show-close="false"
                 style="border-radius: 10px;">
        <CustomerDetail :customer-id="currentCustomer" @refresh="getData()"></CustomerDetail>
      </el-dialog>

    </el-container>
  </div>
</template>

<script setup lang="ts">

import {ArrowRight, Avatar, Help, OfficeBuilding, Phone, User} from "@element-plus/icons-vue";
import {computed, onMounted, onUnmounted, reactive, ref} from "vue";
import {getSampleUser} from "@/api/UserApi";
import {deleteCustomer, listCustomer, saveCustomer} from "@/api/CustomerApi";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {listLob} from "@/api/LobApi";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import CustomerDetail from "@/views/commercial/components/CustomerDetail.vue";
import {deleteDivision} from "@/api/ProjectApi";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'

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
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const searchValue = ref<string>("");

const loading = ref<boolean>(false)

const addDialogVisible = ref<boolean>(false)

const currentCustomer = ref<string | null>(null)

const dialogVisible = ref<boolean>(false)

const iconStyle = computed(() => {
  const marginMap = {
    large: '8px',
    default: '6px',
    small: '4px',
  }
  return {
    marginRight: '28px',
  }
})
const lobDataList = ref<any[]>([])

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const pageSizes = ref([10, 20, 30, 40, 50]);

const CURRENT_SEARCH_KEY = 'customer_current_search';

function handleCustomerAdded(newCustomer: {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}) {
  getData();
}
const clearSearch = () => {
  searchValue.value = '';
  form.extra = [];
  // 清除当前搜索保存
  localStorage.removeItem(CURRENT_SEARCH_KEY);
  // 重新加载数据
  getData();
};
function showAddDialog() {
  addDialogVisible.value = true;
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function deleteById(customerId: string) {
  ElMessageBox.confirm('确认删除该客户?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    deleteCustomer(customerId).then((res) => {
      if (res.code == 200) {
        getData()
        ElMessage.warning({
          message: "删除客户成功",
        });
      }
    });
  })
}

function initData() {
  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
    }
  })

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
  loading.value = true
  if (!searchValue.value || searchValue.value.trim() === '') {
    form.extra = [];
  } else{
    form.extra = [
      {
        type: 'or',
        value: [{
          field: 'customerName',
          type: 'like',
          value: searchValue.value
        }, {
          field: "sale",
          type: 'like',
          value: searchValue.value
        }],
      }
    ];
  }

  listCustomer(form).then(res => {
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list;
      saveSearchState();
    }

    loading.value = false
  })

}


const showDialog = (customerId: string) => {
  currentCustomer.value = customerId;
  dialogVisible.value = true
}

onMounted(() => {
  // 总是初始化数据
  initData();

  // 加载保存的搜索词
  const savedSearch = localStorage.getItem(CURRENT_SEARCH_KEY);
  if (savedSearch) {
    searchValue.value = savedSearch;
  }

  // 总是获取数据
  getData();
})
const saveSearchState = () => {
  // 保存当前搜索
  localStorage.setItem(CURRENT_SEARCH_KEY, searchValue.value);
  console.log('cun')

};


</script>

<style scoped lang="scss">
.container-user {
  //min-height: 85%;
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

  .pagination-container {
    width: 100%;
    padding-top: 8px;
    padding-right: 20px;
    padding-left: 20px;
    justify-content: end;

    .cell-item {
      display: flex;
      align-items: center;
    }
  }
}
</style>