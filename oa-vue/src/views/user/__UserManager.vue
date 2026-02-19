<template>
  <div class="container">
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
    <el-row class="content-detail" style="display: flex; flex-direction: column; flex: 1; width: 100%; height: 0;margin-bottom: 20px">
      <el-tabs
          v-model="activeTab"
          type="border-card"
          tab-position="left"
          style="width: 100%; height: 100%"
      >
        <el-tab-pane label="人员管理" name="user">
          <PersonnelManage :active="activeTab"></PersonnelManage>
        </el-tab-pane>
        <el-tab-pane label="部门管理" name="dept">
          <DeptManager></DeptManager>
        </el-tab-pane>
        <el-tab-pane label="月度绩效" name="performance">
          <Performance :active="activeTab"></Performance>
        </el-tab-pane>
      </el-tabs>
    </el-row>

  </div>
</template>
<script setup lang="ts">
import {ArrowRight} from '@element-plus/icons-vue'
import {onMounted, reactive, ref} from "vue";
import Authority from "@/views/authority/Authority.vue";
import Performance from "@/views/user/Performance.vue";
import {UserView} from "@/model/entity/UserEntity";
import PersonnelManage from "@/views/user/UserManager.vue";
import DeptManager from "@/views/user/DeptManager.vue";

const activeTab = ref<string>("user");
</script>
<style scoped lang="scss">

.container {
  //min-height: 85%;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-left: 12px;
  padding-right: 12px;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 120px);
    display: flex;
    flex-direction: column;
  }

  .el-tabs {
    display: flex;
    flex-direction: row;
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
</style>