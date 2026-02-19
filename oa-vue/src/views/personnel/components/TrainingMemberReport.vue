<template>
  <div>
    <el-timeline style="width: 100%">
      <el-timeline-item v-for="item in data" :timestamp="`${item.cyclicalName}(第${item.cyclicalIndex}阶段)`"
                        placement="top">
        <el-card v-if="item.status === 1001" style="width: 95%">
          <el-empty :image-size="200">
            <el-button type="primary" @click="showReportDialog(item.reportId)">立即填写</el-button>
          </el-empty>
        </el-card>

        <TrainingReportTimeLineItem @showChangeDialog="childOpenChangeDialog" v-else-if="item.status === 1002 || item.status === 1003 || item.status === 1005 || item.status === 1006"
                                    :data="{
                evaluation: item.evaluation,
                solution: item.solution,
                completion: item.completion,
                status: item.status,
                submitTime: item.submitTime,
                reviewer: item.reviewer,
                reviewTime: item.reviewTime
              }"></TrainingReportTimeLineItem>
        <el-card v-else style="width: 75%; min-width: 500px; max-width: 800px">
          <el-result
              icon="warning"
              title="学习反馈已逾期"
              sub-title="请补交学习反馈"
          >
            <template #extra>
              <el-button type="primary" @click="showReplaceDialog(item.reportId)">补交</el-button>
            </template>
          </el-result>
        </el-card>
      </el-timeline-item>
    </el-timeline>
    <el-dialog v-model="dialogVisible" width="800px" center :show-close="false" :close-on-click-modal="false"
               :close-on-press-escape="false" style="border-radius: 10px">
      <template #header="{ close, titleId, titleClass }">
        <h3 style="color:black;">学习反馈 —— {{ (new Date()).toLocaleDateString() }}</h3>
      </template>
      <el-col>
        <el-form :model="form_report" label-position="top">
          <el-form-item label="行动计划与完成情况" prop="completion">
            <template #label>
              <el-row style="margin-top: 10px; align-items: center">
                <el-icon :color="'#9ad77c'">
                  <Medal/>
                </el-icon>
                <span
                    style="color: #9ad77c;font-size: 16px; font-weight: bolder; font-style: italic;">行动计划完成情况</span>
              </el-row>
            </template>
            <el-input
                v-model="form_report.completion"
                style="width: 100%"
                type="textarea"
                :rows="5"
                placeholder="请填写行动计划与完成情况"
            />
          </el-form-item>
          <el-form-item label="遇到的问题和解决办法" prop="solution">
            <template #label>
              <el-row style="margin-top: 10px; align-items: center">
                <el-icon :color="'#ecb666'">
                  <QuestionFilled/>
                </el-icon>
                <span
                    style="color: #ecb666;font-size: 16px; font-weight: bolder; font-style: italic;">遇到的问题与解决办法</span>
              </el-row>
            </template>
            <el-input
                v-model="form_report.solution"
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
  </div>
</template>

<script setup lang="ts">
import TrainingReportTimeLineItem from "@/views/personnel/components/TrainingReportTimeLineItem.vue";
import {onMounted, reactive, ref} from "vue";
import {Medal, QuestionFilled} from "@element-plus/icons-vue";
import {
  changeTrainReport,
  listMemberTrainReport,
  listTrainReport,
  replaceTrainReport,
  saveTrainReport
} from "@/api/TrainApi";
import {useRouter,useRoute} from "vue-router";
import {ElMessage} from "element-plus";

const $router = useRouter();
const $route = useRoute();

const trainId = ref<string>($router.currentRoute.value.params.trainingId as string);

const data = ref<any[]>([])

const dialogMode = ref<'report' | 'replace' | 'change' | undefined>(undefined)

const dialogVisible = ref<boolean>(false)

const form_report = reactive<{
  reportId: string | undefined,
  completion: string | undefined,
  solution: string | undefined
}>({
  reportId: '',
  completion: '',
  solution: ''
})

const getData = () => {
  listMemberTrainReport(trainId.value).then(res => {
    if (res.code === 200) {
      data.value = res.list;
    }
  })
}

const showReportDialog = (val: string) => {
  dialogMode.value = 'report'
  form_report.reportId = val
  dialogVisible.value = true;
}

const showReplaceDialog = (val: string) => {
  dialogMode.value = 'replace'
  form_report.reportId = val
  dialogVisible.value = true;
}

const childOpenChangeDialog = () => {
  dialogMode.value = 'change'
  form_report.reportId = data.value[0].reportId
  dialogVisible.value = true;
}

const closeDialog = () => {
  dialogMode.value = undefined
  form_report.reportId = undefined
  dialogVisible.value = false;
}

const submit = () => {
  if (form_report.reportId) {
    if (dialogMode.value === 'report') {
      saveTrainReport(form_report).then(res => {
        if (res.code === 200) {
          dialogVisible.value = false
          getData()
        }
      })

      console.log(form_report)
    } else if (dialogMode.value === 'replace') {
      replaceTrainReport(form_report).then(res => {
        if (res.code === 200) {
          dialogVisible.value = false
          getData()
        }
      })
    } else if (dialogMode.value === 'change') {
      changeTrainReport(form_report).then(res => {
        if (res.code === 200) {
          dialogVisible.value = false
          getData()
          ElMessage.success("修改成功")
        }
      })
    }
  }
}

// 为了先getData获取trbId去使用showReportDialog方法
const syncGetData = () => {
  return listMemberTrainReport(trainId.value).then(res => {
    if (res.code === 200) {
      data.value = res.list;
      return res.list;
    } else {
      throw new Error('获取数据失败: ' + res.message || '未知错误');
    }
  });
};

async function fetchDataAndLog() {
  try {
    const result: any = await syncGetData(); // 等待 getData 完成
    console.log(result[0].reportId); // 打印 reportId

    if (result[0].status === 1001) {
      showReportDialog(result[0].reportId)
    }
  } catch (error) {
    console.error('发生错误:', error);
  }
}

onMounted(() => {
  getData()
  if ($route.query.fromJump) {
    fetchDataAndLog();
  }
})
</script>

<style scoped lang="scss">

</style>