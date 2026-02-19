<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/Mine/list' }">
          <div style="font-weight: bolder; color: #41b883">个人中心</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <el-row style="display:flex ;width: 100%; flex-direction: row">
        <el-tabs
            v-model="activeTab"
            type="border-card"
            tab-position="left"
            style="flex: 8"
        >
          <el-tab-pane label="个人资料" name="personalData">
            <el-card>
              <el-form
                  ref="formRef"
                  :model="templateUser"
                  v-loading="loading"
              >
                <div style="display: flex; flex-wrap: wrap; width: 90%; ">
                  <el-row style="display: flex; flex-wrap: wrap; justify-content: flex-start ;">
                    <el-form-item
                        label="用户名"
                        label-width="15%"
                        prop="username"
                        style="display: flex;justify-content: flex-start ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[0]">{{ templateUser.username }}</el-text>
                        <el-input
                            v-else
                            v-model="templateUser.username"
                        ></el-input>
                        <el-button link icon="Edit" @click="changeEdit(0)" v-if="isEdit[0]" disabled>编辑
                        </el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(0)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(0)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>

                    <el-form-item
                        label="真实姓名"
                        label-width="15%"
                        prop="realName"
                        style="display: flex;justify-content: flex-start ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[1]">{{ checkItem(templateUser.realName) }}</el-text>
                        <el-input
                            v-else
                            v-model="templateUser.realName"
                        ></el-input>
                        <el-button type="text" icon="Edit" @click="changeEdit(1)" v-if="isEdit[1]">编辑</el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(1)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(1)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>

                    <el-form-item
                        label="性别"
                        label-width="15%"
                        prop="gender"
                        style="display: flex;justify-content: space-between ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[2]">{{ checkItem(templateUser.gender === 1 ? '男' : '女') }}</el-text>
                        <el-radio-group v-else v-model="templateUser.gender" style="width: 50% ">
                          <el-radio :value=1>男</el-radio>
                          <el-radio :value=0>女</el-radio>
                        </el-radio-group>
                        <el-button type="text" icon="Edit" @click="changeEdit(2)" v-if="isEdit[2]">编辑</el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(2)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(2)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>

                    <el-form-item
                        label="年龄"
                        label-width="15%"
                        prop="age"
                        style="display: flex;justify-content: space-between ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[3]">{{ checkItem(templateUser.age) }}</el-text>
                        <el-input
                            v-else
                            type="number"
                            v-model="templateUser.age"
                        ></el-input>
                        <el-button type="text" icon="Edit" @click="changeEdit(3)" v-if="isEdit[3]">编辑</el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(3)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(3)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>

                    <el-form-item
                        label="办公地址"
                        label-width="15%"
                        prop="officeAddress"
                        style="display: flex;justify-content: space-between ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[4]">{{ checkItem(templateUser.officeAddress) }}</el-text>
                        <el-input
                            v-else
                            type="textarea"
                            autosize
                            v-model="templateUser.officeAddress"
                        ></el-input>
                        <el-button type="text" icon="Edit" @click="changeEdit(4)" v-if="isEdit[4]">编辑</el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(4)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(4)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>

                    <el-form-item
                        label="家庭住址"
                        label-width="15%"
                        prop="homeAddress"
                        style="display: flex;justify-content: space-between ; width: 70%;"
                    >
                      <div style="display: flex; flex-direction: row; width: 100%">
                        <el-text v-if="isEdit[5]">{{ checkItem(templateUser.homeAddress) }}</el-text>
                        <el-input
                            v-else
                            type="textarea"
                            autosize
                            v-model="templateUser.homeAddress"
                        ></el-input>
                        <el-button type="text" icon="Edit" @click="changeEdit(5)" v-if="isEdit[5]">编辑</el-button>
                        <div v-else style="display: flex; flex-direction: row">
                          <el-button type="text" icon="Check" @click="changeMyself(5)">保存</el-button>
                          <el-button type="text" icon="Close" @click="exitEdit(5)">取消</el-button>
                        </div>
                      </div>
                    </el-form-item>
                  </el-row>
                </div>
              </el-form>
            </el-card>
          </el-tab-pane>

          <el-tab-pane label="账号设置" name="accountSetting">
            <el-card>
              <div style="display: flex; flex-wrap: wrap; width: 70%; ">
                <el-row style="display: flex; flex-wrap: wrap; ">
                  <el-form-item
                      label="密码"
                      label-width="20%"
                      prop="password"
                      style="display: flex;justify-content: flex-start ; width: 70%;"
                  >
                    <div style="display: flex; flex-direction: row; width: 100%">
                      <el-text v-if="isEdit[6]">******</el-text>
                      <el-input
                          v-else
                          type="password"
                          show-password
                          v-model="templateUser.password"
                      ></el-input>
                      <el-button type="text" icon="Edit" @click="changeEdit(6)" v-if="isEdit[6]">编辑</el-button>
                      <div v-else style="display: flex; flex-direction: row">
                        <el-button type="text" icon="Check" @click="changeMyself(6)">保存</el-button>
                        <el-button type="text" icon="Close" @click="exitEdit(6)">取消</el-button>
                      </div>
                    </div>
                  </el-form-item>

                  <el-dialog
                      v-model="isShowDialog"
                      style="width: 40%"
                      :close-on-click-modal='isEnableClose'
                      :close-on-press-escape='isEnableClose'
                      :show-close='isEnableClose'
                      center
                  >
                    <div style="display: flex;width: 80%;margin-left: 25%; ">
                      <el-form-item
                          prop="password"
                          style="display: flex; flex-direction: column; justify-content: center"
                      >
                        <el-form :model="formPassword" ref="formPasswordRef" label-width="100px" :rules="formRules_pwd"
                                 style="display: flex;flex-direction: column; align-items: center">
                          <el-form-item label="当前密码" prop="currentPassword">
                            <el-input v-model="formPassword.currentPassword" show-password class="input"
                                      style="width: 200px;"></el-input>
                          </el-form-item>
                          <el-form-item label="新密码" prop="newPassword" style="margin-top: 5%">
                            <el-input v-model="formPassword.newPassword" show-password class="input"
                                      style="width: 200px;"></el-input>
                          </el-form-item>
                          <el-form-item label="确认新密码" prop="repeatPassword" style="margin-top: 5%">
                            <el-input v-model="formPassword.repeatPassword" show-password class="input"
                                      style="width: 200px;"></el-input>
                          </el-form-item>
                          <el-form-item style="width: 100%; margin-top: 3%">
                            <el-text style="width: 100%; color: rgba(0,0,0,0.57)">
                              密码要求：包含数字、大小写字母、特殊字符，长度8到20位
                            </el-text>
                          </el-form-item>
                          <el-form-item style="margin-top: 15%;">
                            <el-button type="primary" @click="changeMyself(6)" class="button">修改密码</el-button>
                          </el-form-item>
                        </el-form>
                      </el-form-item>
                    </div>
                  </el-dialog>

                  <el-form-item
                      label="邮箱"
                      label-width="20%"
                      prop="email"
                      style="display: flex;justify-content: space-between ; width: 70%;"
                  >
                    <div style="display: flex; flex-direction: row; width: 100%">
                      <el-text v-if="isEdit[7]">{{ checkItem(templateUser.email) }}</el-text>
                      <el-input
                          v-else
                          type="email"
                          v-model="templateUser.email"
                          placeholder="username@hoperun.com"
                          pattern=".+@hoperun\.com"
                          title="请仅提供 润和 公司邮件地址"
                      ></el-input>
                      <el-button type="text" icon="Edit" @click="changeEdit(7)" v-if="isEdit[7]">编辑</el-button>
                      <div v-else style="display: flex; flex-direction: row">
                        <el-button type="text" icon="Check" @click="changeMyself(7)">保存</el-button>
                        <el-button type="text" icon="Close" @click="exitEdit(7)">取消</el-button>
                      </div>
                    </div>
                  </el-form-item>


                  <el-form-item
                      label="手机"
                      label-width="20%"
                      prop="telephone"
                      style="display: flex;justify-content: space-between ; width: 70%;"
                  >
                    <div style="display: flex; flex-direction: row; width: 100%">
                      <el-text v-if="isEdit[8]">{{ checkItem(templateUser.telephone) }}</el-text>
                      <el-input
                          v-else
                          v-model="templateUser.telephone"
                          placeholder="请输入手机号"
                      ></el-input>
                      <el-button type="text" icon="Edit" @click="changeEdit(8)" v-if="isEdit[8]">编辑</el-button>
                      <div v-else style="display: flex; flex-direction: row">
                        <el-button type="text" icon="Check" @click="changeMyself(8)">保存</el-button>
                        <el-button type="text" icon="Close" @click="exitEdit(8)">取消</el-button>
                      </div>
                    </div>
                  </el-form-item>

                  <el-form-item
                      label="部门"
                      label-width="20%"
                      prop="deptId"
                      style="display: flex;justify-content: space-between ; width: 70%;"
                  >
                    <div style="display: flex; flex-direction: row; width: 100%">
                      <el-text v-if="isEdit[9]">{{ getDeptName(checkItem(templateUser.deptId)) }}</el-text>
                      <el-select
                          v-else
                          v-model="templateUser.deptId"
                          placeholder="请选择部门"
                          style="width: 50%;"
                          filterable
                          clearable
                      >
                        <el-option
                            v-for="item in deptOptions"
                            :key="item.deptId"
                            :label="item.deptName"
                            :value="item.deptId"
                        >
                        </el-option>
                      </el-select>

                      <el-button type="text" icon="Edit" @click="changeEdit(9)" v-if="isEdit[9]" disabled>编辑
                      </el-button>
                      <div v-else style="display: flex; flex-direction: row">
                        <el-button type="text" icon="Check" @click="changeMyself(9)">保存</el-button>
                        <el-button type="text" icon="Close" @click="exitEdit(9)">取消</el-button>
                      </div>
                    </div>
                  </el-form-item>

                  <el-form-item
                      label="账号状态"
                      label-width="20%"
                      prop="status"
                      style="display: flex;justify-content: space-between ; width: 70%;"
                  >
                    <div style="display: flex; flex-direction: row; width: 100%">
                      <el-text v-if="isEdit[10]">{{ checkItem(templateUser.status === 0 ? '离职' : '在职') }}</el-text>
                      <el-radio-group v-else v-model="templateUser.status" style="width: 50% ">
                        <el-radio :value=0>离职</el-radio>
                        <el-radio :value=1>在职</el-radio>
                      </el-radio-group>
                      <el-button type="text" icon="Edit" @click="changeEdit(10)" v-if="isEdit[10]" disabled>编辑
                      </el-button>
                      <div v-else style="display: flex; flex-direction: row">
                        <el-button type="text" icon="Check" @click="changeMyself(10)">保存</el-button>
                        <el-button type="text" icon="Close" @click="exitEdit(10)">取消</el-button>
                      </div>
                    </div>
                  </el-form-item>
                </el-row>
              </div>
            </el-card>

          </el-tab-pane>

          <el-tab-pane label="个人简历" name="personResume" style="padding: 20px; height: 750px;">
            <MineResume :activeTab="activeTab" :userId="user.userId" style="height: 100%"></MineResume>
          </el-tab-pane>
        </el-tabs>
        <el-card shadow="never" class="imgItem"
                 style="flex: 2; display: flex; flex-direction :column; align-content: center; margin-left: 2%">
          <img src="../../assets/img/ic_head.svg" width="100%">
          <el-text style="width: 100%; justify-content: center">个性签名</el-text>
        </el-card>
      </el-row>

    </el-col>
  </el-col>
</template>


<script setup lang="ts">
import {ArrowRight, Edit} from '@element-plus/icons-vue'
import {onMounted, reactive, ref} from "vue";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import {getAllDept} from "@/api/ProjectApi";
import {changePassword, infoUser, updateSelf} from "@/api/UserApi";
import Storage from "@/utils/Storage";
import {ElMessage, type FormInstance, type MessageHandler} from "element-plus";
import type {UserView} from "@/model/entity/UserEntity";
import store from '@/store';
import {useRoute} from "vue-router";
import MineResume from "@/views/mine/MineResume.vue";
import {encryptPassword} from "@/utils/EncodeUtil";



class TemplateUser {
  username: string
  realName: string
  gender: number
  age: number
  officeAddress: string
  homeAddress: string
  password: string
  email: string
  telephone: string
  deptId: number
  status: number

  [key: string]: string | number

  constructor(
      username: string,
      realName: string,
      gender: number,
      age: number,
      officeAddress: string,
      homeAddress: string,
      password: string,
      email: string,
      telephone: string,
      deptId: number,
      status: number
  ) {
    this.username = username;
    this.realName = realName;
    this.gender = gender;
    this.age = age;
    this.officeAddress = officeAddress;
    this.homeAddress = homeAddress;
    this.password = password;
    this.email = email;
    this.telephone = telephone;
    this.deptId = deptId;
    this.status = status;
  }
}

const $store = store.state.user;

const $route = useRoute()

const user = ref<UserView>(storage.get(Constants.STORAGE_USER))

const isEdit = ref<boolean[]>(new Array(11).fill(true));

const activeTab = ref<string>("personalData");

const loading = ref(false);

const isShowDialog = ref(false);

const isEnableClose = ref(true);

const formRef = ref<any>()

const formPasswordRef = ref<FormInstance | null>(null);

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 20,
  extra: [],
});

const deptOptions = ref<{
  deptId: string;
  deptName: string;
  deptType: number;
  brief: string;
  superId: string;
}[]
>([]);

const formPassword = reactive<{
  currentPassword: string,
  newPassword: string,
  repeatPassword: string
}>({
  currentPassword: '',
  newPassword: '',
  repeatPassword: ''
});

const templateUser = reactive<TemplateUser>(new TemplateUser(
    user.value.username,
    user.value.realName,
    user.value.gender,
    user.value.age,
    user.value.officeAddress,
    user.value.homeAddress,
    user.value.password,
    user.value.email,
    user.value.telephone,
    user.value.deptId,
    user.value.status
))

const userTemplateKeys = ref<string[]>(Object.keys(templateUser));

const iv = ref<any>();

const messageInstance = ref<any>();

const validateConfirmPassword = (rule: any, value: string, callback: any) => {
  if (value !== formPassword.newPassword) {
    callback(new Error('两次输入密码不一致'));
  } else if (value == formPassword.currentPassword) {
    callback(new Error('新密码需与旧密码不同'));
  } else {
    callback();
  }
}

const formRules_pwd = ref({
  currentPassword: [{required: true, message: '请输入当前密码', trigger: 'blur'}],
  newPassword: [{required: true, message: '请输入新密码', trigger: 'blur'},
    {min: 8, message: '新密码长度至少8位', trigger: 'blur'},
    {max: 20, message: '新密码长度至多20位', trigger: 'blur'},
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/,  // 正则表达式：要求至少一个字母和至少一个数字，长度8到20位
      message: '必须包含数字、大小写字母和字符',  // 自定义错误信息
      trigger: 'blur'
    }
  ],
  repeatPassword: [
    {required: true, message: '请确认新密码', trigger: 'blur'},
    {validator: validateConfirmPassword, trigger: 'blur'},
  ]
});

function getDeptName(deptId: string) {
  const dept = deptOptions.value.find(item => item.deptId === deptId);
  return dept ? dept.deptName : '部门信息不存在'; // 如果没有找到，显示默认信息
}

function changeMyself(index: number) {
  if (index == 6) { // 修改密码
    formPasswordRef.value?.validate((valid: boolean) => {
      if (valid) {
        let oldPassWord = encryptPassword(formPassword.currentPassword)
        let newPassWord = encryptPassword(formPassword.newPassword)
        console.log("pass___" + oldPassWord + "new" + newPassWord)
        changePassword({
          password: oldPassWord.encryptedPassword,
          newPassword: newPassWord.encryptedPassword,
          ivOldPassword: oldPassWord.base64IV,
          ivNewPassword: newPassWord.base64IV
        }).then((res) => {
          if (res.code == 200) {
            Storage.set(Constants.STORAGE_ALLOW_ROUTER, true)
            Storage.set(Constants.STORAGE_USER, user.value)
            if (messageInstance.value) {
              messageInstance.value.close();
            }
            infoUser(user.value.userId).then((res) => {
              if (res.code == 200) {
                user.value = res.user
                ElMessage.success({
                  message: "修改密码成功",
                });
                changeEdit(index);
              }
            })
            formPassword.currentPassword = ''
            formPassword.newPassword = ''
            formPassword.repeatPassword = ''
          }
        })
      } else {
        ElMessage.error('请输入正确的密码！')
      }
    })
  } else {
    let key = userTemplateKeys.value[index];
    let data = {
      [key]: templateUser[key],
    }
    updateSelf(data).then((res) => {
      if (res.code == 200) {
        user.value[key] = templateUser[key]
        Storage.set(Constants.STORAGE_USER, user.value)
        ElMessage.success("修改信息成功")
        if (index == 1) {
          $store.commit('setUserName', user.value.realName);
        }
      }
    })
    changeEdit(index);
  }
}


function changeEdit(index: number) {
  //isEdit.value[index] = !isEdit.value[index];
  if (index === 6) {
    isShowDialog.value = !isShowDialog.value;
  } else {
    isEdit.value[index] = !isEdit.value[index];
  }
}

function exitEdit(index: number) {
  let key = userTemplateKeys.value[index];
  templateUser[key] = user.value[key] as string | number

  if (index === 6) {
    isShowDialog.value = !isShowDialog.value;
  } else {
    isEdit.value[index] = !isEdit.value[index];
  }
}

function checkItem(value: any) {
  if (value == "" || value == -1 || !value) {
    return '无数据'
  } else {
    return value
  }
}

async function getData() {
  getAllDept(form).then((res) => {
    deptOptions.value = res.page.list;
  })
}

onMounted(() => {
  getData();

  let request: string = $route.params.request as string;
  switch (request) {
    case 'list':
      break;
    case 'changePassWord':
      activeTab.value = 'accountSetting';
      isShowDialog.value = true;
      messageInstance.value = ElMessage.error(
          {
            dangerouslyUseHTMLString: true,
            message: '当前密码复杂度不足，请修改密码！',
            duration: 0,
            showClose: false,
          }
      );
      let storage_router = Storage.get(Constants.STORAGE_ALLOW_ROUTER);
      if (storage_router == 'init') {
        Storage.set(Constants.STORAGE_ALLOW_ROUTER, false)
      }
      isEnableClose.value = false;
      break;
    case undefined:
      break;
    default:
  }
});
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 95%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: 80%;
    padding: 12px;

    .el-tab-pane {
      padding: 20px; /* 统一内边距 */
      height: 500px;

      .el-card {
        height: 450px;

        .el-form-item {
          align-items: center;
          justify-content: center;

          .el-text {
            width: 200px;
            height: 100%;
          }

          .el-input {
            width: 50%;
            height: 100%;
            //padding-left: 3%;
          }
        }
      }
    }
  }
}

</style>