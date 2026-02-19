<template>
  <div class="login-container">
    <div class="login-bg-left">
      <img src="../assets/img/bg_login_left.png" alt="Login Background"/>
    </div>
    <el-form
        ref="formRef"
        label-position="left"
        :model="form"
        :rules="rules"
        label-width="0px"
        class="login-form"
    >
      <h3 class="title">OA系统</h3>
      <el-form-item prop="username">
        <el-input
            type="link"
            v-model="form.username"
            auto-complete="off"
            placeholder="账号"
        ></el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
            type="password"
            v-model="form.password"
            auto-complete="off"
            placeholder="密码"
        ></el-input>
      </el-form-item>
      <el-checkbox class="remember" v-model="isRemembered">记住密码</el-checkbox>
      <el-form-item style="width: 100%">
        <el-button
            type="primary"
            style="width: 100%"
            :loading="loading"
            @click="submit()"
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import {onMounted, ref} from 'vue';
import {useRouter} from 'vue-router';
import {ElButton, ElCheckbox, ElForm, ElFormItem, ElInput, ElMessage} from 'element-plus';
import {login} from '@/api/UserApi'
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import store from '@/store';
import type {UserView} from "@/model/entity/UserEntity"
import {encryptPassword} from "@/utils/EncodeUtil";

const $store = store.state.user;

const user = ref<UserView>(Storage.get(Constants.STORAGE_USER))

interface RuleForm {
  username: string;
  password: string;
}

const $router = useRouter();
const formRef = ref<InstanceType<typeof ElForm>>()
const form = ref<RuleForm>({
  username: '',
  password: '',
});

const loading = ref<boolean>(false);
const isRemembered = ref<boolean>(true);


const rules = {
  username: [{required: true, message: '请输入账号', trigger: 'blur'}],
  password: [{required: true, message: '请输入密码', trigger: 'blur'}],
  // code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
};

function submit() {
  formRef.value?.validate().then((valid: boolean) => {
    if (valid) {
      loading.value = true
      let username = encryptPassword(form.value.username)
      let password = encryptPassword(form.value.password)
      login({
        username: username.encryptedPassword,
        password: password.encryptedPassword,
        ivUsername: username.base64IV,
        ivPassword: password.base64IV
      }).then(res => {
        loading.value = false
        if (res.code === 200) {
          Storage.set(Constants.STORAGE_USER, res.user)
          Storage.set(Constants.STORAGE_TOKEN, res.token.accessToken)

          const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,20}$/;
          if ( regex.test(form.value.password) ){
            $router.push('/home/project')
            $store.commit('setUserName', res.user.realName);
          } else {
            Storage.set(Constants.STORAGE_ALLOW_ROUTER, 'init')
            $router.push("/home/Mine/changePassWord");
          }
        }
      })
    } else {
      ElMessage.warning('请输入正确的账号与密码！')
    }
  })
}

onMounted(() => {
  const localUser = Storage.get(Constants.STORAGE_USER);
  if (localUser && localUser.userId) {
    $router.push("/home")
  }
})
</script>

<style scoped lang="scss">

.login-container {
  width: 100%;
  height: 100%;
  min-width: 500px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  background-image: url("../assets/img/bg_login.png");
  background-repeat: no-repeat;
  background-position: center right;
  background-size: 100%;

  .title {
    margin: 0 auto 40px;
    text-align: center;
    color: #505458;
  }

  .login-form {
    border-radius: 10px;
    margin: 0px auto;
    width: 350px;
    padding: 30px 35px 15px 35px;
    background: #fff;
    border: 1px solid #eaeaea;
    text-align: left;
    box-shadow: 0 0 20px 2px rgba(0, 0, 0, 0.1);
  }

  .remember {
    margin: 0 0 35px;
  }

  .code-box {
    text-align: right;
  }
}


</style>
