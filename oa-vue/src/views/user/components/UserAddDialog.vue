<!--用户模块-用户管理-新增用户-->
<template>
  <el-form :model="form" :rules="formRules" ref="formRef">
    <el-descriptions
        v-loading="loading"
        :column="10"
        :direction="'horizontal'"
        border
        style="width: 100%; height: 100%"
    >
      <template #extra>
        <el-row>
          <el-button type="warning" @click="cancel">取消</el-button>
          <el-button type="primary" @click="submit" style="margin-left: 10px">创建</el-button>
        </el-row>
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
        <el-form-item prop="username">
          <el-input v-model="form.username" style="width: 250px;line-height: 20px" maxlength="9" @input="handleInput">
          </el-input>
          <p v-if="showHint" style="color:red;">请输入9位数字。</p>
        </el-form-item>
      </el-descriptions-item>
      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Lock/>
            </el-icon>
            密码
          </div>
        </template>
        <el-form-item prop="password">
          <el-input v-model="form.password" style="width: 250px;line-height: 20px">
          </el-input>
        </el-form-item>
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
        <el-form-item prop="realName">
          <el-input v-model="form.realName" style="width: 250px;line-height: 20px">
          </el-input>
        </el-form-item>
      </el-descriptions-item>
      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Pointer/>
            </el-icon>
            性别
          </div>
        </template>
        <el-radio-group v-model="form.gender" style="width: 250px">
          <el-radio :value=1>男</el-radio>
          <el-radio :value=0>女</el-radio>
        </el-radio-group>
      </el-descriptions-item>

      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Calendar/>
            </el-icon>
            年龄
          </div>
        </template>
        <el-input v-model="form.age" type="number" style="width: 250px;line-height: 20px">
        </el-input>
      </el-descriptions-item>

      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <House/>
            </el-icon>
            部门
          </div>
        </template>
        <el-form-item prop="deptId">
          <el-tree-select
              v-model="form.deptId"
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
              style="width: 350px; line-height: 20px;"
          >
            <template v-slot="data">
              <div style="font-size: 13px">
                {{ data.data.label }}
              </div>
            </template>
          </el-tree-select>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Switch/>
            </el-icon>
            业务线
          </div>
        </template>
        <el-form-item prop="lobId">
          <el-select
              v-model="form.lobId"
              style="width: 250px;line-height: 20px" multiple
              filterable
              clearable
              :collapse-tags="true"
              :fit-input-width="true"
              :check-on-click-node="true"
          >
            <el-option v-for="item in lobDataList" :key="item.lobId" :value="item.lobId" :label="item.lobName">
            </el-option>
          </el-select>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="10">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Help/>
            </el-icon>
            状态
          </div>
        </template>
        <el-select v-model="form.status" style="max-width: 250px;line-height: 20px">
          <el-option v-for="item in UserStatusOptions" :key="item.code" :value="item.code" :label="item.label">

          </el-option>
        </el-select>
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
        <el-input v-model="form.email" style="max-width: 400px">
        </el-input>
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
        <el-input v-model="form.telephone" style="max-width: 400px">
        </el-input>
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
        <el-input v-model="form.officeAddress" style="max-width: 400px">
        </el-input>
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
        <el-input v-model="form.homeAddress" style="max-width: 400px">
        </el-input>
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
        <el-form-item prop="roles">
          <el-select
              v-model="form.roles"
              multiple
              placeholder="请选择角色"
              style="width: 400px"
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
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="10">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <office-building/>
            </el-icon>
            职级
          </div>
        </template>
        <el-form-item prop="gradeId">
          <el-select
              v-model="form.gradeId"

              placeholder="请选择职级"
              style="width: 400px"
              clearable
              filterable="true"
              :filter-method="filterGrade"

          >
            <el-option
                v-for="item in filteredGradeList"
                :key="item.gradeId"
                :label="item.brief"
                :value="item.gradeId"
            >

            </el-option>
          </el-select>
        </el-form-item>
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
        <el-input v-model="form.remark" style="max-width: 400px">
        </el-input>
      </el-descriptions-item>
    </el-descriptions>
  </el-form>
</template>

<script setup lang="ts">

import {computed, reactive, ref, watch} from "vue";
import {saveUser} from "@/api/UserApi";
import {Avatar, Help, Message, OfficeBuilding, Phone, User} from "@element-plus/icons-vue";
import {UserStatusOptions} from "@/model/constants/OptionsConstants";
import {getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions} from "@/utils/TreeBuilder";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {getSampleAllRole} from "@/api/RoleApi";
import {type ElForm, ElMessage} from "element-plus";
import {listLob} from "@/api/LobApi";

// 获取职级
import {getUserGradeList} from "@/api/UserGradeApi"

const props = defineProps<{
  activeTab: boolean;
}>()

const emit = defineEmits(['refresh', 'close'])

const form = reactive<{
  userId: string
  username: string
  password: string
  realName: string
  gender: number
  age: number
  deptId: string
  email: string
  telephone: string
  officeAddress: string
  homeAddress: string
  lobId: string[]
  status: number
  roles: string[]
  gradeId: string //职级
  remark: string
}>({
  userId: '',
  username: '',
  password: '123456',
  realName: '',
  gender: 1,
  age: 0,
  deptId: '',
  email: '',
  telephone: '',
  officeAddress: '',
  homeAddress: '',
  lobId: [],
  status: 1,
  roles: [],
  gradeId: '', //职级
  remark: ''
})

const formRef = ref<InstanceType<typeof ElForm>>();

const loading = ref<boolean>(false)

const deptOptions = ref<any[]>([])

const roleInfoList = ref<any[]>([])

const lobDataList = ref<any[]>([])

//职级
const gradeInfoList = ref<any[]>([])

const formRules = ref({
  username: [
    {required: true, message: '用户工号不能为空！', trigger: 'blur'}
  ],
  password: [
    {required: true, message: '用户密码不能为空！', trigger: 'blur'}
  ],
  realName: [
    {required: true, message: '用户姓名不能为空！', trigger: 'blur'}
  ],
  deptId: [
    {required: true, message: '用户部门不能为空！', trigger: 'blur'}
  ],
  gradeId: [
    {required: true, message: '职级不能为空！', trigger: 'change'}
  ],
  // lobId: [
  //   {
  //     required: true,
  //     message: '业务线不能为空！',
  //     trigger: 'change',
  //     validator: (rule: any, value: any[], callback: any) => {
  //       if (!value || value.length === 0) {
  //         callback(new Error('业务线不能为空！'));
  //       } else {
  //         callback();
  //       }
  //     }
  //   }
  // ],
  roles: [
    {
      required: true,
      message: '角色不能为空！',
      trigger: 'change',
      validator: (rule: any, value: any[], callback: any) => {
        if (!value || value.length === 0) {
          callback(new Error('角色不能为空！'));
        } else {
          callback();
        }
      }
    }
  ]

});

let showHint: boolean = false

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
  emit('close')
}

let UserNumber: number

const submit = () => {
  formRef.value?.validate((valid: boolean) => {
    if (UserNumber === 9) {
      if (valid) {
        saveUser(form).then(res => {
          if (res.code == 200) {
            ElMessage.success("创建用户成功！")
            emit('close')
            emit('refresh')
          }
        })
      } else {
        console.error('验证失败')
      }
    } else {
      alert('请正确输入表单')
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

//获取职级
function getListGrade() {
  getUserGradeList().then((res) => {
    if (res.code == 200) {
      gradeInfoList.value = res.list;
    }
  })
}

// 搜索关键词
const searchQuery = ref('');

// 自定义过滤方法
const filterGrade = (query: string) => {
  searchQuery.value = query;
};

// 计算属性：过滤后的列表
const filteredGradeList = computed(() => {
  if (!searchQuery.value) return gradeInfoList.value;
  return gradeInfoList.value.filter(item =>
      item.brief.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});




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

function handleInput() {
  let sanitizedValue = form.username.replace(/\D/g, '').slice(0, 9);
  form.username = sanitizedValue;
  // 更新表单数据
  UserNumber = form.username.length
  if (form.username.length === 9) {
    showHint = false;
  } else {
    showHint = true;
  }
}






watch(() => props.activeTab, () => {
  initData()
  getListRole()
  getListLob()
  getListGrade()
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