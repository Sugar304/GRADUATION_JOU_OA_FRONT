<template>
  <el-col :span="6" style="margin-bottom: 20px;display: flex; align-items: center;justify-content: center;">
    <el-link :href="data.url" target ="_blank">
      <div class="content">
        <img :src="data.faviconUrl" style="width: 30px;height: 30px" alt="">
        <el-col style="display: flex;flex-direction: column; align-items: start;margin-left: 10px">
          <div style="font-size: 20px;font-weight: bold">{{ data.name }}</div>
          <div>{{ data.description }}</div>
        </el-col>
      </div>
    </el-link>
  </el-col>
</template>

<script setup lang="ts">
const props = defineProps<{
  data: {
    name: string,
    url: string,
    faviconUrl: string,
    description: string
  }
}>();
</script>

<style scoped lang="scss">
.content {
  display: flex;
  width: 200px;
  flex-direction: row;
  align-items: center;
  border-radius: 10px;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  padding: 10px;
  background-color: #ffffff
}
</style>