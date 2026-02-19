<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product' }">
          <div style="font-weight: bolder; color: #41b883">产品介绍</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content">
      <el-tabs v-model="activeTab" type="border-card">
        <!--        <el-card class="card-view">-->
        <el-tab-pane label="芯片器件" name="chips">
          <TechnicalChips></TechnicalChips>
        </el-tab-pane>
        <el-tab-pane label="软件产品" name="software">
          <!--            <TechnicalSoftWare></TechnicalSoftWare>-->
          <ProductList :active="activeTab"></ProductList>
        </el-tab-pane>
        <el-tab-pane label="终端产品" name="terminal">
          <!--            <TechnicalTerminal></TechnicalTerminal>-->
          <!--            <ProductDetail></ProductDetail>-->
          <ProductList :active="activeTab"></ProductList>
        </el-tab-pane>
        <!--        </el-card>-->
      </el-tabs>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import TechnicalChips from "@/views/product/components/TechnicalChips.vue";
import {onMounted, ref} from "vue";
import ProductList from "@/views/product/ProductList.vue";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";

export interface Product {
  productId: string;
  productIcon: string;
  productName: string;
  productType: number;
  brief: string;
  rotate: any[];
  video: any[];
  specificity: string;
  scenario: string;
  parameters: string;
  other: string;
}


const activeTab = ref<string>("chips");
const text = ref('')

function initData() {
  let rememberData = Storage.get(Constants.STORAGE_PRODUCT_REMINDER_TAB)
  if (rememberData) {
    activeTab.value = rememberData
    Storage.set(Constants.STORAGE_PRODUCT_REMINDER_TAB, null)
    Storage.set(Constants.STORAGE_PRODUCT_REMINDER_MODEL, null)
  }
}

onMounted(() => {
  initData()
})


</script>


<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
  }

  .card-view {
    width: 100%;
    height: 100%;
    //border-radius: 20px;
    overflow: auto;
    background: #E5EAF3
  }

  .el-tabs {
    width: 100%;
    height: 100%;
  }

  :deep(.el-tabs__content) {
    width: 100%;
    height: calc(100% - 38.8px) !important;
  }

  :deep(.el-tab-pane) {
    width: 100%;
    height: 100%;
    //overflow-y: auto;
  }
}
</style>