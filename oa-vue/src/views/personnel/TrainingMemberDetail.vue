<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/personnel/training' }">
          <div>人员培训</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `${$route.fullPath}`, query: $route.query}">
          <div style="font-weight: bolder; color: #41b883">培训详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content-training">
      <el-tabs
          v-model="activeTab"
          type="border-card"
          tab-position="left"
      >
        <el-tab-pane label="培训详情" name="info">
          <div style="display: flex; flex-direction: column">
            <el-card>
              <div
                  style="width: 100%; height: 240px; padding: 20px 20px; display: flex; flex-direction: row; justify-content: space-between; background-repeat: no-repeat; background-size: cover"
                  :style="{backgroundImage: `url(${bg_train})`}">
                <el-row>
                  <img :src="assets.ic_infinitely"
                       style="width: 240px; height: 200px; background-color: #f0f0f0; border-radius: 20px"/>
                  <div style="display: flex; flex-direction: column; margin-left: 24px; justify-content: space-between">
            <span style="color: #ffffff; font-size: 22px; font-weight: normal; vertical-align: top">{{
                `${data.trainName}(${data.branchName})`
              }}</span>
                    <div style="display: flex; flex-direction: column;">
                      <el-row>
                <span style="font-size: 18px; font-weight: bold; color: #f0f0f0">
                  当前阶段:
                </span>
                        <span v-if="data.cyclical"
                              style="font-size: 18px; font-weight: bold; color: #f0f0f0; margin-left: 8px">
                  {{ `${data.cyclical.cyclicalName}(第${data.cyclical.cyclicalIndex}阶段)` }}
                </span>
                      </el-row>
                      <el-rate
                          v-model="data.rate"
                          size="large"
                          disabled
                          show-score
                          allow-half
                          :text-color="'#ffffff'"
                          score-template="{value} 分"
                          style="--el-rate-fill-color: #fadb14"
                      />
                      <el-row>
                        <div
                            style="display: flex; flex-direction: column; padding-right: 32px; justify-content: center; align-items: start; color: #ffffff">
                        <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                            data.mentors
                          }} 位</span>

                          <span
                              style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">导师数量</span>
                        </div>
                        <div
                            style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                        <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                            data.members
                          }} 位</span>

                          <span
                              style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">学员数量</span>
                        </div>
                        <div
                            style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                          data.startDate.toLocaleDateString()
                        }}</span>

                          <span
                              style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">开课时间</span>
                        </div>
                        <div
                            style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                          data.endDate.toLocaleDateString()
                        }}</span>

                          <span
                              style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">结课时间</span>
                        </div>
                      </el-row>
                    </div>
                  </div>
                </el-row>
                <div style="display: flex; flex-direction: column; justify-content: start">
                  <el-icon :color="'#ffffff'" size="24"
                           style="width: 40px; height: 40px; border-radius: 50%; background-color: #91beff">
                    <More/>
                  </el-icon>
                </div>
              </div>

            </el-card>
            <el-row style="width: 100%; justify-content: center; margin-top: 20px">
                          <span v-if="data.cyclical" style="font-size: 16px; font-weight: bold; margin-top: 4px">
                  当前阶段: {{ data.cyclical.cyclicalName }}
        距离下一阶段开始还有<span style="color: #d13a3a; font-weight: bolder">{{ countdown }}</span>
        </span>
            </el-row>
          </div>
        </el-tab-pane>
        <el-tab-pane label="学习反馈" name="report">
          <TrainingMemberReport v-if="data.cyclical && data.cyclical.cyclicalIndex !== 0"/>
          <el-empty v-else description="培训紧急筹备中, 请稍后...">
            <template #image>
              <img src="@/assets/img/ic_train_preparation.svg"/>
            </template>
          </el-empty>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight, CircleCheckFilled, Guide, Medal, More, QuestionFilled} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import AirTimeLine, {type TimelineItem} from "@/views/personnel/components/TrainTimeLine.vue";
import {onMounted, onUnmounted, reactive, ref} from "vue";
import ProjectInfo from "@/views/project/components/ProjectInfo.vue";
import TrainingReportTimeLineItem from "@/views/personnel/components/TrainingReportTimeLineItem.vue";
import TrainingMemberReport from "@/views/personnel/components/TrainingMemberReport.vue";
import bg_train from "@/assets/img/bg_train.png";
import {assets} from "@/utils/Constants";
import {infoTrainBranch} from "@/api/TrainApi";
import {useRouter, useRoute} from "vue-router";

const $router = useRouter();
const $route = useRoute()

const trainId = ref<string>($router.currentRoute.value.params.trainingId as string);

const countdown = ref<string>('')

let interval: NodeJS.Timeout | undefined = undefined

const data = reactive<{
  trainName: string,
  branchName: string,
  rate: number,
  cyclical: any | null,
  cyclicals: any[],
  mentors: number,
  members: number,
  startDate: Date,
  endDate: Date
}>({
  trainName: '',
  branchName: '',
  rate: 5,
  cyclical: null,
  cyclicals: [],
  mentors: 0,
  members: 0,
  startDate: new Date(),
  endDate: new Date()
})

const activeTab = ref('info')

function getTrainDetail() {
  infoTrainBranch(trainId.value).then(res => {
    if (res.code === 200) {
      data.trainName = res.train.trainName
      data.branchName = res.train.branchName
      data.rate = 5
      data.cyclical = res.train.cyclical
      data.cyclicals = res.train.cyclicals
      data.startDate = new Date(res.train.startDate)
      data.endDate = new Date(res.train.endDate)
    }
  })
}

onMounted(() => {
  if ($route.query.fromJump) {
    console.log('跳转过来的');
    // 可以在这里添加其他需要执行的操作
    activeTab.value = 'report'
    getTrainDetail()
  }
  getTrainDetail()
  interval = setInterval(() => {
    const now = new Date()
    const target = new Date(data.cyclical.endDate)
    target.setDate(target.getDate() + 1)
    target.setHours(0, 0, 0, 0)
    const val = Math.ceil((target.getTime() - now.getTime()) / 1000)
    const minu = Math.ceil(val / 60)
    if (minu >= 1) {
      const hour = Math.ceil(val / 60 / 60)
      if (hour >= 1) {
        const day = Math.ceil(val / 60 / 60 / 24)
        if (day > 1) {
          countdown.value = `${day}天${hour % 24}小时${minu % 60}分钟${val % 60}秒`
        } else {
          countdown.value = `${hour}小时${minu % 60}分钟${val % 60}秒`
        }
      } else {
        countdown.value = `${minu}分钟${val % 60}秒`
      }
    } else {
      countdown.value = `${val}秒`
    }
  }, 1000)
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})

</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  padding-left: 12px;
  padding-right: 12px;
  flex-direction: column;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;

    .text-title {
      font-size: 16px;
      font-weight: bolder;
      color: #000000;
      text-align: start;
      width: 100%;

      .text-content {
        font-size: 15px;
        margin-left: 5px;
        font-weight: bold;
        text-align: start;
      }
    }
  }

  .content-training {
    width: 100%;
    height: 0;
    flex: 1;
    display: flex;
    flex-direction: column;

    .el-tabs {
      display: flex;
      width: 100%;
      height: 0;
      flex: 1
    }

    :deep(.el-tabs__content) {
      //width: 500px;
      width: calc(100% - 106.52px);
      height: calc(100%) !important;
      display: flex;
      flex-direction: column;
    }

    :deep(.el-tab-pane) {
      width: 100%;
      height: 100%;
      overflow-y: auto;
    }

    .train-item-content {
      display: flex;
      align-items: center;
      padding: 15px;

      .train-image {
        width: 150px;
        height: 150px;
        object-fit: cover;
        margin-right: 15px;
        transition: transform 0.3s ease;

        &:hover {
          transform: scale(1.1);
        }
      }

      .train-info {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .train-name {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .train-description {
          font-size: 14px;
          color: #666;
          margin-bottom: 15px;
        }

        .train-button {
          font-size: 14px;
          padding: 5px 20px;
          align-self: flex-start;
        }
      }
    }

  }
}
</style>