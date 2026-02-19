<template>
  <div ref="container" style="width: 100%; height: 100%; display: flex; flex-direction: column;">
    <el-table :data="pageInfo.list" highlight-current-row v-loading="loading"
              table-layout="fixed"
              fit
              :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '14px', fontWeight: 'bolder'}"
              :scrollbar-always-on="true" :border="true" :cell-border="true" element-loading-text="拼命加载中"
              style="width: 100%"
    >
      <el-table-column align="center" label="打卡用户" min-width="180">
        <template v-slot:default="scope">
          <span>{{ scope.row.user.realName }}</span> <!-- 显示 username -->
          <span> ({{ scope.row.user.username }})</span> <!-- 显示 realName -->
        </template>
      </el-table-column>
      <el-table-column align="center" label="投入项目总数" min-width="100">
        <template #default="scope">
          {{ scope.row.projects.length }}
        </template>
      </el-table-column>
      <el-table-column sortable align="center" label="打卡时间" min-width="180">
        <template v-slot:default="scope">
          <div style="display: flex; flex-direction: row; justify-content: start; align-items: center;">
              <span style="margin-left: 10%">{{
                  `${scope.row.date} ${scope.row.time}`
                }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column align="center" label="业务线" min-width="160" v-if="showLobColumn">
        <template #default="scope">
          <div v-for="project in scope.row.projects" :key="project.divisionId">
            {{ project.lobName }}
          </div>

          <!-- 2. 显示 absence.projectDivisionName（如果存在） -->
          <div v-if="scope.row.absence && scope.row.absence.lobName" class="absence-container">
            <!--            <span class="absence-label">请假：</span>-->
            <span class="absence-name">{{ scope.row.absence.lobName }}</span>
          </div>

        </template>
      </el-table-column>
      <el-table-column align="center" label="项目" min-width="330">
        <template #default="scope">
          <div v-if="scope.row.projects.length" v-for="project in scope.row.projects" :key="project.divisionId">
            <span>
              {{ project.projectDivisionName }}
            </span>

          </div>

          <!-- 2. 显示 absence.projectDivisionName（如果存在） -->
          <div v-if="scope.row.absence && scope.row.absence.projectDivisionName" class="absence-container">
            <span class="absence-name">{{ scope.row.absence.projectDivisionName }}</span>
          </div>

          <!--          <div v-if="shouldShowAbsence(scope)">-->
          <!--            <el-tooltip-->
          <!--                content="请假"-->
          <!--                placement="right"-->
          <!--                effect="light"-->
          <!--                popper-class="absence-tooltip"-->
          <!--            >-->
          <!--              <span class="absence-hint">{{ scope.row.absence.projectDivisionName }}</span>-->
          <!--            </el-tooltip>-->
          <!--          </div>-->

          <!-- 3. 如果两者都不存在，显示空状态 -->
          <span
              v-if="(!scope.row.projects || !scope.row.projects.length) && (!scope.row.absence || !scope.row.absence.projectDivisionName)">
      -
    </span>


        </template>
      </el-table-column>
      <el-table-column align="center" label="投入(人天)" min-width="120">
        <template #default="scope"  >
            <!-- 情况1：有请假数据 -->
            <div v-if="scope.row.absence?.absenceInvest">
              <el-tag size="small" type="warning">
                {{ scope.row.absence.absenceInvest }} 人天（请假）
              </el-tag>
            </div>
          <!-- 情况2：普通总页项目数组 -->
          <div v-else-if="scope.row.projects?.length">
            <div v-for="project in scope.row.projects" :key="project.divisionId || project.id">
        <span v-if="project.divisionStatus != 10">
          {{ project.invest || 0 }} 人天
        </span>
              <el-tag v-else type="success" style="margin-left:8px">
                {{ project.invest || 0 }} 人天（借调）
              </el-tag>
            </div>
          </div>
            <span v-if="(!scope.row.projects || !scope.row.projects.length) && (!scope.row.absence || !scope.row.absence.absenceInvest)">0 人天</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="相关模块" min-width="200">
        <template #default="scope">
          <el-tag v-for="module in ([...new Set(scope.row.modules?.flat())])" style="margin-right: 10px">
            {{ module }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column align="center" label="补卡" min-width="100">
        <template #default="scope">
          <el-row style="justify-content: center">
        <span
            :class="['no-card-status', getNoCardTagType(scope.row) === 'warning' ? 'is-reissue' : '']"
            style="text-align: center; min-width: 45px"
        >        {{ formatNoCardStatus(scope.row) }}
        </span>
          </el-row>

        </template>
      </el-table-column>
      <el-table-column label="详情" align="center" fixed="right" min-width="160">
        <template v-slot:default="scope">
          <el-button type="primary" @click="toDetail(scope.row.attendanceId)">
            详情
          </el-button>
        </template>

      </el-table-column>
    </el-table>

    <el-row>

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
  </div>
</template>

<script setup lang="ts">
import CommonUtil from "@/utils/CommonUtil";
import {computed, onMounted, ref, watch} from "vue";
import {ArrowRight} from "@element-plus/icons-vue";
import {nextTick} from "vue";

const isShow = ref(false)

const props = defineProps<{
  form: {
    page: number,
    limit: number,
    extra: any[]
  },
  pageInfo: {
    totalCount: number,
    pageSize: number,
    totalPage: number,
    currPage: number,
    list: any[],
  },
  loading: boolean;
  showReplace: boolean;
  showTransfer: boolean
}>();

const emit = defineEmits(['getData', 'toDetail'])

const pageSizes = ref([
  10, 20, 30, 40, 50
])

const container = ref<HTMLDivElement | null>(null)

const height = ref<number>(800)

const showLobColumn = computed(() => {
  return props.pageInfo.list.some(row => {
    const hasProjectLob = row.projects?.some(p => p.lobName)
    const hasAbsenceLob = row.absence?.lobName
    return hasProjectLob || hasAbsenceLob
  })
})

function handleCurrentChange(val: number) {
  props.form.page = val
  getData()
}

function handleSizeChange(val: number) {
  props.form.limit = val
  getData()
}

const toDetail = (attendanceId: string) => {
  emit('toDetail', attendanceId)
}

function getData() {
  emit('getData')
}

const formatReissueStatus = (status: boolean | undefined) => {
  if (status === undefined) return '';
  return status ? '已补卡' : '未补卡';
};

// 格式化不卡状态
const formatNoCardStatus = (row: any) => {
  if (row.absence) {
    return '';
  }
  const attendanceTime = `${row.date}`;
  const createdTime = row.createdTime?.split('T')[0];
  if (!attendanceTime || !createdTime) return '';
  if (!attendanceTime || !createdTime) return '';
  return attendanceTime === createdTime ? '' : '补';
}

const getNoCardTagType = (row: any) => {
  // 如果请假栏不显示N/A（即有请假信息）
  if (row.absence) {
    return 'info';
  }

  // 原有的类型判断逻辑
  const attendanceTime = `${row.date}`;
  const createdTime = row.createdTime?.split('T')[0];

  if (!attendanceTime || !createdTime) return 'info';
  return attendanceTime === createdTime ? 'info' : 'warning';
};

// 筛选方法
const filterNoCard = (value: string, row: any) => {
  // 如果有请假信息，视为正常
  if (row.absence) {
    return value === 'normal';
  }

  const attendanceTime = `${row.date}`;
  const createdTime = row.createdTime?.split('T')[0];
  const isReissue = attendanceTime !== createdTime;

  if (value === 'reissue') {
    return isReissue;
  } else if (value === 'normal') {
    return !isReissue;
  }
  return true;
};
// const tableHeight = ref('400')
// const calculateTableHeight = () => {
//   nextTick(() => {
//     const windowHeight = window.innerHeight;
//     tableHeight.value = windowHeight - 426;
//   });
// };
onMounted(() => {
  if (container.value) {
    height.value = container.value.offsetHeight - 64
  }


})
</script>

<style scoped lang="scss">
.el-table {
  flex: 1;
  margin-top: 10px;
}

/* 调整 "请假：" 的间距 */
.absence-container {
  margin-left: 0px; /* 往左移动 8px（可根据需求调整） */
}

/* 红色“请假：”标签 */
.absence-label {
  color: #f86c6c; /* Element Plus 红色 */
  font-weight: bold;
  margin-right: 5px;
}

.el-row {
  width: 100%;
  padding-left: 20px;
  padding-right: 20px;
  justify-content: end;

  .el-pagination {
    margin-top: 12px
  }
}

.no-card-status {
  font-size: 14px;
  color: #606266;

  &.is-reissue {
    color: #f56c6c;
  }
}

:deep(.el-row) {
  display: flex;
  align-items: center;
  margin: 0;
}

.pagination-container {
  margin-top: 15px;
  display: flex;
  justify-content: flex-end;
}
</style>