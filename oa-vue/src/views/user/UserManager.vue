<template>
  <div class="container-user">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/user' }">
          <div style="font-weight: bolder; color: #41b883">用户管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row style="align-items: center">
      <el-input
          v-model="realName"
          placeholder="输入用户名"
          clearable
          style="width: 200px;"
          @clear="clearSearch"
          @keyup.enter="getData()"
      ></el-input>
      <el-tree-select
          v-model="deptIds"
          class="fixed-select"
          placeholder="请选择用户分组"
          :data="deptOptions"
          multiple
          filterable
          clearable
          show-checkbox
          :render-after-expand="false"
          :default-expand-all="true"
          :check-strictly="true"
          :check-on-click-node="true"
          :collapse-tags="true"
          :collapse-tags-tooltip="true"
          :teleported="true"
          popper-class="popper"
          style="width: 350px; line-height: 20px; margin-left: 20px"
      >
        <template v-slot="data">
          <div style="font-size: 13px">
            {{ data.data.label }}
          </div>
        </template>
      </el-tree-select>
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
      >新增用户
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
          prop="username"
          label="工号"
          align="center"
          min-width="60"
      >
      </el-table-column>
      <el-table-column
          prop="realName"
          label="姓名"
          align="center"
          min-width="70"
      >
      </el-table-column>

      <el-table-column
          prop="realName"
          label="性别"
          align="center"
          min-width="50"
      >
        <template #default="scope">
          <el-row style="align-items: center; width: 100%; height: 20px">
            <el-icon v-if="scope.row.gender" :color="'#00c1fd'">
              <Male/>
            </el-icon>
            <el-icon v-else :color="'#f59eff'">
              <Female/>
            </el-icon>
            <el-text
                :style="{marginLeft: '5px', textAlign: 'center', fontSize: '13px', fontWeight: 'blod', color: scope.row.gender === 1 ? '#00c1fd' : '#f59eff'}">
              {{ scope.row.gender === 1 ? '男' : '女' }}
            </el-text>
          </el-row>
        </template>
      </el-table-column>
      <el-table-column
          prop="lobName"
          label="业务线"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="dept.deptName"
          label="部门"
          align="center"
      >
        <template #default="scope">
          <span style="font-size: 12px;" v-if="scope.row.dept.fatherDeptName">({{scope.row.dept.fatherDeptName}})</span>
          <div>{{scope.row.dept.deptName}}</div>
        </template>
      </el-table-column>
      <el-table-column
          prop="resourceGroup"
          label="资源组"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="brief"
          label="职级"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="excelModules"
          label="擅长领域"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="roleNames"
          label="角色"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="email"
          label="邮箱"
          align="center"
      >
      </el-table-column>
      <el-table-column
          prop="telephone"
          label="手机"
          align="center"
      >
      </el-table-column>

      <el-table-column
          prop="officeAddress"
          label="办公地址"
          align="center"
          width="100"
      >
      </el-table-column>
      <el-table-column
          prop="status"
          label="状态"
          align="center"
          width="100"
      >
        <template v-slot:default="scope">
          <el-tag type="info" v-if="scope.row.status === -1">
            禁用
          </el-tag>
          <el-tag type="primary" v-else-if="scope.row.status === 1">
            正常
          </el-tag>
          <el-tag type="danger" v-else-if="scope.row.status === 0">
            离职
          </el-tag>
          <el-tag type="primary" v-else-if="scope.row.status === 2">
            正常
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column
          align="center"
          prop="opeation"
          label="操作"
          width="150"
          fixed="right"
      >
        <template v-slot:default="scope">
          <el-button @click="showDialog(scope.row.userId)" size="small">详情</el-button>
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
  </div>
  <el-dialog v-if="currentUser" v-model="dialogVisible" width="60%" :destroy-on-close="true" :show-close="false"
             append-to="#home-content" style="border-radius: 10px;">
    <UserInfoDialog :user-id="currentUser" @refresh="getData()"></UserInfoDialog>
  </el-dialog>

  <el-dialog v-model="addDialogVisible" width="60%" :destroy-on-close="true" :show-close="false"
             style="border-radius: 10px;">
    <UserAddDialog :active-tab=true @refresh="getData()" @close="closeAddDialog()"></UserAddDialog>
  </el-dialog>
</template>
<script setup lang="ts">
import {nextTick, onMounted, reactive, ref, watch} from "vue";
import {listUsers} from "@/api/UserApi";
import UserInfoDialog from "@/views/user/components/UserInfoDialog.vue";
import UserAddDialog from "@/views/user/components/UserAddDialog.vue";
import {getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions, collectAllSubDeptIds} from "@/utils/TreeBuilder";
import {ArrowRight, Male} from "@element-plus/icons-vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import type {ElForm} from "element-plus";
import {getAllModule} from "@/api/ModuleApi";
import ModuleEntity from "@/model/entity/ModuleEntity";

// const props = defineProps<{
//   active: string
// }>()
const deptIds = ref<string[]>([])
const realName = ref<string>("");
const loading = ref<boolean>(false)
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

const pageSizes = ref([10, 20, 30, 40, 50]);

const dialogVisible = ref<boolean>(false)

const addDialogVisible = ref<boolean>(false)

const currentUser = ref<string | null>(null)

const deptOptions = ref<any[]>([])

const allDepts = ref<any[]>([])

const resourceGroup = ref<
    { code: number, value: string }[]
>(
    [{code: 0, value: "BSP"},
      {code: 1, value: "应用"},
      {code: 2, value: "系统框架"},
      {code: 3, value: "兼容组件"},
      {code: 4, value: "测试"},
      {code: 5, value: "质量"}]
)

const allModuleOptions = ref<ModuleEntity[]>([])

function clearSearch() {
  realName.value = "";
  form.extra = [];
}

const showDialog = (userId: string) => {
  currentUser.value = userId;
  dialogVisible.value = true
}

const showAddDialog = () => {
  addDialogVisible.value = true
}

function closeAddDialog() {
  addDialogVisible.value = false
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
  loading.value = true
  form.extra = []
  if (realName.value && realName.value.trim() != '') {
    form.extra.push({
      field: 'realName',
      type: 'like',
      value: realName.value
    })
  }
  if (deptIds.value && deptIds.value.length) {
    form.extra.push({
      field: 'deptId',
      type: 'in',
      value: deptIds.value
    })
  }
  listUsers(form).then(res => {
    console.log(form)
    console.log(res)
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list.map((item: any) => {
        const moduleIds = item.excelModules
            ? JSON.parse(item.excelModules.replace(/\\/g, '')).map((id: any) => {
              if (id === null || id === undefined || !/^\d+$/.test(String(id))) {
                console.warn('无效的 moduleId:', id);
                return null;
              }
              return BigInt(id);
            }).filter((id: bigint | null) => id !== null)
            : [];

        const moduleNames = moduleIds
            .map((id: any) => {
              const module = allModuleOptions.value.find(m =>
                  BigInt(m.moduleId) === id
              );
              return module?.moduleName || '未知模块';
            })
            .join(', ');

        const index = item.resourceGroup ? Number(item.resourceGroup) : null
        return {
          ...item,
          resourceGroup: index ? resourceGroup.value[index]?.value : '',
          excelModules: moduleNames
        };
      });
    }
    loading.value = false
  })
}

function initData() {
  // getRelativeDept(storage.get(Constants.STORAGE_USER).deptId).then(res => {
  //   if (res.code === 200) {
  //     deptOptions.value = buildDeptTreeOptions(res.list)
  //   }
  // })
  getAllDepts({extra:[]}).then((res) => {
    allDepts.value = res.list
    if (res.code === 200) {
      deptOptions.value = buildDeptTreeOptions(res.list)
    }
  })

  getAllModule().then((res) => {
    if (res.code == 200) {
      allModuleOptions.value = res.list
    }
  })
}

// watch(() => props.active, (value, oldValue, onCleanup) => {
//   if (props.active === 'user') {
//     initData()
//     getData()
//   }
// }, {
//   immediate: true
// })

onMounted(() => {
  initData()
  getData()
})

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
  }
}
</style>