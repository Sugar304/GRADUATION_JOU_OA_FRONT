<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/personnel/training' }">
          <div style="font-weight: bolder; color: #41b883">人员培训</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content-training">
      <div>
        <el-card>
          <el-row>
            <el-col :span="6" align="middle">
              <el-statistic title="总参与人数" :value="memberCount"/>
            </el-col>
            <el-col :span="6" align="middle">
              <el-statistic :value="trbCount">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    总培训课程
                  </div>
                </template>
              </el-statistic>
            </el-col>
            <el-col :span="6" align="middle">
              <el-statistic title="我负责的课程" :value="trains_mentor.length"/>
            </el-col>
            <el-col :span="6" align="middle">
              <el-statistic title="我学习的课程" :value="trains_member.length">
              </el-statistic>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <div v-if="pageInfo.list != null">
        <CustomTitle title="培训课程" color=""></CustomTitle>
        <div>
          <el-card>
            <el-row style="width: 100%; justify-content: space-between">
              <el-input
                  v-model="form_search.subject"
                  placeholder="请输入培训主题进行搜索"
                  clearable
                  style="width: 270px; margin-right: 10px; max-width: 20%"
                  @keyup.enter="getData()"
              >
                <template #prepend>
                  <img src="@/assets/img/ic_train_subject.svg" style="height: 24px"/>
                </template>
              </el-input>
              <el-tooltip content="创建新的课程" placement="top-start">
                <el-button type="primary" style="align-items: center" @click="visible = true">
                  <img src="@/assets/img/ic_train_create.svg" style="width: 24px"></img>
                  创建
                </el-button>
              </el-tooltip>
            </el-row>
            <el-table :data="pageInfo.list" style="height: 320px; margin-top: 20px">
              <el-table-column label="培训主题" prop="trainName">
                <template v-slot:default="scope">
                  {{ `${scope.row.trainName}(${scope.row.branchName})` }}
                </template>
              </el-table-column>
              <el-table-column label="负责人" prop="manager.realName"></el-table-column>
              <el-table-column label="开始日期" prop="startDate"></el-table-column>
              <el-table-column label="结束日期" prop="endDate"></el-table-column>
              <el-table-column label="导师数量" prop="mentors"></el-table-column>
              <el-table-column label="学员数量" prop="members"></el-table-column>
              <el-table-column label="当前阶段" prop="cyclicalName"></el-table-column>
              <el-table-column label="状态" prop="status">
                <template v-slot="scope">
                  {{ formatTrainStatus(scope.row.status) }}
                </template>
              </el-table-column>
              <el-table-column label="操作">
                <template v-slot="scope">
                  <el-button size="small" type="primary" @click="toDetail(scope.row.trbId)">详情</el-button>
                </template>
              </el-table-column>
              <template #empty>
                <el-empty></el-empty>
              </template>
            </el-table>
            <el-row style="width: 100%; display: flex; justify-content: end">
              <el-row class="pagination-container">
                <el-pagination
                    :current-page="form.page"
                    :page-size="form.limit"
                    :page-sizes="pageSizes"
                    :total="pageInfo.totalCount"
                    size="small"
                    layout="total, sizes, prev, pager, next, jumper"
                    @current-change="handleCurrentChange"
                    @size-change="handleSizeChange"
                />
              </el-row>
            </el-row>
          </el-card>
        </div>
      </div>

      <div v-if="trains_member.length" style="display: flex; flex-direction: column; width: 100%">
        <!--        <el-row class="custom-title">-->
        <!--          <el-divider class="divider-vertical" direction="vertical" :style="{ borderColor: color }"></el-divider>-->
        <!--          <h4 class="title">我的课程</h4>-->
        <!--          <el-divider class="divider-horizontal" border-style="dashed"></el-divider>-->
        <!--        </el-row>-->
        <CustomTitle title="我学习的" :image="ic_train_as_member" image-size="48px"
                     :fontStyle="{fontSize: '18px', fontColor: 'rgba(14,60,116,0.63)'}"
                     style="margin-top: 20px"></CustomTitle>
        <el-row :gutter="20" class="train-container">
          <el-col
              v-for="item in trains_member"
              :span="6"
              style="height: 180px"
          >
            <el-badge :hidden="!item.able" is-dot :offset="[-6, 6]" :badge-style="{width: '12px', height: '12px'}"
                      style="width: 100%; height: 100%">
              <!--            <template #content>-->
              <!--              <img src="@/assets/img/ic_train_report_evaluting.svg" style="width: 12px; height: 12px;" />-->
              <!--            </template>-->
              <el-card shadow="hover" style="width: 100%; height: 100%">
                <div class="train-item-content">
                <span style="font-size: 18px; font-weight: bolder;"
                      :style="{color: getTrainColor(item.status)}">{{ item.trainName }}</span>
                  <el-row style="width: 100%; justify-content: space-between">
                  <span style="font-size: 15px; font-weight: bolder; color: #767676">{{
                      `第${item.branchIndex}期`
                    }}</span>
                  </el-row>
                  <el-tag v-if="item.status === 1001" type="primary"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程进行中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1000" type="success"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程筹备中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1002" type="success"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程筹备中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1003" type="warning"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程已完成
                  </el-tag>
                  <el-tag v-else-if="item.status === 1004" type="info"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程暂停中... >>>
                  </el-tag>
                  <el-row style="width: 100%; justify-content: center">
                    <el-button
                        class="train-button"
                        @click="toMemberDetail(item.trbId)"
                    >
                      开始学习
                    </el-button>
                  </el-row>
                </div>
              </el-card>

            </el-badge>
          </el-col>
        </el-row>
      </div>
      <div v-if="trains_mentor.length" style="display: flex; flex-direction: column; width: 100%">
        <CustomTitle title="我参与的" :image="ic_train_as_mentor" image-size="48px" image-padding="10px"
                     :fontStyle="{fontSize: '18px', fontColor: '#2ba395'}" style="margin-top: 20px"></CustomTitle>
        <el-row :gutter="20" class="train-container">
          <el-col
              v-for="item in trains_mentor"
              :span="6"
              style="height: 180px"
          >
            <el-badge :hidden="!item.able" is-dot :offset="[-6, 6]" :badge-style="{width: '12px', height: '12px'}"
                      style="width: 100%; height: 100%">
              <!--            <template #content>-->
              <!--              <img src="@/assets/img/ic_train_report_evaluting.svg" style="width: 12px; height: 12px;" />-->
              <!--            </template>-->
              <el-card shadow="hover" style="width: 100%; height: 100%">
                <div class="train-item-content">
                <span style="font-size: 18px; font-weight: bolder;"
                      :style="{color: getTrainColor(item.status)}">{{ item.trainName }}</span>
                  <el-row style="width: 100%; justify-content: space-between">
                  <span style="font-size: 15px; font-weight: bolder; color: #767676">{{
                      `第${item.branchIndex}期`
                    }}</span>
                  </el-row>
                  <el-tag v-if="item.status === 1001" type="primary"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程进行中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1000" type="success"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程筹备中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1002" type="success"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程筹备中... >>>
                  </el-tag>
                  <el-tag v-else-if="item.status === 1003" type="warning"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程已完成
                  </el-tag>
                  <el-tag v-else-if="item.status === 1004" type="info"
                          style="width: 100%; margin-top: 8px; display: flex; flex-direction: row; justify-content: start">
                    课程暂停中... >>>
                  </el-tag>
                  <el-row style="width: 100%; justify-content: center">
                    <el-button
                        class="train-button"
                        @click="toMentorDetail(item.trbId)"
                    >
                      进入培训
                    </el-button>
                  </el-row>
                </div>
              </el-card>
            </el-badge>
          </el-col>
        </el-row>
      </div>
    </div>
    <el-dialog v-model="visible" center title="创建培训项目" :show-close="false" :close-on-click-modal="false"
               :close-on-press-escape="false" style="max-height: 78%; overflow-y: scroll">
      <el-col>
        <el-form ref="formAddRef" :model="form_add" :rules="rules_add" require-asterisk-position="right"
                 label-position="left"
                 label-width="120">
          <el-form-item label="培训主题" prop="trainId">
            <el-select v-model="form_add.trainId" style="width: 320px">
              <el-option
                  v-for="item in trainSubjectOptions"
                  :key="item.trainId"
                  :label="`${item.trainName}`"
                  :value="item.trainId"
              >
              </el-option>
              <template #footer>
                <el-button v-if="!isAdding" text bg size="small" @click="isAdding = true">
                  自定义新的主题
                </el-button>
                <template v-else>
                  <el-input
                      v-model="subject"
                      class="option-input"
                      placeholder="请输入主题"
                      size="small"
                      style="width: 100%; margin-bottom: 8px"
                  />
                  <el-button type="primary" size="small" @click="confirm">
                    确定
                  </el-button>
                  <el-button size="small" @click="clear">取消</el-button>
                </template>
              </template>
            </el-select>
          </el-form-item>
          <el-form-item label="培训负责人" prop="manager">
            <el-select v-model="form_add.manager" filterable style="width: 320px">
              <el-option
                  v-for="item in userOptions"
                  :key="item.userId"
                  :label="`${item.realName}(${item.username})`"
                  :value="item.userId"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="培训阶段周期" prop="auto">
            <el-select v-model="form_add.auto" style="width: 320px">
              <el-option
                  v-for="item in trainCyClicalRangeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="form_add.auto === 1000" prop="time">
            <el-input-number v-model="form_add.time" placeholder="请输入自定义周期(天)"
                             style="width: 320px"></el-input-number>
          </el-form-item>
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker
                v-model="form_add.startDate"
                type="date"
                placeholder="请选择开始日期"
                :disabled-date="disabledStartDate"
            />
          </el-form-item>
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker
                v-model="form_add.endDate"
                type="date"
                placeholder="请选择结束日期"
                :disabled-date="disabledEndDate"
            />
          </el-form-item>
          <el-form-item label="课程学员" label-position="top" prop="members">
            <el-table :data="form_add.members" border stripe>
              <el-table-column label="学员" prop="memberId" fit align="center">
                <template v-slot:default="scope">
                  <el-select v-model="scope.row.memberId" filterable>
                    <el-option
                        v-for="item in userOptions"
                        :key="item.userId"
                        :label="`${item.realName}(${item.username})`"
                        :value="item.userId"
                        :disabled="disabled_member('member', item.userId)"
                    >
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="导师" prop="mentorId" fit align="center">
                <template v-slot:default="scope">
                  <el-select v-model="scope.row.mentorId" filterable>
                    <el-option
                        v-for="item in userOptions"
                        :key="item.userId"
                        :label="`${item.realName}(${item.username})`"
                        :value="item.userId"
                        :disabled="disabled_member('mentor', item.userId)"
                    >
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" fit align="center">
                <template #header>
                  <el-button size="small" type="success" @click="addRow">+</el-button>
                </template>
                <template v-slot:default="scope">
                  <el-button size="small" type="danger" @click="delRow(scope.$index)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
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
import {ArrowRight, ChatLineRound} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {useRouter} from "vue-router";
import {
  getCourseNum,
  getTrainOptions,
  launchTrain,
  listMyTrain,
  listTrain,
  saveTrainSubject, statisticTrain
} from "@/api/TrainApi";
import {onMounted, reactive, ref} from "vue";
import {getSampleUser} from "@/api/UserApi";
import ic_train_as_member from '@/assets/img/ic_train_as_member.svg';
import ic_train_as_mentor from '@/assets/img/ic_train_as_mentor.svg';
import {time} from "echarts";
import {ElMessage, ElMessageBox, type FormRules} from "element-plus";

const $router = useRouter()

const trbCount = ref(0);
const memberCount = ref(0);
const courseNum = ref(0);


const trains = ref<any[]>([])

let trains_mentor = ref<any[]>([])
let trains_member = ref<any[]>([])

const pageSizes = ref([10, 20, 30, 40, 50]);

const pageInfo = reactive<{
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

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const form_search = reactive({
  subject: ''
})

const formAddRef = ref()

const form_add = reactive<{
  trainId: string | undefined,
  branchName: string,
  cyclicalName: string,
  manager: string | undefined,
  auto: number | undefined,
  time: number | undefined,
  startDate: Date | undefined,
  endDate: Date | undefined,
  members: any[]
}>({
  trainId: undefined,
  branchName: '',
  cyclicalName: '',
  manager: undefined,
  auto: undefined,
  time: undefined,
  startDate: undefined,
  endDate: undefined,
  members: []
})

const rules_add = ref<FormRules<string>>({
  'trainId': [{required: true, message: "请选择培训主题", trigger: "change"}],
  'manager': [{required: true, message: "请选择培训负责人", trigger: "blur"}],
  'auto': [{required: true, message: "请输入培训周期", trigger: "blur"}],
  'time': [{required: true, message: "请输入自定义周期", trigger: "blur"}],
  'startDate': [{required: true, message: "请选择培训开始时间", trigger: "blur"}],
  'members': [{required: true, message: "请选择培训参加人员", trigger: "blur"}],
});

const isAdding = ref<boolean>(false)

const trainStatusOptions: any[] = [{
  label: '待开始',
  value: 1000,
  color: '#67c23a'
},
  {
    label: '进行',
    value: 1001,
    color: '#4095ea'
  },
  {
    label: '完成',
    value: 1002,
    color: '#606060'
  },
  {
    label: '暂停',
    value: 1003,
    color: '#efde58'
  }]
const trainCyClicalRangeOptions: any[] = [{
  label: '每天',
  value: 1001
},
  {
    label: '每周',
    value: 1002
  },
  {
    label: '每月',
    value: 1003
  },
  {
    label: '每年',
    value: 1004
  },
  {
    label: '自定义',
    value: 1000
  }]

const trainSubjectOptions = ref<
    {
      trainId: string;
      trainName: string;
    }[]
>([]);

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const visible = ref(false)
const subject = ref('')


function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

const confirm = () => {
  saveTrainSubject({
    trainName: subject.value
  }).then(res => {
    if (res.code === 200) {
      form_add.trainId = res.train
      getTrainSubjectOptions()
      isAdding.value = false
    }
  })
}

const clear = () => {
  subject.value = ''
  isAdding.value = false
}

const formatTrainStatus = (val: number) => {
  return trainStatusOptions.find(item => item.value == val)?.label
}

const addRow = () => {
  form_add.members.push({
    memberId: null,
    mentorId: null
  })
}

const delRow = (index: number) => {
  form_add.members.splice(index, 1)
}

const disabled_member = (type: 'member' | 'mentor', userId: string) => {
  if (type === 'member') {
    return form_add.members.some((val: any) => (val.memberId === userId) || (val.mentorId === userId))
  }
  if (type === 'mentor') {
    return form_add.members.some((val: any) => (val.memberId === userId))
  }
}

const disabledStartDate = (time: Date) => {
  return time.getTime() < Date.now()
}

const disabledEndDate = (time: Date) => {
  return time.getTime() < Date.now()
}

const closeDialog = () => {
  ElMessageBox.confirm(`取消将丢失已有数据`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    visible.value = false
    formAddRef.value?.resetFields()
  });

}

const getTrainColor = (status: number) => {
  const temp = trainStatusOptions.find(val => val.value === status)
  if (temp) {
    return temp.color;
  }
}

const submit = () => {
  formAddRef.value.validate((valid: boolean) => {
    if (valid) {
      if (form_add.members[0].memberId == null) {
        ElMessage.warning("学员未选择")
        return
      } else if (form_add.members[0].mentorId == null) {
        ElMessage.warning("导师未选择")
        return
      } else {
        launchTrain(form_add).then(res => {
          if (res.code === 200) {
            visible.value = false
            getData()
            ElMessage.success("创建成功")
            formAddRef.value?.resetFields()
          }
        })
      }
    }
  })
}

const getTrainSubjectOptions = () => {
  getTrainOptions().then(res => {
    if (res.code === 200) {
      trainSubjectOptions.value = res.list
    }
  })
}

function getData() {
  form.extra = []
  if (form_search.subject && form_search.subject.length) {
    form.extra.push({
      type: 'like',
      field: 'trainName',
      value: form_search.subject
    })
  }
  listTrain(form).then(res => {
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list;
    }
  })
  listMyTrain('MENTOR', {}).then(res => {
    if (res.code === 200) {
      trains_mentor.value = res.list
    }
  })

  listMyTrain('MEMBER', {}).then(res => {
    if (res.code === 200) {
      trains_member.value = res.list
    }
  })
  getTrainSubjectOptions()
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

// 获取课程和用户数量的函数
const getCourseNumAndUserNum = () => {
  statisticTrain().then((res: any) => {
    trbCount.value = res.statistic.trbCount;
    memberCount.value = res.statistic.memberCount;
    // console.log(res)
    // console.log(trbCount.value)
  })

};

onMounted(() => {
  getData()
  getCourseNumAndUserNum()
})

function toMentorDetail(val: string) {
  $router.push(`/home/personnel/training/mentor/detail/${val}`)
}

function toMemberDetail(val: string) {
  $router.push(`/home/personnel/training/member/detail/${val}`)
}

function toDetail(val: string) {
  $router.push(`/home/personnel/training/detail/${val}`)
}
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
    padding-bottom: 20px;
    display: flex;
    flex-direction: column;
    overflow-y: scroll;

    .pagination-container {
      width: 50%;
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      display: flex;
      flex-direction: row;
      justify-content: end;
    }

    .train-container {
      width: 100%;
      //flex: 1;
      //overflow-y: scroll;
      display: flex;
      flex-wrap: wrap;
      margin-left: 0 !important;
      margin-right: 0 !important;
      margin-top: 12px;
    }


    :deep(.el-card__body) {
      width: 100%;
      //height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .train-item-content {
      display: flex;
      flex-direction: column;
      align-items: start;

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

      .train-button {
        font-size: 14px;
        padding: 5px 20px;
        align-self: flex-start;
        margin-top: 12px;
      }
    }
  }
}
</style>