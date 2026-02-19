<template>
<el-col id="container-humanResource" class="container-humanResource">
  <el-row class="content-fixed">
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item :to="{ path: '/home' }">
        主页
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/humanResource' }">
        <div style="font-weight: bolder; color: #41b883">人力资源</div>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </el-row>
  <div class="iframe-container">
    <!-- 加载状态 -->
    <div v-if="loading" class="iframe-loading">
      <p>正在加载人力资源系统...</p>
    </div>
    <!-- 空状态 -->
    <div v-else-if="!configs" class="iframe-empty">
      <p>尚未配置人力资源系统地址</p>
    </div>

    <!-- iframe内容 -->
    <iframe
        v-else
        :src="configs"
        width="100%"
        :height="iframeHeight"
        frameborder="0"
    ></iframe>
  </div>


</el-col>
</template>

<script setup lang="ts">
import {addHumanResourceUrl, infoConfig, listConfig, updateConfig} from "@/api/SysConfigApi";
import {onMounted, reactive, ref} from "vue";
import Constants from "@/model/constants/Constants";
import {computed} from "vue";
const iframeHeight = computed(() => {
  return '800px';
});

const configs = ref<any>('');
const loading=  ref(false)
function loadConfigs() {
  loading.value = true;
  infoConfig(Constants.CONFIG_HUMAN_RESOURCE_URL).then((res) => {
    if (res.code === 200) {
      const val = res.sysConfig.configValue;
      try {
        configs.value = val ? JSON.parse(val): '';
        console.log(configs.value,val)
      } catch (e) {
        console.error('解析 configValue 失败', e);
        configs.value = '';
      }
    }
    loading.value = false;
  });
}


onMounted(()=>{
  loadConfigs()
})
</script>

<style scoped lang="scss">
.container-humanResource {
  width: 100%;
  height: 100%;
  background-color: rgba(247, 247, 247, 0.32);

.content-fixed {
  width: 100%;
  height: 36px;
  padding: 12px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
}
.iframe-loading,.iframe-empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
height: 100px;
  color: #909399;
}
</style>