<template>
  <el-row style="width: 100%; position: relative;">
    <div style="width: 75%; min-width: 500px; max-width: 800px">
      <el-card>
        <el-row style="width: 100%; justify-content: space-between">
          <el-tag type="info">第一期</el-tag>
          <el-row v-if="data.status === 1002" style="align-items: center; background-color: #f0f9eb; border-radius: 20px;">
            <el-icon :color="'#67c23a'" size="28px">
              <CircleCheckFilled/>
            </el-icon>
            <span
                style="color: #9f9f9f; margin-left: 4px; padding-top: 4px; padding-bottom: 4px;
                padding-right: 8px; line-height: 20px">已提交</span>
          </el-row>
          <el-row v-else style="align-items: center; background-color: #f9f7eb; border-radius: 20px;">
            <el-icon :color="'#eba12f'" size="28px">
              <CircleCheckFilled/>
            </el-icon>
            <span
                style="color: #9f9f9f; margin-left: 4px; padding-top: 4px; padding-bottom: 4px;
                padding-right: 8px; line-height: 20px">已补交</span>
          </el-row>
        </el-row>
        <el-row style="margin-top: 10px; align-items: center">
          <el-icon :color="'#9ad77c'">
            <Medal/>
          </el-icon>
          <span style="color: #9ad77c;font-size: 14px; font-weight: bolder; font-style: italic;">行动计划完成情况</span>
        </el-row>
        <el-row style="width: 100%;">
          <el-text
              style="margin-top: 4px; font-size: 13px; white-space: pre-line; text-align: start; align-content: center; width: 100%; min-height: 80px; border-radius: 20px; background-color: #ebeef5; padding: 8px 10px">
            {{ data.completion }}
          </el-text>
        </el-row>
        <el-row style="margin-top: 10px; align-items: center">
          <el-icon :color="'#ecb666'">
            <QuestionFilled/>
          </el-icon>
          <span
              style="color: #ecb666;font-size: 14px; font-weight: bolder; font-style: italic;">遇到的问题与解决办法</span>
        </el-row>
        <el-row style="width: 100%;">
          <el-text
              style="margin-top: 4px; font-size: 13px; white-space: pre-line; text-align: start; align-content: center; width: 100%; min-height: 80px; border-radius: 20px; background-color: #ebeef5; padding: 8px 10px">
            {{ data.solution }}
          </el-text>
        </el-row>
        <p style="margin-top: 8px">{{ CommonUtil.formatUTCDateString(data.submitTime) }}</p>
        <img v-if="data.status === 1002" src="@/assets/img/ic_train_report_evaluting.svg" style="bottom: 60px;" class="fixed-image"/>
        <img v-else-if="data.status === 1003" src="@/assets/img/ic_train_report_evaluted.svg" class="fixed-image"/>

        <el-button style="margin-top: 20px;" v-if="props.data.status == 1002" type="primary" @click="showChangeDialog">修改</el-button>
      </el-card>

    </div>
    <div v-if="data.status === 1003 || (data.status === 1006)" class="line-link"></div>
    <div v-if="data.status === 1003 || (data.status === 1006)" style="width: 0; flex-grow: 1; max-width: 500px; height: auto; margin-left: 175px; margin-top: 80px; margin-right: 40px;">
      <el-card style="border-radius: 20px">
        <el-row style="margin-top: 10px; align-items: center">
          <el-icon :color="'#409eff'">
            <Guide/>
          </el-icon>
          <span style="color: #409eff;font-size: 14px; font-weight: bolder; font-style: italic;">导师指导</span>
        </el-row>
        <el-row style="width: 100%;">
          <el-text
              style="margin-top: 4px; font-size: 13px; white-space: pre-line; text-align: start; align-content: center; width: 100%; min-height: 100px; border-radius: 20px; background-color: #ebeef5; padding: 8px 10px">
            {{ data.evaluation }}
          </el-text>
        </el-row>
        <el-row style="width: 100%; margin-top: 8px; justify-content: space-between; align-items: center">
          <el-row style="align-items: center">
            <img src="@/assets/img/ic_train_mentor.svg" style="width: 24px; height: 24px"/>
            <span style="font-size: 13px; margin-left: 4px; font-weight: bold"> {{ data.reviewer?.realName  }}</span>
          </el-row>

          <p>{{ CommonUtil.formatUTCDateString(data.submitTime) }}</p>
        </el-row>
      </el-card>
    </div>
  </el-row>
</template>

<script setup lang="ts">
import {CircleCheckFilled, Guide, Medal, QuestionFilled} from "@element-plus/icons-vue";
import {progressProps} from "element-plus";
import CommonUtil from "../../../utils/CommonUtil";
import {onMounted} from "vue";

interface TrainingReportTimeLineItemModel {
  completion: string
  solution: string
  evaluation: string
  status: number
  submitTime: string
  reviewer: any
  reviewTime: string
}

const props = defineProps<{
  data: TrainingReportTimeLineItemModel
}>()

const emit = defineEmits(['showChangeDialog']);

const showChangeDialog = () => {
  emit('showChangeDialog')
}

defineExpose({
  showChangeDialog
})
</script>

<style scoped lang="scss">

:deep(.el-card__body) {
  width: 100%;
  //height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.fixed-image {
  position: absolute; /* 设置图片为绝对定位 */
  bottom: 10px; /* 固定在底部 */
  right: 10px; /* 固定在右侧 */
  width: 80px; /* 图片宽度 */
  height: 80px; /* 图片高度 */
}

.line-link {
  border-radius: 1px;
  position: absolute;
  top: 36%;
  left: max(500px, min(75%, 800px)); /* 起始位置 */
  width: 20px; /* 第一段横线 */
  height: 2px;
  background-color: #31d7db;
}

.line-link::before {
  border-radius: 1px;
  content: "";
  position: absolute;
  top: calc(100% - 2px); /* 向下延伸 */
  left: calc(100% - 1px);
  width: 120px; /* 斜线段的水平宽度 */
  height: 2px;
  background-color: #31d7db;
  transform: rotate(30deg); /* 斜线效果 */
  transform-origin: left;
}

.line-link::after {
  content: "";
  position: absolute;
  top: calc(100% + 58px); /* 斜线末端对齐 */
  left: calc(100% + 102px); /* 斜线末端对齐 */
  width: 50px; /* 第二段横线 */
  height: 2px;
  background-color: #31d7db;
}
</style>