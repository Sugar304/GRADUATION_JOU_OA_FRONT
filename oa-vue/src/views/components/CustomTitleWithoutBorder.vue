<template>
  <div class="custom-title">
    <el-divider class="divider-vertical" direction="vertical" :style="{ borderColor: color }"></el-divider>
    <h4 class="title">{{ title }}</h4>
  </div>
</template>

<script setup lang="ts">

const props = defineProps<{
  title: string;
  height?: number;
  color?: string;
}>();
</script>

<style scoped>
.custom-title {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  height: 40px;
  padding: 10px 0;
}

.divider-vertical {
  width: 4px;
  height: 18px;
  border-width: 4px;
  margin-right: 4px;
  border-color: rgb(105, 250, 255);
  /* 控制竖线与标题之间的间距 */
}

.title {
  text-align: center;
  font-weight: bolder;
}

.divider-horizontal {
  /* height: 2px; */
  background-color: rgba(212, 212, 212, 0.842);
  flex-grow: 1;
  margin-left: 10px;
}
</style>
