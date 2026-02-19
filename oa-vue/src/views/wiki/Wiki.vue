<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/wiki' }">
          <div style="font-weight: bolder; color: #41b883">wiki</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-row style="width: 100%">
      <el-tabs v-model="activeTab" type="border-card" style="width: 100%;;height: 100%;border-radius: 20px">
        <el-card class="card-view">
          <el-tab-pane label="网站导航" :active-tab="activeTab" name="website">
            <WikiWebsite :active-tab="activeTab"></WikiWebsite>
          </el-tab-pane>
          <el-tab-pane label="文档" :active-tab="activeTab" name="document">
            <WikiDocument :active-tab="activeTab"></WikiDocument>
          </el-tab-pane>
          <el-tab-pane label="共享文档" :active-tab="activeTab" name="shareddocument">

                <WikiSharedDocument :active-tab="activeTab"/>

          </el-tab-pane>
          <el-tab-pane label="图床" :active-tab="activeTab" name="img-host">
            <ImgHost :active-tab="activeTab"></ImgHost>
          </el-tab-pane>

          <el-tab-pane label="工具" name="tools" :active-tab="activeTab">该功能尚未开发，敬请期待！</el-tab-pane>
          <el-tab-pane label="其他" name="else" :active-tab="activeTab">该功能尚未开发，敬请期待！</el-tab-pane>
        </el-card>
      </el-tabs>
    </el-row>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from '@element-plus/icons-vue'
import {onMounted, ref} from "vue";
import WikiWebsite from "@/views/wiki/components/WikiWebsite.vue";
import WikiDocument from "@/views/wiki/components/WikiDocument.vue"
import ImgHost from "@/views/wiki/components/ImgHost.vue";
import WikiSharedDocument from "@/views/wiki/components/WikiSharedDocument.vue";

const activeTab = ref<string>("website");
onMounted(async () => {
})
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

  .card-view {
    width: 100%;
    height: 100%;
    border-radius: 20px;
    overflow: auto;
    background: #E5EAF3
  }

  :deep(.el-tabs__header) {
    border-radius: 20px;
  }

  :deep(.el-tabs__item) {
    border-radius: 20px;
  }

  :deep(.el-tabs--border-card ) {
    border: 0;
  }

}
</style>