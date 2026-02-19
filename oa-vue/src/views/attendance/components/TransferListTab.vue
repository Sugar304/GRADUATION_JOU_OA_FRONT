<template>
  <div class="container">
    <div class="section">
      <div class="header-with-switch">
        <div>
          <h1 class="page-title">借调信息</h1>
          <p class="page-subtitle">管理借调项目与借调人员</p>
        </div>
        <div class="view-switch">
          <el-button
              class="view-button"
              :type="activeTab === 'transferProjects' ? 'primary' : ''"
              @click="activeTab = 'transferProjects'"
          >
            <el-icon><Folder /></el-icon>
            借调项目
          </el-button>
          <el-button
              class="view-button"
              :type="activeTab === 'transferMembers' ? 'primary' : ''"
              @click="activeTab = 'transferMembers'"
          >
            <el-icon><User /></el-icon>
            借调人员
          </el-button>
        </div>
      </div>
    </div>
<!--    <div class="stats-grid">-->
<!--      <div class="stat-card">-->
<!--        <div class="stat-content">-->
<!--          <div>-->
<!--            <p class="stat-subtitle">借调项目数</p>-->
<!--            <p class="stat-value">{{ stats.projectTotal }}</p>-->
<!--          </div>-->
<!--&lt;!&ndash;          <el-icon size="40"><Folder /></el-icon>&ndash;&gt;-->
<!--        </div>-->
<!--      </div>-->

<!--      <div class="stat-card">-->
<!--        <div class="stat-content">-->
<!--          <div>-->
<!--            <p class="stat-subtitle">借调中人员</p>-->
<!--            <p class="stat-value" style="color: #E6A23C;">{{ stats.transferring }}</p>-->
<!--          </div>-->
<!--&lt;!&ndash;          <el-icon size="40"><Connection  /></el-icon>&ndash;&gt;-->
<!--        </div>-->
<!--      </div>-->

<!--      <div class="stat-card">-->
<!--        <div class="stat-content">-->
<!--          <div>-->
<!--            <p class="stat-subtitle">已完成借调</p>-->
<!--            <p class="stat-value" style="color: #909399;">{{ stats.completed }}</p>-->
<!--          </div>-->
<!--&lt;!&ndash;          <el-icon size="40"><CircleCheck  /></el-icon>&ndash;&gt;-->
<!--        </div>-->
<!--      </div>-->

<!--      <div class="stat-card">-->
<!--        <div class="stat-content">-->
<!--          <div>-->
<!--            <p class="stat-subtitle">未开始借调</p>-->
<!--            <p class="stat-value" style="color: #67C23A;">{{ stats.notStart }}</p>-->
<!--          </div>-->
<!--&lt;!&ndash;          <el-icon size="40"><Clock  /></el-icon>&ndash;&gt;-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->

    <!-- 视图 -->
    <div class="stats">
      <div class="stat">
        <p class="stat-value">{{ Number(stats.projectTotal).toLocaleString() }}</p>
        <p class="stat-label">借调项目数</p>
      </div>

      <div class="stat">
        <p class="stat-value is-warning">{{ Number(stats.transferring).toLocaleString() }}</p>
        <p class="stat-label">借调中人员</p>
      </div>

      <div class="stat">
        <p class="stat-value is-info">{{ Number(stats.completed).toLocaleString() }}</p>
        <p class="stat-label">已完成借调</p>
      </div>

      <div class="stat">
        <p class="stat-value is-success">{{ Number(stats.notStart).toLocaleString() }}</p>
        <p class="stat-label">未开始借调</p>
      </div>
    </div>


    <keep-alive>
      <component
          :is="activeTab === 'transferProjects' ? TransferProjects : TransferMembers"
          :key="activeTab"
          :active="activeTab"
          @project-stats="handleProjectStats"
          @refresh-members-stats="refreshMemberStats"
      />
    </keep-alive>
  </div>


</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, watch} from "vue";
import {getTransferCount, getTransferInfoList} from "@/api/AttendanceApi";
import {reactive,ref,nextTick} from "vue";
import {
  DataAnalysis,
  Folder,
  Clock,
  Setting,
  User,
  CircleCheck ,
  Promotion,
  Position,
  Connection
} from '@element-plus/icons-vue';
import TransferMembers from "@/views/attendance/components/TransferMembers.vue";
import TransferProjects from "@/views/attendance/components/TransferProjects.vue";

const activeTab = ref('transferProjects')
const stats = ref({
  projectTotal: 0,
  transferring: 0,
  completed: 0,
  notStart: 0
});

const handleProjectStats = (data: any) => {
  stats.value.projectTotal = data.totalCount;
};
const refreshMemberStats = () => {
  getTransferCount().then(res => {
    stats.value.transferring = res.counts[1];
    stats.value.completed = res.counts[0];
    stats.value.notStart = res.counts[2];
  });
};

onMounted(()=>{
  refreshMemberStats()
})
</script>

<style scoped lang="scss">

.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.content-fixed {
  background: white;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  height: auto;
  flex-shrink: 0;
}

.content {
  width: 100%;
  //height: calc(100% - 50px);
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}
.contentForm {
  flex-shrink: 0; /* 防止搜索栏被压缩 */
  margin-bottom: 12px; /* 添加底部间距 */
}

.form-search {
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}


@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
//第一个
//.stats-grid {
//  display: grid;
//  grid-template-columns: repeat(4, 1fr);
//  gap: 1.5rem;
//  margin-bottom: 0.5rem;
//}
//
//.stat-card {
//  display: flex;
//  flex-direction: column;
//  padding: 1rem;
//  border-radius: 0.5rem;
//  background: #ffffff;
//  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
//}
//.stat-card:hover{
//  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.30);
//}
//.stat-content {
//  display: flex;
//  justify-content: space-between;
//  align-items: center;
//
//  .stat-subtitle {
//    font-size: 16px;
//    font-weight: 700;
//    margin-bottom: 0.25rem;
//  }
//
//  .stat-value {
//    font-size: 15px;
//    font-weight: 700;
//  }
//
//
//}


.page-title {
  font-size: 1.5rem;
  font-weight: 600;
}

.page-subtitle {
  color: #606266;
  font-size: 0.875rem;
}

.section {
  margin-bottom: 0.5rem;
}

.view-switch {
  background: #ffffff;
  border-radius: 0.25rem;
  padding: 0.25rem;
  display: inline-flex;
  gap: 8px; /* 按钮间距 */
  margin-top: 8px; /* 与标题对齐 */
}

.view-button {
  display: flex;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.view-button.active {
  background: #409EFF;
  color: white;
}
.header-with-switch {
  display: flex;
  justify-content: space-between; /* 左右分布 */
  align-items: flex-start; /* 顶部对齐 */
  width: 100%;
}


//第二个方案
/* 样式 */
.stats{
  display:grid;
  grid-template-columns:repeat(4, minmax(0,1fr));
  background:#fff;
  border:1px solid var(--el-border-color-light, #ebeef5);
  border-radius:12px;
  overflow:hidden;
}
.stat{
  position:relative;
  padding:18px 8px;
  text-align:center;
}
.stat:not(:last-child)::after{
  content:"";
  position:absolute;
  top:12px; bottom:12px; right:0;
  width:1px;
  background:linear-gradient(180deg,transparent,#e5e7eb 20%,#e5e7eb 80%,transparent);
  opacity:.9;
}
.stat-value{
  font-weight:700;
  font-size:26px;
  line-height:1;
  letter-spacing:.2px;
  color:#303133;
}
.stat-label{
  margin-top:6px;
  font-size:16px;
  color:#909399;
  white-space:nowrap;
  font-weight:600;
}

/* 与 Element Plus 主题一致的色值 */
.stat-value.is-success{ color:#67C23A; }
.stat-value.is-warning{ color:#E6A23C; }
.stat-value.is-info   { color:#909399; }

/* 响应式：窄屏改两列 */
@media (max-width: 768px){
  .stats{ grid-template-columns:repeat(2, minmax(0,1fr)); }
}

</style>