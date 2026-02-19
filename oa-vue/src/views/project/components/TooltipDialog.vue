<template>

  <el-form
      :model="tooltipData"
      class="tooltip-content"
      style="border-bottom: 1px solid rgba(255, 255, 255, 0.3); padding: 2px; width: 100%; font-size: 14px;"
  >
    <el-row style="display: flex; justify-content: space-between;">
      <el-text style="width: 100%; color: black">{{ tooltipData.title }}</el-text>
    </el-row>
    <el-row style="display: flex; justify-content: space-between; margin-top: 10px">
      <el-text style="max-width: 60%">{{riskTitle}}</el-text>
      <el-text style="color: black">{{ tooltipData.value }}</el-text>
    </el-row>

    <el-row style="display: flex; justify-content: space-between; margin-top: 5px">
      <el-text style="width: 50%">风险等级:</el-text>
      <el-select
          v-model="tooltipData.risk"
          style="width:50% ; z-index: 9900;"
          clearable
          filterable
          popper-append-to-body
      >
        <el-option
            v-for="(item,index) in riskLevels"
            :key=index
            :label="item"
            :value=item
        >
        </el-option>
      </el-select>
    </el-row>
    <el-row style="width: 100%; display: flex; justify-content: space-between; margin-top: 5px">
      <el-text style="width: 50%">备注</el-text>
      <el-input type="textarea" style="width: 50%" v-model="tooltipData.brief"></el-input>
    </el-row>
    <el-row style="width: 100%; margin-top: 10px ">

      <el-text style="width: 70%">{{ tooltipData.isIdentified ? '已确认风险' : '未确认风险' }}</el-text>
      <el-button style="width: 30%" :icon="tooltipData.isIdentified?CloseBold:Select" type="danger"
                 @click="tooltipData.isIdentified = !tooltipData.isIdentified"></el-button>
    </el-row>
    <el-row style="width: 100%; margin-top: 15px; display: flex; justify-content: space-between">
      <el-button style=" width: 45%" type="warning" @click="closeForm">取消</el-button>
      <el-button style=" width: 45%" @click="submitForm()">保存修改</el-button>
    </el-row>
  </el-form>
</template>

<script setup lang="ts">

import {CloseBold, Select} from "@element-plus/icons-vue";
import {watch, ref} from "vue";

const props = defineProps<{
  tooltipData: any;
  riskTitle?: string
}>();

const riskLevels = ref<string[]>(['正常', '低风险', '中风险', '高风险']); // 风险级别

const form = ref<any>()

const emit = defineEmits(['submitRiskUpdate', 'closeTooltip']);

function closeForm(){
  emit('closeTooltip')
}

function submitForm(){
  emit("submitRiskUpdate", form.value)
}


watch((props.tooltipData),()=>{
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