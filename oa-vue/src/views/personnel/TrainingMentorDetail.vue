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
<!--      <el-tabs-->
<!--          v-model="activeTab"-->
<!--          type="border-card"-->
<!--          tab-position="left"-->
<!--      >-->
<!--        <el-tab-pane label="培训详情" name="info">-->
          <el-col>
            <el-card style="margin-bottom: 20px">
              <div style="width: 100%; height: 240px; padding: 20px 20px; display: flex; flex-direction: row; justify-content: space-between; background-repeat: no-repeat; background-size: cover" :style="{backgroundImage: `url(${bg_train})`}">
                <el-row>
                    <img :src="assets.ic_infinitely" style="width: 240px; height: 200px; background-color: #f0f0f0; border-radius: 20px"/>
                    <div style="display: flex; flex-direction: column; margin-left: 24px; justify-content: space-between">
                    <span style="color: #ffffff; font-size: 22px; font-weight: normal; vertical-align: top">{{ `${data.trainName}(${data.branchName})` }}</span>
                    <div style="display: flex; flex-direction: column;">
                      <el-row>
                        <span style="font-size: 18px; font-weight: bold; color: #f0f0f0"> 当前阶段: </span>
                        <span v-if="data.cyclical" style="font-size: 18px; font-weight: bold; color: #f0f0f0; margin-left: 8px">
                          {{ `${data.cyclical.cyclicalName}(第${data.cyclical.cyclicalIndex}阶段)` }} </span>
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
                        <div style="display: flex; flex-direction: column; padding-right: 32px; justify-content: center; align-items: start; color: #ffffff">
                          <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{data.mentors}} 位</span>
                          <span style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">导师数量</span>
                        </div>
                        <div style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                          <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{ data.members }} 位</span>
                          <span style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">学员数量</span>
                        </div>

                        <div style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                          <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{ data.startDate.toLocaleDateString() }}</span>
                          <span style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">开课时间</span>
                        </div>

                        <div style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                          <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{data.endDate.toLocaleDateString()}}</span>
                          <span style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">结课时间</span>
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
            <CustomTitle title="我的学员"/>
            <el-card>
              <el-table :data="pageInfo_member.list">
                <el-table-column label="工号" prop="username"></el-table-column>
                <el-table-column label="姓名" prop="realName"></el-table-column>
                <el-table-column label="状态" prop="status">
                  <template v-slot:default="scope">
                    <el-tag v-if="scope.row.status === 1000" type="info">待加入</el-tag>
                    <el-tag v-if="scope.row.status === 1001" type="primary">已加入</el-tag>
                    <el-tag v-if="scope.row.status === 1002" type="danger">已退出</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="加入节点" prop="enterNode.cyclicalName"></el-table-column>
                <el-table-column label="退出节点" prop="exitNode"></el-table-column>
                <el-table-column label="action"></el-table-column>
              </el-table>
              <el-row style="width: 100%; display: flex; justify-content: end">
                <el-row class="pagination-container">
                  <el-pagination
                      :current-page="form_member.page"
                      :page-size="form_member.limit"
                      :page-sizes="pageSizes"
                      :total="pageInfo_member.totalCount"
                      size="small"
                      layout="total, sizes, prev, pager, next, jumper"
                      @current-change="handleMentorCurrentChange"
                      @size-change="handleMentorSizeChange"
                  />
                </el-row>
              </el-row>
            </el-card>
            <CustomTitle title="学习反馈"/>
            <TrainingMentorReport :cyclical="data.cyclical" :cyclicals="data.cyclicals"/>
          </el-col>
<!--        </el-tab-pane>-->
<!--        <el-tab-pane label="学习评价" name="report">-->
<!--        </el-tab-pane>-->
<!--      </el-tabs>-->
    </div>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight, CircleCheckFilled, Guide, Medal, More, QuestionFilled} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import AirTimeLine, {type TimelineItem} from "@/views/personnel/components/TrainTimeLine.vue";
import {onMounted, reactive, ref} from "vue";
import bg_train from "@/assets/img/bg_train.png";
import {assets} from "@/utils/Constants";
import {infoTrainBranch, listMyTrainMember, listTrainMember} from "@/api/TrainApi";
import {useRouter} from "vue-router";
import TrainingMentorReport from "@/views/personnel/components/TrainingMentorReport.vue";

const $router = useRouter();

const trainId = ref<string>($router.currentRoute.value.params.trainingId as string);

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

const pageSizes = ref([10, 20, 30, 40, 50]);

const pageInfo_member = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const form_member = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const activeTab = ref('info')

function handleMentorCurrentChange(val: number) {
  form_member.page = val;
  getMember();
}

function handleMentorSizeChange(val: number) {
  form_member.limit = val;
  getMember();
}

function getMember() {
  listMyTrainMember(trainId.value, form_member).then(res => {
    if (res.code === 200) {
      pageInfo_member.totalCount = res.page.totalCount;
      pageInfo_member.pageSize = res.page.pageSize;
      pageInfo_member.totalPage = res.page.totalPage;
      pageInfo_member.currPage = res.page.currPage;
      pageInfo_member.list = res.page.list;
      data.members = res.page.list.length;
      data.mentors = res.page.list.length;
    }
  })
}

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
  getTrainDetail()
  getMember()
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
    overflow-y: scroll;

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

    .pagination-container {
      width: 50%;
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      display: flex;
      flex-direction: row;
      justify-content: end;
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