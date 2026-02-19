<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/authority' }">
          <div style="font-weight: bolder; color: #41b883">权限管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-tabs v-model="activeTab">
      <el-tab-pane label="角色列表" :active-tab="activeTab" name="role">
        <el-col class="content">
          <el-table
              :data="roleInfo.list"
              highlight-current-row
              v-loading="loading"
              :border=true
              element-loading-text="拼命加载中"
              style="width: 100%; flex: 1"
              :stripe=true
          >
            <el-table-column
                label="角色编号"
                align="center"
                prop="roleSerial"
            >
            </el-table-column>
            <el-table-column
                label="角色名称"
                align="center"
                prop="roleName"
            >
            </el-table-column>
            <el-table-column
                label="角色状态"
                align="center"
                prop="status"
            >
              <template v-slot:default="scope">
                {{ scope != 1 ? '正常' : '废弃' }}
              </template>
            </el-table-column>
            <el-table-column
                align="center"
                prop="opeation"
                label="操作"
                width="100"
                fixed="right"
            >
              <template v-slot:default="scope">
                <el-button
                    size="small"
                    @click="toRoleDetail(scope.$index)"
                >详情
                </el-button>
              </template>
            </el-table-column>

          </el-table>
          <!-- 分页组件 -->
          <el-row class="pagination-container">
            <el-pagination
                :current-page="formRole.page"
                :page-size="formRole.limit"
                :page-sizes="pageSizes"
                :total="roleInfo.totalCount"
                size="small"
                layout="total, sizes, prev, pager, next, jumper"
                @current-change="roleCurrentChange"
                @size-change="roleSizeChange"
            />
          </el-row>
        </el-col>
      </el-tab-pane>
      <el-tab-pane label="权限列表" :active-tab="activeTab" name="permission">
        <el-col class="content-list">
<!--          <el-form-->
<!--              :inline="true"-->
<!--              style="height: 32px"-->
<!--          >-->
<!--            <el-form-item>-->
<!--              <el-button style="width: 80px" @click="dialogVisible_Add = true">-->
<!--                新增-->
<!--              </el-button>-->
<!--              <el-dialog v-model="dialogVisible_Add">-->
<!--                <div-->
<!--                    style="display: flex;width: 100%;margin-left: 15%; flex-direction: column;justify-content: space-between;">-->
<!--                  <el-form-->
<!--                      ref="permissionRef"-->
<!--                      :rules="permissionRules"-->
<!--                      :model="permissionForm"-->
<!--                  >-->
<!--                    <el-form-item-->
<!--                        label="权限编号:"-->
<!--                        prop="permissionSerial"-->
<!--                        label-width="20%"-->
<!--                    >-->
<!--                      <el-input-->
<!--                          size="large"-->
<!--                          placeholder="请输入权限编号"-->
<!--                          v-model="permissionForm.permissionSerial"-->
<!--                          style="width: 350px"-->
<!--                      ></el-input>-->
<!--                    </el-form-item>-->
<!--                    <el-form-item-->
<!--                        label="权限名称:"-->
<!--                        prop="brief"-->
<!--                        style="margin-top: 10px"-->
<!--                        label-width="20%"-->
<!--                    >-->
<!--                      <el-input-->
<!--                          size="large"-->
<!--                          placeholder="请输入权限名称"-->
<!--                          v-model="permissionForm.permissionName"-->
<!--                          style="width: 350px"-->
<!--                      ></el-input>-->
<!--                    </el-form-item>-->

<!--                    <el-form-item-->
<!--                        label="URL映射:"-->
<!--                        prop="brief"-->
<!--                        style="margin-top: 10px"-->
<!--                        label-width="20%"-->
<!--                    >-->
<!--                      <el-input-->
<!--                          size="large"-->
<!--                          placeholder="请输入URL映射"-->
<!--                          v-model="permissionForm.url"-->
<!--                          style="width: 350px"-->
<!--                      ></el-input>-->
<!--                    </el-form-item>-->

<!--                  </el-form>-->
<!--                </div>-->
<!--                <template #footer>-->
<!--                  <div-->
<!--                      style="margin-top: 50px;"-->
<!--                  >-->
<!--                    <el-button @click="close()">取消</el-button>-->
<!--                    <el-button-->
<!--                        type="primary"-->
<!--                        @click="submitPermission()"-->
<!--                    >提交-->
<!--                    </el-button>-->
<!--                  </div>-->
<!--                </template>-->
<!--              </el-dialog>-->
<!--            </el-form-item>-->
<!--          </el-form>-->
          <el-table
              :data="pageInfo.list"
              highlight-current-row
              v-loading="loading"
              :border=true
              element-loading-text="拼命加载中"
              style="width: 100%; height: 0; flex: 1"
              :stripe=true
          >
            <el-table-column
                label="权限编号"
                align="center"
                prop="permissionSerial"
            >
            </el-table-column>

            <el-table-column
                label="权限名称"
                align="center"
                prop="permissionName"
            >
            </el-table-column>

            <el-table-column
                label="URL映射"
                align="center"
                prop="url"
            >
            </el-table-column>

            <el-table-column
                label="权限备注"
                align="center"
                prop="brief"
            >
            </el-table-column>

            <el-table-column
                label="权限状态"
                align="center"
                prop="status"
            >
              <template v-slot:default="scope">
                <el-tag v-if="scope.row.status" type="success">
                  启用
                </el-tag>
                <el-tag v-else type="danger">
                  禁用
                </el-tag>
              </template>
            </el-table-column>

            <el-table-column
                align="center"
                prop="opeation"
                label="操作"
                width="100"
                fixed="right"
            >
              <template v-slot:default="scope">
                <el-button
                    size="small"
                    @click="toPermissionDetail(scope.$index)"
                >详情
                </el-button>
              </template>
            </el-table-column>

          </el-table>
          <!-- 分页组件 -->
          <el-row class="pagination-container">
            <el-pagination
                :current-page="formPermission.page"
                :page-size="formPermission.limit"
                :page-sizes="pageSizes"
                :total="pageInfo.totalCount"
                size="small"
                layout="total, sizes, prev, pager, next, jumper"
                @current-change="handleCurrentChange"
                @size-change="handleSizeChange"
            />
          </el-row>
        </el-col>
      </el-tab-pane>
    </el-tabs>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from '@element-plus/icons-vue'
import {onMounted, reactive, ref} from "vue";
import {listPermission, savePermission} from "@/api/SysPermissionApi";
import {useRouter} from "vue-router";
import {ElMessage, type FormInstance} from "element-plus";
import PermissionEntity from "@/model/entity/PermissionEntity";
import {listRole} from "@/api/RoleApi";

const loading = ref(false);

const formRole = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const formPermission = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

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

const roleInfo = reactive<{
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

const activeTab = ref<string>("role");

const pageSizes = ref([10, 20, 30, 40, 50]);

const $router = useRouter();

const dialogVisible_Add = ref<boolean>(false);

const permissionRef = ref<FormInstance | null>(null);

const permissionForm = ref<PermissionEntity>(
    {
      permissionId: '',
      permissionSerial: '',
      permissionName: '',
      url: ''
    }
)
const permissionRules = {
  customerName: [{required: true, message: "请输入客户名称", trigger: "blur"}],
}

function handleCurrentChange(val: number) {
  formPermission.page = val;
  getData();
}

function handleSizeChange(val: number) {
  formPermission.limit = val;
  getData();
}


function roleCurrentChange(val: number) {
  formRole.page = val;
  getData();
}

function roleSizeChange(val: number) {
  formRole.limit = val;
  getData();
}


function toPermissionDetail(row: number) {
  $router.push({
    path: `/home/authority/permissionDetail/${pageInfo.list[row].permissionId}`, // 传递的是divisionId
  });
}

function toRoleDetail(row: number) {
  $router.push({
    path: `/home/authority/roleDetail/${roleInfo.list[row].roleId}`,
    query: { triggerFetch: "true" } // 添加查询参数
  });
}


function close() {
  dialogVisible_Add.value = false;
}

const moduleMaxIds = ref<any>({});

const modulePrefixes = {
  '权限管理': 1000,
  '角色管理': 1010,
  '用户管理': 2000,
  '项目管理': 2010,
  '项目类型管理': 2020,
  '部门管理': 2030,
  '硬件管理': 2050,
  '资产管理': 2060,
  '考勤管理': 2070,
  '消息管理': 2080,
  '项目评估管理': 2090,
  // 可以根据需要添加更多的模块和前缀
}

const moduleOptions = ref<{
  moduleName: string;
  value: number;
}[]>([
  {moduleName: '权限管理', value: 1000},
  {moduleName: '角色管理', value: 1010},
  {moduleName: '用户管理', value: 2000},
  {moduleName: '项目管理', value: 2010},
  {moduleName: '项目类型管理', value: 2020},
  {moduleName: '部门管理', value: 2030},
  {moduleName: '硬件管理', value: 2050},
  {moduleName: '资产管理', value: 2060},
  {moduleName: '考勤管理', value: 2070},
  {moduleName: '消息管理', value: 2080},
  {moduleName: '项目评估管理', value: 2090},
  // 可以根据需要添加更多的模块和前缀
]);

/*function updateModuleMaxIds(permissions) {
  const tempModuleMaxIds = {};

  permissions.forEach(permission => {
    // 正确地提取模块的起始ID（例如，对于20901，正确的提取应该是20900）
    const modulePrefix = parseInt(permission.permissionId, 10);
    const moduleBaseId = Math.floor(modulePrefix / 100) * 100; // 获取模块的基数，例如20901变为20900

    // 更新模块下的最大功能ID
    const currentFunctionId = modulePrefix - moduleBaseId; // 计算当前ID在模块内的序号
    tempModuleMaxIds[moduleBaseId] = Math.max(tempModuleMaxIds[moduleBaseId] || 0, currentFunctionId);

  });

  moduleMaxIds.value = tempModuleMaxIds;
}*/
function updateModuleMaxIds() {
  let permissions: any[] = [];

  const formTemplete = reactive<{
    page: number;
    limit: number;
    extra: any[];
  }>({
    page: 1,
    limit: 100,
    extra: [],
  });

  listPermission(formTemplete).then((res) => {
    permissions = res.page.list

    // 用于存储每个模块当前最大功能编号的对象
    const tempModuleMaxIds: any = {};
    permissions.forEach(permission => {
      const id = parseInt(permission.permissionId, 10);

      // 找到最接近的、小于当前ID的百位数（即模块的起始ID）
      let modulePrefix: number = Math.floor(id / 100) * 100;

      // 如果当前ID不是以00结尾，说明它是一个具体功能，我们需要找到它所属模块的起始ID
      if (id % 100 !== 0) {
        // 寻找一个以00结尾的ID
        while (modulePrefix % 100 !== 0) {
          modulePrefix -= 100; // 减去100，直到找到一个以00结尾的ID
        }
      }

      // 更新该模块下的最大功能编号
      tempModuleMaxIds[modulePrefix.toString()] = Math.max(tempModuleMaxIds[modulePrefix.toString()] || 0, id - modulePrefix);
    })
    // 更新响应式的 moduleMaxIds 对象
    moduleMaxIds.value = tempModuleMaxIds;
  });

}

function generatePermissionId(permissionName: string) {
  let moduleBaseId;
  // 遍历 modulePrefixes 的每个项
  for (const [key, prefix] of Object.entries(modulePrefixes)) {
    // 移除模块名称中的“管理”并创建一个不区分大小写的正则表达式
    const moduleKeyWithoutManagement = key.replace('管理', '');
    const regex = new RegExp(`^${moduleKeyWithoutManagement}`, 'ig'); // 确保匹配权限名称的开头

    // 测试当前权限名称或去掉“新增”后的名称是否匹配正则表达式
    if (regex.test(permissionName) || regex.test(permissionName.replace('新增', ''))) {
      moduleBaseId = prefix;
      break;
    }
  }

  if (!moduleBaseId) {
    throw new Error('未知的权限模块名称');
  }

  // 找到模块前缀后，获取当前模块的最大ID并生成新的ID
  const currentMaxId = (moduleMaxIds.value[moduleBaseId] || 0) + 1;
  const newId = moduleBaseId + currentMaxId;
  return newId;
}

/*function generatePermissionId(permissionName) {
  // 遍历 modulePrefixes 的每个项，检查 permissionName 是否包含除“管理”外的完整名称
  for (const [key, prefix] of Object.entries(modulePrefixes)) {
    // 取出模块名称中“管理”前的名称
    const moduleKeyWithoutManagement = key.replace('管理', '');
    // 检查 permissionName 是否包含该模块名称
    if (permissionName.includes(moduleKeyWithoutManagement)) {
      // 如果找到匹配的模块名称，获取当前模块的最大ID
      const currentMaxId = moduleMaxIds.value[prefix] || 0;
      // 生成新的ID
      const newId = `${prefix + currentMaxId + 1}`;
      return newId;
    }
  }
  // 如果没有找到匹配的模块名称，抛出错误
  throw new Error('未知的权限模块名称');
}*/

async function submitPermission() {
  if (await permissionRef.value?.validate()) {
    dialogVisible_Add.value = false;

    /*    // 调用 getData 更新现有最大ID
        await getData();
        // 生成新的权限ID
        const newPermissionId = generatePermissionId(permissionForm.value.permissionName);
        // 将新生成的ID设置到表单中
        permissionForm.value.permissionId = newPermissionId;*/
    savePermissionInfo();

    // 保存新权限
  } else {
    ElMessage.error({
      message: '填写权限信息错误'
    })
  }
}

function savePermissionInfo() {
  //生成
  savePermission(permissionForm.value).then((res) => {
    if (res.code == 200) {
      ElMessage.success({
        message: "新建权限成功",
      });
      getData();
    }
  })
}

function getListRole() {
  listRole(formRole).then((res) => {
    if (res.code == 200) {
      roleInfo.totalCount = res.page.totalCount;
      roleInfo.pageSize = res.page.pageSize;
      roleInfo.totalPage = res.page.totalPage;
      roleInfo.currPage = res.page.currPage;
      roleInfo.list = res.page.list;
    }
  })
}

function getPermission() {
  listPermission(formPermission).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list;
      //updateModuleMaxIds();
    }
  })
}

function getData() {
  loading.value = true;

  if (activeTab.value == 'role') {
    getListRole();
  } else {
    getPermission()
  }

  loading.value = false;
}

onMounted(() => {
  getListRole();
  getPermission()
});

</script>

<style scoped lang="scss">
.container {
  //min-height: 85%;
  width: 100%;
  height: 100%;
  padding-left: 12px;
  padding-right: 12px;
  display: flex;
  flex-direction: column;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;
  }

  .el-tabs {
    width: 100%;
    height: 0;
    flex: 1;
    .el-tabs__content {
      flex: 1;
      width: 100%;
      height: 100%;
    }

    :deep(.el-tab-pane) {
      display: flex;
      width: 100%;
      height: 100%;
      .content-list {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;

      }
    }
  }


  .pagination-container {
    width: 100%;
    padding-left: 20px;
    padding-right: 20px;
    justify-content: end;

    .el-pagination {
      margin-top: 10px;
      margin-bottom: 10px;
    }
  }

  .content {
    width: 100%;
    height: calc(100% - 120px);
    display: flex;
    flex-direction: column;


  }
}
</style>