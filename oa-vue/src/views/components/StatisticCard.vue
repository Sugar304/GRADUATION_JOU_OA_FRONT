<template>
  <el-col :span="8">
    <div class="statistic-card">
      <el-statistic :value="98500">
        <template #title>
          <div style="display: inline-flex; align-items: center">
            {{ title }}
            <el-tooltip
                effect="dark"
                :content=tooltip
                placement="top"
            >
              <el-icon style="margin-left: 4px" :size="12">
                <Warning />
              </el-icon>
            </el-tooltip>
          </div>
        </template>
      </el-statistic>
      <div class="statistic-footer">
        <div class="footer-item">
          <span>相较前天</span>
          <span class="green">
              24%
              <el-icon>
                <CaretTop />
              </el-icon>
            </span>
        </div>
      </div>
    </div>
  </el-col>
</template>

<script setup lang="ts">
import {CaretTop, Warning} from "@element-plus/icons-vue";
import Echarts from '@/components/ReEcharts/index.vue';


const props = defineProps<{
  title: string;
  tooltip: string;
}>()
</script>

<style scoped lang="scss">
.el-statistic {
  --el-statistic-content-font-size: 28px;
}

.statistic-card {
  height: 100%;
  padding: 20px;
  border-radius: 4px;
  background-color: var(--el-bg-color-overlay);
}

.statistic-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--el-text-color-regular);
  margin-top: 16px;

  .footer-item {
    display: flex;
    justify-content: space-between;
    align-items: center;

    span:last-child {
      display: inline-flex;
      align-items: center;
      margin-left: 4px;
    }
    .green {
      color: var(--el-color-success);
    }

    .red {
      color: var(--el-color-error);
    }
  }
}


</style>