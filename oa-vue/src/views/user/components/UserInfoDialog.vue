<template>
  <el-descriptions
      v-loading="loading"
      :title="`用户信息 -- ${user.realName}`"
      :column="10"
      :direction="'horizontal'"
      border
      style="width: 100%; height: 100%"
  >
    <template #extra>
      <el-row v-if="isEdit">
        <el-button type="primary" @click="resetPassdword" style="margin-left: 10px">重置密码</el-button>
        <el-button type="warning" @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit" style="margin-left: 10px">提交</el-button>
      </el-row>
      <el-button v-else type="primary" @click="() => {isEdit = true;}">修改</el-button>
    </template>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <User/>
          </el-icon>
          工号
        </div>
      </template>
      <el-input v-model="form.username" v-if="isEdit" style="width: 120px">
      </el-input>
      <span v-else>{{ user.username }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Avatar/>
          </el-icon>
          姓名
        </div>
      </template>
      <el-input v-model="form.realName" v-if="isEdit" style="max-width: 120px">
      </el-input>
      <span v-else>{{ user.realName }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          性别
        </div>
      </template>
      <el-radio-group v-if="isEdit" v-model="form.gender" style="max-width: 120px">
        <el-radio :value=1>男</el-radio>
        <el-radio :value=0>女</el-radio>
      </el-radio-group>
      <div v-else>
        <el-icon v-if="user.gender" :color="'#00c1fd'">
          <Male/>
        </el-icon>
        <el-icon v-else :color="'#f59eff'">
          <Female/>
        </el-icon>
        {{ user.gender ? '男' : '女' }}
      </div>
    </el-descriptions-item>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          年龄
        </div>
      </template>
      <el-input v-model="form.age" type="number" v-if="isEdit" style="max-width: 120px">
      </el-input>
      <span v-else>{{ user.age || '- -' }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          部门
        </div>
      </template>
      <el-tree-select
          v-model="form.deptId"
          v-if="isEdit"
          class="fixed-select"
          placeholder="请选择用户分组"
          :data="deptOptions"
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
          style="max-width: 400px; line-height: 20px;"
      >
        <template v-slot="data">
          <div style="font-size: 13px">
            {{ data.data.label }}
          </div>
        </template>
      </el-tree-select>
      <el-text v-else>{{ user.deptName || '-' }}</el-text>
    </el-descriptions-item>
    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          状态
        </div>
      </template>
      <el-select v-model="form.status" v-if="isEdit" style="max-width: 120px">
        <el-option v-for="item in UserStatusOptions" :key="item.code" :value="item.code" :label="item.label">

        </el-option>
      </el-select>
      <div v-else>
        <el-tag v-if="user.status === -1" type="info">禁用</el-tag>
        <el-tag v-else-if="user.status === 1" type="primary">正常</el-tag>
        <el-tag v-else-if="user.status === 0" type="danger">离职</el-tag>
        <el-tag v-else-if="user.status === 2" type="primary">正常</el-tag>
      </div>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          职级
        </div>
      </template>
      <el-select v-model="form.gradeId" v-if="isEdit" style="max-width: 120px">
        <el-option v-for="item in UserCoefficientOptions" :key="item.code" :value="item.code" :label="item.label">

        </el-option>
      </el-select>
      <div v-else>
        <el-tag v-if="user.gradeId === null" type="info">暂无</el-tag>
        <el-tag v-else type="primary">{{gradeLists.find((item: any) => item.gradeId == user.gradeId)?.brief}}</el-tag>
      </div>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Help/>
          </el-icon>
          业务线
        </div>
      </template>
      <el-select
          v-if="isEdit"
          v-model="form.lobId"
          multiple
          filterable
          clearable
          :collapse-tags="true"
          :fit-input-width="true"
          :check-on-click-node="true"
          style="max-width: 400px"
      >
        <el-option v-for="item in lobDataList" :key="item.lobId" :value="item.lobId" :label="item.lobName">
        </el-option>
      </el-select>
      <span v-else v-for="item in user.lobName" style="margin-right: 5px">{{ item }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Message/>
          </el-icon>
          EMAIL
        </div>
      </template>
      <el-input v-model="form.email" v-if="isEdit" style="max-width: 400px">
      </el-input>
      <span v-else>{{ user.email }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <Phone/>
          </el-icon>
          电话号码
        </div>
      </template>
      <el-input v-model="form.telephone" v-if="isEdit" style="max-width: 400px">
      </el-input>
      <span v-else>{{ user.telephone }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <office-building/>
          </el-icon>
          工作地点
        </div>
      </template>
      <el-input v-model="form.officeAddress" v-if="isEdit" style="max-width: 400px">
      </el-input>
      <span v-else>{{ user.officeAddress }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <office-building/>
          </el-icon>
          家庭地址
        </div>
      </template>
      <el-input v-model="form.homeAddress" v-if="isEdit" style="max-width: 400px">
      </el-input>
      <span v-else>{{ user.homeAddress }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <office-building/>
          </el-icon>
          角色
        </div>
      </template>
      <el-select
          v-model="selectRoleList"
          v-if="isEdit"
          multiple
          placeholder="请选择角色"
          style="width: 400px;"
          clearable
          filterable
      >
        <el-option
            v-for="item in roleInfoList"
            :key="item.roleId"
            :label="item.roleName"
            :value="item.roleId"
        >

        </el-option>
      </el-select>
      <el-tag v-else v-for="item in user.roles" style="max-width: 400px; margin-left: 10px">
        {{ item.roleName }}
      </el-tag>
    </el-descriptions-item>
    <el-descriptions-item :span="10">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <office-building/>
          </el-icon>
          备注
        </div>
      </template>
      <el-input v-model="form.remark" v-if="isEdit" style="max-width: 400px">
      </el-input>
      <span v-else>{{ user.remark }}</span>
    </el-descriptions-item>
  </el-descriptions>
</template>

<script setup lang="ts">

import {computed, onMounted, reactive, ref, watch} from "vue";
import {infoUser, updateUser} from "@/api/UserApi";
import {Avatar, Help, Male, Message, Phone} from "@element-plus/icons-vue";
import {UserStatusOptions} from "@/model/constants/OptionsConstants";
import {ElMessage, ElMessageBox} from "element-plus";
import {getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions} from "@/utils/TreeBuilder";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import CommonUtil from "@/utils/CommonUtil";
import {getSampleAllRole, reset} from "@/api/RoleApi";
import {types} from "sass";
import String = types.String;
import {listLob} from "@/api/LobApi";
import {getUserGradeList} from "@/api/UserGradeApi";

const props = defineProps<{
  userId: string;
}>()

const emit = defineEmits(['refresh'])
const UserCoefficientOptions = ref<{
  code: string
  label: string
}[]>([]);

const user = reactive<{
  userId: string
  username: string
  realName: string
  deptId: string
  deptName: string
  gender: number
  age: number
  email: string
  telephone: string
  officeAddress: string
  homeAddress: string
  lobId: string
  lobName: string[]
  gradeId: string
  dept: string
  status: number
  roles: any[]
  remark: string
}>({
  userId: '',
  username: '',
  realName: '',
  deptId: '',
  deptName: '',
  gender: 0,
  age: 0,
  email: '',
  telephone: '',
  officeAddress: '',
  homeAddress: '',
  lobId: '',
  lobName: [],
  gradeId: '',
  dept: '',
  status: 0,
  roles: [],
  remark: ''
})

const form = reactive<{
  userId: string
  username: string
  realName: string
  deptId: string
  deptName: string
  gender: number
  age: number
  email: string
  telephone: string
  officeAddress: string
  homeAddress: string
  lobId: string[]
  dept: string
  gradeId: string
  status: number
  roles: any[]
  remark: string
}>({
  userId: '',
  username: '',
  realName: '',
  deptId: '',
  deptName: '',
  gender: 0,
  age: 0,
  email: '',
  telephone: '',
  officeAddress: '',
  homeAddress: '',
  lobId: [],
  dept: '',
  gradeId: '',
  status: 0,
  roles: [],
  remark: ''
})

const gradeLists = reactive<{
  gradeId: string
  brief: string
  coefficient: number
}[]>([])

const loading = ref<boolean>(false)

const isEdit = ref<boolean>(false)

const deptOptions = ref<any[]>([])

const roleInfoList = ref<any[]>([])

const lobDataList = ref<any[]>([])

const selectRoleList = ref<string[]>([])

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

const cancel = () => {
  Object.assign(form, user)
  selectRoleList.value = []
  user.roles.forEach((item: any) => {
    selectRoleList.value.push(item.roleName + '')
  })
  isEdit.value = false
}

const submit = () => {
  CommonUtil.load(true)
  form.roles = selectRoleList.value
  updateUser(form).then(res => {
    if (res.code === 200) {
      ElMessage.success('修改成功')
      emit('refresh')
      selectRoleList.value = []
    }
    isEdit.value = false
    CommonUtil.load(false)
    getData()
  })
}

function resetPassdword() {
  reset(user.userId).then(res => {
    if (res.code === 200) {
      ElMessage.success('重置密码成功')
    }
  })
}

function getListRole() {
  getSampleAllRole().then((res) => {
    if (res.code == 200) {
      roleInfoList.value = res.list;
    }
  })
}

function getListLob() {
  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
    }
  })
}

function getData() {
  loading.value = true
  infoUser(props.userId).then((res) => {
    if (res.code === 200) {
      Object.assign(user, res.user)
      Object.assign(form, res.user)
      if(form.status == 2){
        form.status = 1
      }//这样写 是因为用户模块不需要展示借调  但是info接口其他地方要展示借调  只在这里手动修改借调为在职

      selectRoleList.value = user.roles.map(item => item.roleId.toString())

      getUserGradeList().then((res) => {
        if (res.code === 200) {
          Object.assign(gradeLists, res.list)

          // 动态生成 UserCoefficientOptions
          UserCoefficientOptions.value = res.list.map((item: any) => ({
            code: item.gradeId,
            label: item.brief,         // 使用 brief 作为 label
          }));
        }
      })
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
    if (res.code === 200) {
      deptOptions.value = buildDeptTreeOptions(res.list)
    }
  })
}

watch(() => props.userId, () => {
  initData()
  getData()
  getListRole()
  getListLob()
}, {
  immediate: true
})
</script>

<style scoped lang="scss">
.cell-item {
  display: flex;
  align-items: center;
}
</style>