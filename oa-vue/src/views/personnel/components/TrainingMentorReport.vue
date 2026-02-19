<template>
  <el-row style="width: 100%; height: 100%">
    <el-card style="width: 100%; height: 100%">
      <el-row style="align-items: center; margin-bottom: 10px; gap: 10px;">
        <!-- LOB Filter Buttons -->
        <div style="width: 0; flex-grow: 1">
          <div
              style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 100%; gap: 10px;"
              @wheel.prevent="handleCyclicalWheel">
            <div v-for="item in cyclicals"
                 :key="item.cyclicalId"
                 style="flex-shrink: 0;">
              <el-tooltip
                  :content="`${item.cyclicalIndex}`"
                  placement="top"
                  :show-after="200"
              >
                <el-button
                    v-if="item.cyclicalIndex !== 0 && item. status != 1000"
                    type="primary"
                    plain
                    :class="{'group-button-sec': true, 'active': selectCyclical === item.cyclicalId }"
                    style="border: none; min-width: 50px; padding: 0 10px;"
                    @click="handleCyclicalSelect(item.cyclicalId)"
                >
                  {{ item.cyclicalName }}
                </el-button>
              </el-tooltip>
            </div>
          </div>
        </div>
        <!-- Status Filter Buttons -->
      </el-row>
      <el-divider/>
      <el-row>
        <el-col :span="6" align="middle">
          <el-statistic title="本阶段应交" :value="statistic.total">
            <template #title>
              <el-row style="width: 100%; justify-content: center; align-items: center">
                <img src="@/assets/img/ic_report_statistic_total.svg" style="width: 12px; height: 12px; margin-right: 4px"/>
                本阶段应交
              </el-row>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6" align="middle">
          <el-statistic :value="statistic.submited">
            <template #title>
              <el-row style="width: 100%; justify-content: center; align-items: center">
                <img src="@/assets/img/ic_report_statistic_submited.svg" style="width: 12px; height: 12px; margin-right: 4px"/>
                已提交反馈
              </el-row>
            </template>
            <template #suffix></template>
          </el-statistic>
        </el-col>
        <el-col :span="6" align="middle">
          <el-statistic title="已评审反馈" :value="statistic.finished">
            <template #title>
              <el-row style="width: 100%; justify-content: center; align-items: center">
                <img src="@/assets/img/ic_report_statistic_finished.svg" style="width: 16px; height: 16px; margin-right: 4px"/>
                已评审反馈
              </el-row>
            </template>
          </el-statistic>
        </el-col>
        <el-col :span="6" align="middle">
          <el-statistic title="逾期学员" :value="statistic.timeout">
            <template #title>
              <el-row style="width: 100%; justify-content: center; align-items: center">
                <el-icon size="16px" :color="'#f56c6c'" style="margin-right: 4px">
                  <WarningFilled/>
                </el-icon>
                逾期学员
              </el-row>
            </template>
          </el-statistic>
        </el-col>
      </el-row>
      <el-divider/>
      <el-table :data="pageInfo_report.list" fit stripe border
                style="height: 0; flex-grow: 1">
        <template #empty>
          <el-empty style="height: 360px"></el-empty>
        </template>
        <el-table-column label="阶段" prop="cyclicalId">
          <template v-slot:default="scope">
            {{ `${scope.row.cyclicalName}(第${scope.row.cyclicalIndex}阶段)` }}
          </template>
        </el-table-column>
        <el-table-column label="学员" prop="author">
          <template v-slot:default="scope">
            {{ `${scope.row.author.realName}(${scope.row.author.username})` }}
          </template>
        </el-table-column>
        <el-table-column label="行动计划完成情况" prop="completion" min-width="160">
          <template #header>
            <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
              <el-icon :color="'#9ad77c'">
                <Medal/>
              </el-icon>
              <span style="color: #9ad77c;font-size: 14px; font-weight: bolder; font-style: italic;">行动计划完成情况</span>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column label="遇到的问题和解决办法" prop="solution" min-width="160">
          <template #header>
            <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
              <el-icon :color="'#ecb666'">
                <QuestionFilled/>
              </el-icon>
              <span
                  style="color: #ecb666;font-size: 14px; font-weight: bolder; font-style: italic;">遇到的问题与解决办法</span>
            </el-row>
          </template>
        </el-table-column>
        <el-table-column label="导师指导意见" prop="evaluation" min-width="160">
          <template #header>
            <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
              <el-icon :color="'#409eff'" size="14" style="margin-left: -14px">
                <Guide/>
              </el-icon>
              <span style="color: #409eff;font-size: 14px; font-weight: bolder; font-style: italic;">导师指导</span>
            </el-row>
          </template>
          <template v-slot:default="scope">
            <el-col v-if="scope.row.status === 1003 || scope.row.status === 1006">
              <el-row style="width: 100%;">
                <el-text
                    style="margin-top: 4px; font-size: 13px; white-space: pre-line; text-align: start; align-content: center; width: 100%; min-height: 100px; border-radius: 20px; background-color: #ebeef5; padding: 8px 10px">
                  {{ scope.row.evaluation }}
                </el-text>
                <el-row style="width: 100%; justify-content: space-between; align-items: center; margin-top: 8px">
                  <el-row style="align-items: center">
                    <img src="@/assets/img/ic_train_mentor.svg" style="width: 24px; height: 24px"/>
                    <span style="font-size: 13px; margin-left: 4px; font-weight: bold"> {{ scope.row.reviewer?.realName  }}</span>
                  </el-row>
                  <span style="font-size: 13px; margin-left: 2px">{{ CommonUtil.formatUTCDateString(scope.row.reviewTime) }}</span>
                </el-row>
              </el-row>
            </el-col>
            <el-empty v-else :image-size="64" style="padding: 0"></el-empty>
          </template>
        </el-table-column>
        <el-table-column label="状态" prop="status">
          <template v-slot:default="scope">
            <el-tag v-if="scope.row.status === 1001" type="info">
              待提交
            </el-tag>
            <el-tag v-else-if="scope.row.status === 1002" type="primary">
              已提交(待评审)
            </el-tag>
            <el-tag v-else-if="scope.row.status === 1003" type="success">
              已完成
            </el-tag>
            <el-tag v-else-if="scope.row.status === 1004" type="danger">
              逾期
            </el-tag>
            <el-tag v-else-if="scope.row.status === 1005" type="warning">
              补交
            </el-tag>
            <el-tag v-else-if="scope.row.status === 1006" style="color: #ff82a5; background: linear-gradient(135deg, #f4edf6 70%, #f4cce0 100%)">
              已完成(补交)
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="提交时间" prop="createdTime">
          <template v-slot:default="scope">
            {{ scope.row.submitTime ? CommonUtil.formatUTCDateString(scope.row.submitTime) : 'NAN' }}
          </template>
        </el-table-column>
        <el-table-column label="评价" align="center">
          <template v-slot:default="scope">
            <el-button size="small" type="primary" v-if="scope.row.status === 1002 || scope.row.status === 1005" @click="showSubmitDialog(scope.row.reportId)">评价
            </el-button>
            <el-button size="small" type="warning" v-else-if="scope.row.status === 1003 || scope.row.status === 1006" @click="showUpdateDialog(scope.row.reportId)">
              修改
            </el-button>
            <el-tag size="small" type="info" v-else>不可操作</el-tag>
          </template>
        </el-table-column>
      </el-table>
      <el-row style="width: 100%; display: flex; justify-content: end;">
        <el-row class="pagination-container">
          <el-pagination
              :current-page="form_report.page"
              :page-size="form_report.limit"
              :page-sizes="pageSizes"
              :total="pageInfo_report.totalCount"
              size="small"
              layout="total, sizes, prev, pager, next, jumper"
              @current-change="handleReportCurrentChange"
              @size-change="handleReportSizeChange"
          />
        </el-row>
      </el-row>
    </el-card>
    <el-dialog v-model="dialogVisible" width="800px" center :show-close="false" :close-on-click-modal="false"
               :close-on-press-escape="false" style="border-radius: 10px">
      <template #header="{ close, titleId, titleClass }">
        <h3 style="color:black;">学习反馈建议 —— {{ (new Date()).toLocaleDateString() }}</h3>
      </template>
      <el-col>
        <el-form :model="form_report" label-position="top">
          <el-form-item label="导师指导建议" prop="solution">
            <template #label>
              <el-row style="margin-top: 10px; align-items: center">
                <img src="@/assets/img/ic_train_report_evalution.svg" style="width: 24px; height: 24px"/>
                <span
                    style="color: #1296db;font-size: 16px; font-weight: bolder; font-style: italic;">导师指导建议</span>
              </el-row>
            </template>
            <el-input
                v-model="form_evaluation.evaluation"
                style="width: 100%"
                :rows="5"
                type="textarea"
                placeholder="请填写遇到的问题和解决办法"
            />
          </el-form-item>
        </el-form>

      </el-col>
      <template #footer>
        <el-row class="dialog-footer"
                style="justify-content: space-between; width: 100%; padding-left: 30px; padding-right: 30px">
          <el-button @click="closeDialog">取消</el-button>
          <el-button type="primary" @click="submit">
            提交
          </el-button>
        </el-row>
      </template>
    </el-dialog>
  </el-row>
</template>

<script setup lang="ts">
import TrainingReportTimeLineItem from "@/views/personnel/components/TrainingReportTimeLineItem.vue";
import {onMounted, reactive, ref, watch} from "vue";
import {ChatLineRound, Guide, Male, Medal, QuestionFilled, WarningFilled} from "@element-plus/icons-vue";
import {
  evaluateTrainReport,
  listMemberTrainReport, listMentorTrainReport,
  listTrainReport, reevaluateTrainReport,
  saveTrainReport,
  statisticReport
} from "@/api/TrainApi";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";
import {ElMessage} from "element-plus";

const props = defineProps<{
  cyclical: any
  cyclicals: any[]
}>()

const pageSizes = ref([10, 20, 30, 40, 50]);

const $router = useRouter();

const trainId = ref<string>($router.currentRoute.value.params.trainingId as string);

const statistic = reactive({
  total: 0,
  submited: 0,
  finished: 0,
  timeout: 0
})

const dialogVisible = ref<boolean>(false)

const selectCyclical = ref<string | null>(null)

const form_report = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const pageInfo_report = reactive<{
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


const evaluation_mode = ref<'submit' | 'update' | undefined>(undefined)

const form_evaluation = reactive<{
  reportId: string | undefined,
  evaluation: string
}>({
  reportId: '',
  evaluation: ''
})

function handleReportSizeChange(val: number) {
  form_report.limit = val;
  getReport();
}

function handleReportCurrentChange(val: number) {
  form_report.page = val;
  getReport();
}

function getReport() {
  form_report.extra = []
  if (selectCyclical.value) {
    form_report.extra.push({
      field: 'cyclicalId',
      value: selectCyclical.value,
      type: 'equal'
    })
  }
  listMentorTrainReport(trainId.value, form_report).then(res => {
    if (res.code === 200) {
      pageInfo_report.totalCount = res.page.totalCount;
      pageInfo_report.pageSize = res.page.pageSize;
      pageInfo_report.totalPage = res.page.totalPage;
      pageInfo_report.currPage = res.page.currPage;
      pageInfo_report.list = res.page.list;
    }
  })
}

const handleCyclicalSelect = (val: string | null) => {
  selectCyclical.value = val
  getReport()
}

const handleCyclicalWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
};

const showSubmitDialog = (val: string) => {
  evaluation_mode.value = 'submit'
  form_evaluation.reportId = val
  dialogVisible.value = true;
}

const showUpdateDialog = (val: string) => {
  evaluation_mode.value = 'update'
  form_evaluation.reportId = val
  dialogVisible.value = true;
}

const closeDialog = () => {
  evaluation_mode.value = undefined
  form_evaluation.reportId = undefined
  dialogVisible.value = false;
}

const submit = () => {
  if (evaluation_mode.value === 'submit') {
    evaluateTrainReport(form_evaluation).then((res) => {
      if (res.code === 200) {
        closeDialog()
        ElMessage.success("提交评价成功");
        getReport()
      }
    })
  } else if (evaluation_mode.value === 'update') {
    reevaluateTrainReport(form_evaluation).then((res) => {
      if (res.code === 200) {
        closeDialog()
        ElMessage.success("修改评价成功");
        getReport()
      }
    })
  }

}

watch(() => props.cyclical, () => {
  selectCyclical.value = props.cyclical?.cyclicalId;
  getReport()
}, {immediate: true})

watch(() => selectCyclical.value, () => {
  if (selectCyclical.value) {
    statisticReport({trbId: trainId.value, cyclicalId: selectCyclical.value}).then(res => {
      if (res.code === 200) {
        statistic.total = res.statistic.total
        statistic.submited = res.statistic.submited
        statistic.finished = res.statistic.finished
        statistic.timeout = res.statistic.timeout
      }
    })
  }
})
</script>

<style scoped lang="scss">
:deep(.el-card__body) {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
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

.group-button-sec {
  height: 25px;
  margin-right: 8px;
}

.active {
  background-color: #409eff; /* 选中按钮的背景颜色 */
  color: #fff; /* 选中按钮的文字颜色 */
  /* 其他样式 */
}
</style>