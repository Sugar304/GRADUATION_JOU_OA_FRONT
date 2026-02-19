<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/attendance' }">
          <div style="font-weight: bolder; color: #41b883">日报管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="tabs-container">
      <el-tabs
          v-model="activeTab"
          class="custom-tabs"
          tab-position="top"
      >
        <el-tab-pane name="attendanceListTab">
          <template #label>
            <div class="tab-label">
              <el-icon><DataAnalysis /></el-icon>
              <span>  考勤管理</span>
            </div>

          </template>
          <AttendanceListTab :active="activeTab"></AttendanceListTab>
        </el-tab-pane>

        <el-tab-pane name="transferListTab">
          <template #label>
            <div class="tab-label">
              <el-icon><Folder /></el-icon>
              <span>  借调信息</span>
            </div>
          </template>
          <TransferListTab :active="activeTab"></TransferListTab>
        </el-tab-pane>
      </el-tabs>
    </div>


  </div>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, nextTick,onActivated,watch} from "vue";
import {ArrowRight} from "@element-plus/icons-vue";
import AttendanceListTab from "@/views/attendance/components/AttendanceListTab.vue";
import TransferListTab from "@/views/attendance/components/TransferListTab.vue";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
const activeTab = ref<'attendanceListTab' | 'transferListTab'>('attendanceListTab')

onMounted(() => {
  const v = Storage.get(Constants.STORAGE_ATTENDANCE_REMINDER_TAB)
  if (v === 'attendanceListTab' || v === 'transferListTab') activeTab.value = v
})

// 切换时记忆（不需要读完就清空）
watch(activeTab, v => {
  Storage.set(Constants.STORAGE_ATTENDANCE_REMINDER_TAB, v)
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

  .form-search {
    .el-form-item {
      margin-bottom: 0;
    }
  }


}
//.custom-tabs {
//  overflow: hidden;
//  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
//  transition: all 0.3s ease;
//}
//
//
//
//.custom-tabs :deep(.el-tabs__header) {
//  background: linear-gradient(90deg, #f8fafc, #f1f5f9);
//  margin: 0;
//  border-bottom: 1px solid #e2e8f0;
//  padding: 0 16px;
//}
//
//
//
//.custom-tabs :deep(.el-tabs__item) {
//  height: 52px;
//  line-height: 52px;
//  padding: 0 28px;
//  font-size: 15px;
//  font-weight: 500;
//  color: #64748b;
//  transition: all 0.3s ease;
//  position: relative;
//  z-index: 1;
//}



</style>
