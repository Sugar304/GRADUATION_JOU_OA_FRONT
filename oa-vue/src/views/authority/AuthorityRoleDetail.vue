<template>

  <el-col class="container">
    <el-row class="content-fixed" style="height: 36px">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/authority' }">
          <div style="font-weight: bolder ">权限管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/authority/roleDetail' }">
          <div style="font-weight: bolder; color: #41b883">权限详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-col class="content">
      <el-card style="margin: 50px">
        <el-row v-if="currentPage == 'main'">
          <el-text class="text-title" style="position: absolute; top: 0; left: 0;">
            {{ roleInfo.roleName }}
          </el-text>
          <el-divider/>
          <el-button  style="position: absolute; top: -10px; right: 0;" @click="toRolePermission()">
            角色权限管理
          </el-button>
          <!-- 添加 slot="default" 属性 -->
          <el-text class="text-title" slot="default" @click="toRuleUser()">
            成员
          </el-text>
        </el-row>
        <el-col v-else>
          <el-row v-if="currentPage == 'role_permission'">
            <el-row style="width: 100%">
              <el-button @click="toRuleUser()" style="margin-right: 76%">返回</el-button>
              <el-button v-if="showCheck" @click="exitEdit()">取消</el-button>
              <el-button v-else @click="toEdit()">编辑</el-button>
              <el-button v-if="showCheck" @click="submit()">确定修改权限</el-button>
            </el-row>
            <el-text class="text-title">
              角色权限管理-{{ roleInfo.roleName }}
            </el-text>
            <el-divider/>
            <div v-for="(group) in Object.keys(groups)" style="margin-left: 3%; width: 100%">
              <el-text class="text-title"> {{ group }}</el-text>
              <el-row>
                <div v-for="(item, index) in groups[group]" :key="item.permissionId">
                  <el-row v-if="!showCheck && item.isSelected || showCheck "
                          style="height: 35px; display: flex; justify-content: center; align-items: center;margin-top: 7px">
                    <el-badge style="min-width: 300px; display: flex">
                      <el-row style="display: flex">
                        <el-checkbox style="width: 20px" :disabled="!showCheck"
                                     v-if="showCheck"
                                     v-model="item.isSelected"></el-checkbox>
                        <el-tooltip :content="item.brief" effect="customized">
                          <el-text @click="toPermissionDetail(item)">{{ item.permissionName }}</el-text>
                        </el-tooltip>
                        <el-dropdown v-if="item.isSelected " :disabled="!showCheck" @command="handleCommand">
                         <span :style="{ fontSize: '11px' }">
                          {{ item.scope?.brief }}
                          <el-icon><arrow-down/></el-icon>
                        </span>
                          <template #dropdown>
                            <el-dropdown-menu>
                              <div v-for="(scope, index) in scopes.filter(val => item.scopes.includes(val.scopeId))">
                                <el-dropdown-item
                                    :command="{ item, scope }">{{ scope.brief }}
                                </el-dropdown-item>
                              </div>
                            </el-dropdown-menu>
                          </template>
                        </el-dropdown>
                      </el-row>
                    </el-badge>
                  </el-row>

                </div>
              </el-row>
              <el-divider/>
            </div>

          </el-row>
          <el-row v-else-if="currentPage == 'role_user'">
            <el-text class="text-title" style="position: absolute; top: 0; left: 0;">
              {{ roleInfo.roleName }}
            </el-text>
            <el-divider/>
            <el-button  style="position: absolute; top: -10px; right: 0;" @click="toRolePermission()">
              角色权限管理
            </el-button>

            <el-row style="width: 100%">
<!--              <el-button @click="back()" style="margin-right: 76%">返回</el-button>-->
              <el-button style="position: absolute; top: 0px; right: 15px ;" @click="addUserVisable = !addUserVisable">添加用户</el-button>
            </el-row>
            <el-text class="text-title">
              成员管理
            </el-text>

            <el-row style="width: 100%">
              <RoleUserList :roleUser="roleUser" :deptOptions="deptOptions" @getUserData="getUserData"
                            style="width: 100%"></RoleUserList>
            </el-row>
          </el-row>
        </el-col>

        <el-dialog v-model="showAncillary">
          <el-col>
            <el-row>
              <el-text>请选择依赖用户</el-text>
            </el-row>
            <el-select
                v-model="dependeUser.scope.userId"
                placeholder="请选择依赖用户"
                style="width: 350px"
                filterable
                clearable
            >
              <el-option
                  v-for="item in userOptions"
                  :key="item.userId"
                  :label="`${item.realName}(${item.username})`"
                  :value="item.userId"
              >
              </el-option>
            </el-select>
          </el-col>
          <template #footer>
            <div
                style="margin-top: 50px;"
            >
              <el-button @click="close()">取消</el-button>
              <el-button
                  @click="chooseDependUser()"
              >确定
              </el-button>
            </div>
          </template>
        </el-dialog>

        <el-dialog v-model="showWarn">
          <el-col>
            <el-row>
              <el-icon>
                <Warning/>
              </el-icon>
              <el-text type="warning" style="bottom: 30px">以下权限未配置,请选择权限范围</el-text>
            </el-row>
            <el-row>
              <div v-for="item in warningItem" style="margin-top: 20px;">
                <el-text @click="clickLink()" style="margin-right: 3px">{{ item.permissionName }}</el-text>
              </div>
            </el-row>
          </el-col>

          <template #footer>
            <div
                style="margin-top: 50px;"
            >
              <el-button @click="clickLink()">确认</el-button>
            </div>
          </template>
        </el-dialog>

        <el-dialog v-model="addUserVisable">
          <el-col>
            <el-select
                v-model="addUserId"
                placeholder="请选择用户"
                style="width: 350px"
                filterable
                clearable
            >
              <el-option
                  v-for="item in userOptions"
                  :key="item.userId"
                  :label="`${item.realName}(${item.username})`"
                  :value="item.userId"
                  :disabled="(roleUser.map(value => value.userId).includes(item.userId))"
              >
              </el-option>
            </el-select>
          </el-col>
          <template #footer>
            <div
                style="margin-top: 50px;"
            >
              <el-button @click="addUserVisable = false">取消</el-button>
              <el-button @click="submitUser()">确认</el-button>
            </div>
          </template>
        </el-dialog>
      </el-card>
    </el-col>
  </el-col>
</template>
<script setup lang="ts">
import {ArrowRight, Warning} from '@element-plus/icons-vue'
import {onMounted, reactive, ref} from "vue";
import {getPermission, getUser, infoRole, saveUser, updateRolePermission} from "@/api/RoleApi";
import {useRouter} from "vue-router";
import {getGroups, getPermissions} from "@/api/SysPermissionApi";
import {ElMessage, ElMessageBox} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import RoleUserList from "@/views/authority/components/RoleUserList.vue";
import {getAllDept} from "@/api/ProjectApi";

const $router = useRouter();

const currentPage = ref<string>("main")

const roleInfo = ref<{
  roleId: string;
  roleSerial: string;
  roleName: string;
  status: number
}>({
  roleId: '',
  roleSerial: '',
  roleName: '',
  status: 0
})

const rolePermission = ref<{ [key: string]: any }>({})

const roleUser = ref<{
  roleId: string;
  userId: string;
  realName: string;
}[]>([])

const scopes = ref<{
  scopeId: string;
  type: number;
  brief: string;
  scope: string
}[]>([]);


const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
      role: {
        roleId: string;
        roleName: string;
      }
    }[]
>([]);

const showCheck = ref<boolean>(false);

const groups = ref<{ [key: string]: any }>({});

const showWarn = ref<boolean>(false);

const showAncillary = ref<boolean>(false);

const warningItem = ref<any[]>([]);

const dependeUser = ref<any>(null);

const addUserVisable = ref<boolean>(false)

const addUserId = ref<string>('')

function back() {
  currentPage.value = 'role_user'
}

function toEdit() {
  showCheck.value = true;
  getAllPermissions()
}

function clickLink() {
  showWarn.value = false;
}

function exitEdit() {
  showCheck.value = !showCheck.value;
  getPermissionOfRole()
}

function handleCommand(command: any) {
  // command 对象包含了 scope, group, item, index
  const { item, scope } = command

  item.scope = scope

}

function getPermissionGroupName(scope: any) {
  let groupName: string = (scopes.value.find(groupItem => groupItem.type == scope.scope))?.brief as string;
  if (scope.userId) {
    groupName = groupName + "-" + scope.realName;
  }
  const color = (groupName === '选择范围') || (groupName === '依赖其他用户') ? '#FFA07A' : '#A9A9A9'; // 如果是“选择范围”，则颜色为红色
  return {groupName, color};
}

function toRolePermission() {
  currentPage.value = 'role_permission';
  getAllPermissions()
}

function toRuleUser() {
  currentPage.value = 'role_user'
  getUserData();
}

function toPermissionDetail(item: any) {
  if (!showCheck.value) {
    if (item) {
      $router.push({
        path: `/home/authority/permissionDetail/${item.permissionId}`, // 传递的是permissionId
      });
    }
  } else {
    item.isSelected = !item.isSelected
  }
}

function close() {
  showAncillary.value = false;
  dependeUser.value.scope.userId = '';
  dependeUser.value.scope.realName = '';
}

function chooseDependUser() {
  let user: any = userOptions.value.find(user => user.userId === dependeUser.value.scope.userId);
  groups.value[dependeUser.value.index].items[dependeUser.value.index2].scope.userId = dependeUser.value.scope.userId
  groups.value[dependeUser.value.index].items[dependeUser.value.index2].scope.realName = user.realName
  showAncillary.value = false;
}

function getPermissionOfRole() {
  getPermission(roleInfo.value.roleId).then((res) => {
    if (res.code == 200) {
      rolePermission.value = res.list;
    }
  })
}

function getAllPermissions() {
  getPermissions({}).then((res) => {
    if (res.code == 200) {
      getPermission(roleInfo.value.roleId).then((per) => {
        if (per.code == 200) {
          const data = per.map
          for (const groupKey in res.map) {
            const permissionList = res.map[groupKey];
            permissionList.forEach((permission: any) => {
              permission.isSelected = !!data[permission.permissionId];
              permission.scope = data[permission.permissionId] ? data[permission.permissionId].scope : null
            });
          }
          groups.value = res.map
        }
      })
    }
  });
}

async function getData() {
  try {
    // 获取角色信息
    const res = await infoRole($router.currentRoute.value.params.roleId as string);
    if (res.code == 200) {
      roleInfo.value = res.role;
    }

    // 初始化表单并获取所有部门
    const form = reactive<{
      page: number;
      limit: number;
      extra: any[];
    }>({
      page: 1,
      limit: 20,
      extra: [],
    });
    const deptRes = await getAllDept(form);
    deptOptions.value = deptRes.page.list;

    // 获取用户过滤条件和样本用户
    let userFilter = [{
      field: 'status',
      type: 'in',
      value: [1, 2]
    }];
    const userRes = await getSampleUser(userFilter);
    if (userRes.code === 200) {
      userOptions.value = userRes.list;
    }

    // 获取组信息
    const groupRes = await getGroups();
    if (groupRes.code === 200) {
      scopes.value = groupRes.list;
    }
  } catch (error) {
    console.error('Error in getData:', error);
  }
}


function getUserData(): void {
  const currentRoleId = roleInfo.value.roleId;
  if (currentRoleId != null && currentRoleId != '' && currentRoleId != undefined) {
    getUser(roleInfo.value.roleId).then((res) => {
      if (res.code == 200) {
        roleUser.value = res.list
      }
    })
  }
}



const deptOptions = ref<{
  deptId: string;
  deptName: string;
  deptType: number;
  brief: string;
  superId: string;
}[]
>([]);

function submitUser() {
  if (addUserId.value != null && addUserId.value != "" && addUserId.value != undefined) {
    const user = {
      roleId: roleInfo.value.roleId,
      userId: addUserId.value
    }
    saveUser(user).then((res) => {
      if (res.code === 200) {
        addUserVisable.value = false;
        ElMessage.success({
          message: "新建用户成功"
        })
        getUserData();
        addUserId.value = '';
      }
    })
  } else {
    ElMessage.error({
      message: "请先选择用户"
    })
  }

}

function submit() {
  warningItem.value = [];
  showWarn.value = false;

  const permissions: any[] = []
  for (const groupKey in groups.value) {
    const permissionList = groups.value[groupKey];

    permissionList.forEach((permission: any) => {
      if (permission.isSelected) {
        if (!permission.scope || permission.scope.scopeId === -1) {
          warningItem.value.push({
            permissionId: permission.permissionId,
            permissionName: permission.permissionName
          })
        } else {
          permissions.push({
            permissionId: permission.permissionId,
            scope: permission.scope
          })
        }
      }
    });
  }
  if (warningItem.value.length) {
    showWarn.value = true;
  } else {
    updateRolePermission({
      roleId: roleInfo.value.roleId,
      permissions: permissions
    }).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: '修改权限成功'
        })
        showCheck.value = false
      }
    })
  }
}

onMounted(() => {
  getData().then(() => {
    toRuleUser();
  });
});



</script>

<style scoped lang="scss">


.container {
  //min-height: 85%;
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: 88%;
    //padding: 20px;
    display: inline;

    .text-title {
      font-size: 16px;
      font-weight: bolder;
      color: #000000;
      text-align: start;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-content: space-between;

      .text-content {
        font-size: 15px;
        margin-left: 5px;
        font-weight: bold;
        text-align: start;
      }
    }
  }
}

</style>