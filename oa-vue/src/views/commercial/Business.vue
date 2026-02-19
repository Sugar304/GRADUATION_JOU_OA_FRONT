<template>
  <div class="container-business">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/commercial/business' }">
          <div style="font-weight: bolder; color: #41b883">PPL</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content">
      <el-tabs v-model="activeTab" type="border-card"
               tab-position="left" @tabChange="navigateTo(activeTab)">
        <el-tab-pane label="商机" name="opport">
          <BusinessOpportList :active-tab="activeTab"></BusinessOpportList>
        </el-tab-pane>
        <el-tab-pane label="合同" name="contract">
          <BusinessContractList :active-tab="activeTab"></BusinessContractList>
        </el-tab-pane>
        <el-tab-pane label="投标" name="tender">
          <BusinessTenderList :active-tab="activeTab"></BusinessTenderList>
        </el-tab-pane>
      </el-tabs>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, onUnmounted, reactive, ref, watch} from "vue";
import BusinessOpportList from "@/views/commercial/BusinessOpportList.vue";
import BusinessContractList from "@/views/commercial/BusinessContractList.vue";
import BusinessTenderList from "@/views/commercial/BusinessTenderList.vue";
import {navigateTo, offNavigateChange, onNavigateChange} from "@/utils/NavigatorUtil";

const activeTab = ref<string>("opport");
const text = ref('')
const size = reactive<{
  width: number,
  height: number
}>({
  width: 0,
  height: 0
})
const v2CRef = ref<HTMLElement | null>(null)

function initData() {
}

const getSize = () => {
  if (v2CRef.value) {
    size.width = v2CRef.value.offsetWidth
    size.height = v2CRef.value.offsetHeight
  }
};

const updateHash = (val: HashChangeEvent) => {
  activeTab.value = window.location.hash.replace('#', '');
}

onMounted(() => {
  onNavigateChange(updateHash)
  initData()
})

onUnmounted(() => {
  offNavigateChange(updateHash)
});


</script>


<style scoped lang="scss">
.container-business {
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
    display: flex;
    flex-direction: column;

    .el-tabs {
      width: 100%;
      height: 100%;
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
      //overflow-y: auto;
    }
  }

  .card-view {
    width: 100%;
    height: 100%;
    //border-radius: 20px;
    overflow: auto;
    background: #E5EAF3
  }
}
</style>