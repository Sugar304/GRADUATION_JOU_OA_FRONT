<template>
  <el-col>
    <el-col>
      <el-form :model="project">
        <el-table
          :data="project.tasks"
          :border=true
          table-layout="fixed"
          style="width:100%;border: 2px black;"
        >
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            min-width="80"
          >
            <template #header>
              <el-button
                :disabled="!enable"
                type="primary"
                size="small"
                @click="addTask()"
                style="width: 48px; height: 24px; font-size: 13px"
              >新增</el-button>
            </template>
            <template v-slot:default="scope">
              <el-button
                :disabled="!enable"
                type="danger"
                @click="delTask(scope.$index)"
                style="width: 48px; height: 24px; font-size: 13px"
              >删除</el-button>
            </template>
          </el-table-column>
          <!-- 模块/领域列 -->
          <el-table-column
            prop="module"
            label="模块/领域"
            min-width="178"
          >
            <template v-slot:default="scope">
              <el-form-item
                prop="module"
                style="width: 100%;"
              >
                <el-select
                  :disabled="!enable"
                  v-model="project.tasks[scope.$index].moduleId"
                  :filterable="true"
                  placeholder="请选择模块"
                  clearable
                  style="width: 240px; font-size: 9px"
                >
                  <el-option
                    v-for="option in moduleOptions"
                    :key="option.moduleId"
                    :label="option.moduleName"
                    :value="option.moduleId"
                  />
                </el-select>
              </el-form-item>
            </template>
          </el-table-column>
          <!-- 任务描述列 -->
          <el-table-column
            prop="task"
            label="任务描述"
            min-width="178"
          >
            <template v-slot:default="scope">
              <el-form-item
                prop="task"
                style="width: 100%;"
              >
                <el-input
                  :disabled="!enable"
                  type="textarea"
                  v-model="project.tasks[scope.$index].task"
                ></el-input>
              </el-form-item>
              <!-- <span v-else>{{ scope.row.task }}</span> -->
            </template>
          </el-table-column>
          <!-- 详细进展跟踪列 -->
          <el-table-column
            prop="tracker"
            label="详细进展跟踪"
            min-width="320"
            style="height: 40px;"
          >
            <template v-slot:default="scope">
              <el-input
                :disabled="!enable"
                type="textarea"
                v-model="project.tasks[scope.$index].tracker"
              ></el-input>
              <!-- <span v-else>{{ scope.row.taskDescription }}</span> -->
            </template>
          </el-table-column>
          <!-- 任务进度百分比列 -->
          <el-table-column
            prop="progress"
            label="进度(%)"
            min-width="115"
            style="display: flex;flex-direction: row;"
          >
            <template v-slot:default="scope">
              <el-input-number
                :disabled="!enable"
                :controls="false"
                v-model="project.tasks[scope.$index].progress"
                :min="0"
                :max="100"
                @change="updateStatus(scope.row)"
                style="width: 70px;"
              >
              </el-input-number>
              <span> %</span>
            </template>
          </el-table-column>

          <!-- 任务开始时间列 -->
          <el-table-column
            prop="taskStartTime"
            label="开始时间"
            min-width="150"
          >
            <!-- 使用 el-date-picker 组件或其他日期时间选择器 -->
            <template v-slot:default="scope">
              <el-date-picker
                :disabled="!enable"
                v-model="project.tasks[scope.$index].startTime"
                :default-value="new Date()"
                :clearable="false"
                style="width: 100%;"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </template>
          </el-table-column>
          <!-- 任务计划完成时间列 -->
          <el-table-column
            prop="taskPlanTime"
            label="计划完成时间"
            min-width="150"
          >
            <template v-slot:default="scope">
              <el-date-picker
                :disabled="!enable"
                v-model="project.tasks[scope.$index].endTime"
                :default-value="new Date()"
                :clearable="false"
                style="width: 100%;"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </template>
          </el-table-column>
          <!-- 任务状态列 -->
          <el-table-column
            prop="status"
            label="状态"
            width="115"
          >
            <template v-slot:default="scope">
              <el-switch
                :disabled="!enable"
                v-model="project.tasks[scope.$index].status"
                :active-value=1
                :inactive-value=0
                @change="updateProgress(scope.row)"
              ></el-switch>
              {{ project.tasks[scope.$index].status ? '已完成' : '进行中' }}
            </template>
          </el-table-column>
          <!-- 任务风险提醒列 -->
          <el-table-column
            prop="exposures"
            label="风险提醒"
            min-width="155"
          >
            <template v-slot:default="scope">
              <el-input
                :disabled="!enable"
                type="textarea"
                v-model="project.tasks[scope.$index].exposures"
              ></el-input>
              <!-- <span v-else>{{ scope.row.riskReminder }}</span> -->
            </template>
          </el-table-column>
        </el-table>
      </el-form>
    </el-col>
    <el-divider
      class="animated-divider"
      border-style="dashed"
      content-position="center"
      style=" border-style:inset;margin-top: 20px;margin-bottom: 20px;border-width: 2px;"
    ></el-divider>
  </el-col>
</template>

<script setup lang="ts">
import type AttendanceProjectEntity from "@/model/entity/AttendanceProjectEntity";
import AttendanceTaskEntity from "@/model/entity/AttendanceTaskEntity";
import CommonUtil from "@/utils/CommonUtil";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {ref, watch} from "vue";


const props = defineProps<{
  lastTimestamp: Date;
  enable: boolean;
  index: number;
  project: AttendanceProjectEntity;
  moduleOptions: ModuleEntity[]
}>();

function addTask() {
  props.project.tasks.push(
    new AttendanceTaskEntity(
      "",
      "",
      "",
      100,
      CommonUtil.getDateStart(props.lastTimestamp),
      CommonUtil.getDateStart(props.lastTimestamp),
      1,
      "",
      ""
    )
  );
}

function delTask(index: number) {
  props.project.tasks.splice(index, 1);
}

function updateStatus(row: any) {
  if (Number(row.progress) === 100) {
    row.status = 1
  } else {
    row.status = 0
  }
}

function updateProgress(row: any) {
  if (row.status === 1) {
    row.progress = 100
  }
}

</script>

<style scoped lang="scss">
.el-table {
  margin-top: 20px;
  --el-table-header-bg-color: rgba(235, 235, 235, 0.3);
}
/* styles.css */
@keyframes gradientAnimation {
  0% {
    background: linear-gradient(90deg, #ff7e5f, #feb47b);
  }
  50% {
    background: linear-gradient(90deg, #6a11cb, #2575fc);
  }
  100% {
    background: linear-gradient(90deg, #ff7e5f, #feb47b);
  }
}

.animated-divider {
  border: none; /* 取消默认的边框 */
  height: 2px; /* 设置高度来替代 border-width */
  background: linear-gradient(90deg, #ff7e5f, #feb47b);
  background-size: 200% 100%;
  animation: gradientAnimation 3s ease infinite;
  margin-top: 20px;
  margin-bottom: 20px;
}
</style>