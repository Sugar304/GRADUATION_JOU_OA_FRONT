<template>
  <div class="custom-title">
    <img v-if="image" :src="image" :style="`height: ${imageSize}; padding: ${imagePadding}`"/>
    <el-divider v-else class="divider-vertical" direction="vertical" :style="{ borderColor: color }"></el-divider>
    <h4 class="title" :style="`color: ${fontStyle?.fontColor}; font-size: ${fontStyle?.fontSize}`">{{ props.title }}</h4>
    <el-divider class="divider-horizontal" border-style="dashed"></el-divider>
  </div>
</template>

<script setup lang="ts">

const props = defineProps<{
  title: string;
  image?: string;
  imageSize?: string
  imagePadding?: string
  height?: number;
  color?: string;
  fontStyle?: {
    fontSize: string;
    fontColor: string;
  }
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
  width: fit-content;
  text-align: center;
  font-weight: bolder;
  writing-mode: vertical-lr;
  /* 控制标题与虚线之间的间距 */
  color: rgba(0, 0, 0, 0.8);
}

.divider-horizontal {
  /* height: 2px; */
  background-color: rgba(212, 212, 212, 0.842);
  flex-grow: 1;
  margin-left: 10px;
}
</style>
