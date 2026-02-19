<template>
  <div
      class="tooltip-content"
      style="border-bottom: 1px solid rgba(255, 255, 255, 0.3); padding: 2px; width: 100%; font-size: 14px;height: 300px"
  >
    <el-row style="display: flex; justify-content: space-between; margin-top: 10px">
      <el-text style="max-width: 60%;font-size: 15px;font-weight: bolder">{{ tooltipData.title }}</el-text>
      <el-tag type="primary" style="width: 50px">{{ tooltipData.count }}人</el-tag>
    </el-row>
    <el-text style="max-width: 60%;font-size: 15px;font-weight: bolder">人员：</el-text>
    <el-scrollbar style="height: 200px">
      <el-row v-for="item in tooltipData.userList">
        <el-text>{{ item.realName }}</el-text>
      </el-row>
    </el-scrollbar>
    <el-row style="width: 100%; margin-top: 15px; display: flex; justify-content: space-between">
      <el-button style=" width: 30%; height:30px" type="warning" @click="closeForm">关闭</el-button>
    </el-row>
  </div>
</template>

<script setup lang="ts">

import {watch, ref} from "vue";

const props = defineProps<{
  tooltipData: any;
}>();

const form = ref<any>()

const emit = defineEmits(['closeTooltip']);

function closeForm() {
  emit('closeTooltip')
}

watch((props.tooltipData), () => {
  if (props.tooltipData) {
    form.value = props.tooltipData;
  }
})
</script>


<style scoped lang="scss">

/* 弹窗内容样式 */
.tooltip-content {
  font-size: 14px; /* 字体大小 */
  color: #333; /* 字体颜色 */
  margin-bottom: 10px; /* 内容与按钮之间的间距 */
}

</style>