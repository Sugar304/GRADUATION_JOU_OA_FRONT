<template>
  <div>
    <el-row class="container">
      <!--    <el-button class="button-fold">-->
      <div @click="showAside()" style="display: flex; flex-direction: row; height: 100%; align-items: center; justify-content: center">
        <el-icon size="25" color="#000000">
          <Fold/>
        </el-icon>
      </div>

      <div class="row-part-second">
        <div style="width: 80px; display: flex; gap: 10px; align-items: center; height: 100%">
          <TodoDrawer />
          <div style="display: flex; align-items: center;">
            <Notification @click="getMessageData()"/>
          </div>
        </div>
        <a href="https://ianv2z0h2xj.feishu.cn/file/VATWbJMaDoh9jzxbpvYceWAcnub" target="_blank" rel="noopener noreferrer" style="margin-left: 30px">OA系统开发与发布计划</a>
        <el-dropdown
            @command="handleCommand"
            type="primary"
            style="margin-right: 20px; margin-left: 20px"
        >
          <el-text style="width: 60px; color: #ffffff; text-align: center">
            {{ username }}
          </el-text>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="settings">设置</el-dropdown-item>
              <el-dropdown-item command="user" index="2-2"
              >个人中心</el-dropdown-item
              >
              <el-dropdown-item command="logout" index="2-3"
              >退出</el-dropdown-item
              >
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import Constants from "@/model/constants/Constants";
import Notification from "./Notification.vue";
import TodoDrawer from "./TodoDrawer.vue";
import { logout } from "@/api/UserApi";
import { ElMessage, ElMessageBox } from "element-plus";
import { useRouter } from "vue-router";
import store from '@/store';
import { Fold } from "@element-plus/icons-vue";
import { showUnimplementedDialog } from "@/utils/AirDialog";

const props = defineProps<{
  isShow: boolean,
}>()
const emit = defineEmits(['update:isShow']);

const $router = useRouter();

const username = computed(() => store.state.user.username);
function getMessageData() {

}

function handleCommand(command: string) {
  switch (command) {
    case "settings":
      showUnimplementedDialog(); // 显示功能未开发的警告
      // $router.push("/admin/admin/changePwd");
      break;
    case "user":
      // showUnimplementedDialog(); // 显示功能未开发的警告
      $router.push(`/home/Mine/list`);
      break;
    case "logout":
      ElMessageBox.confirm("是否退出登录?", "提示", {
        cancelButtonText: "取消",
        confirmButtonText: "确定",
        type: "warning",
      }).then(() => {
        logout().then((res) => {
          if (res.code === 200) {
            ElMessage.success("退出登录成功");
          }
          const event_logout = new CustomEvent(Constants.EVENT_LOGOUT);
          window.dispatchEvent(event_logout);
        });
      });
      break;
    default:
      ElMessage.warning("功能尚未实现！");
      break;
  }
}

function showAside() {
  emit('update:isShow', !props.isShow);
}
</script>

<style scoped lang="scss">
.container {
  height: 50px;
  width: 100%;
  padding-left: 20px;
  padding-right: 20px;
  justify-content: space-between;
  align-items: center;
  //background-color: #6d405a;
  //↑↑↑↑↑测试服↑↑↑↑↑
  background-color: #39414e;
  //↑↑↑↑↑正式服↑↑↑↑↑0
  .row-part-second {
    display: flex;
    flex-direction: row;
    height: 100%;
    align-items: center;
  }
}
</style>
