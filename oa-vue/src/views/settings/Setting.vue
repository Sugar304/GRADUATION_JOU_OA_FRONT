<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/setting' }">
          <div style="font-weight: bolder; color: #41b883">设置</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-fixed-fit"/>
    <el-row class="content">
      <el-tabs v-model="activeTab" tab-position="left" class="demo-tabs">
        <el-tab-pane label="基本设置" name="CommonSetting">
          <CommonSetting :active-tab="activeTab"/>
        </el-tab-pane>
        <el-tab-pane label="项目设置" name="projectSettings">该功能尚未开发，敬请期待！</el-tab-pane>
        <el-tab-pane label="日报设置" name="attendanceSetting">
          <attendanceSetting :active-tab="activeTab"/>
        </el-tab-pane>
        <el-tab-pane label="用户设置" name="UserSetting">
          <UserSetting :active-tab="activeTab"/>
        </el-tab-pane>
        <el-tab-pane label="LOGGER" name="logger">
          <Logger :active-tab="activeTab"></Logger>
        </el-tab-pane>
      </el-tabs>
    </el-row>
  </div>
</template>

<script setup lang="ts">

import {ArrowRight} from "@element-plus/icons-vue";
import CommonSetting from "@/views/settings/components/CommonSetting.vue";
import Logger from "@/views/settings/components/Logger.vue";
import UserSetting from "@/views/settings/components/UserSetting.vue";
import attendanceSetting from "@/views/settings/components/attendanceSetting.vue";
const activeTab = ref<string>("CommonSetting");
import {ref} from "vue";
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    position: fixed;
    height: 36px;
    padding: 12px;
    display: flex;
    z-index: 100;
    justify-content: space-between;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .content-fixed-fit {
    width: 100%;
    padding: 18px;
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    padding: 10px;
    display: flex;
    flex-direction: column;

    .el-tabs {
      width: 100%;
      flex: 1;
      display: flex;
    }

    :deep(.el-tabs__content) {
      flex: 1;
      width: 0;
      height: 100%;
      padding: 8px;
    }

    :deep(.el-tab-pane) {
      width: 100%;
      height: 100%;
      overflow-y: auto;
    }
  }
}
</style>