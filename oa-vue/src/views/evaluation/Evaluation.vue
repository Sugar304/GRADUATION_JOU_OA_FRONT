<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/evaluation' }">
          <div style="font-weight: bolder; color: #41b883">项目评估</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-row style="width: 100%">
      <el-tabs v-model="activeTab" type="border-card" style="width: 100%;;height: 100%;border-radius: 20px">
        <el-card class="card-view">
          <el-tab-pane label="项目评估" :active-tab="activeTab" name="evaluate">
            <EvaluateProject/>
          </el-tab-pane>
          <el-tab-pane label="工作量维护" :active-tab="activeTab" name="maintenance">
            <EvaluationMaintenance/>
          </el-tab-pane>
          <el-tab-pane label="评估模板管理" :active-tab="activeTab" name="template">
            <EvaluationTemplate/>
          </el-tab-pane>
        </el-card>
      </el-tabs>
    </el-row>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {ref} from "vue";
import EvaluateProject from "@/views/evaluation/components/EvaluateProject.vue";
import EvaluationTemplate from "@/views/evaluation/components/EvaluationTemplate.vue";
import EvaluationMaintenance from "@/views/evaluation/components/EvaluationMaintenance.vue";

const activeTab = ref<string>("evaluate");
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
  }

  .card-view {
    width: 100%;
    height: 100%;
    border-radius: 20px;
    overflow: auto;
    background: #E5EAF3
  }

  :deep(.el-tabs--border-card ) {
    border: 0;
  }
}
</style>