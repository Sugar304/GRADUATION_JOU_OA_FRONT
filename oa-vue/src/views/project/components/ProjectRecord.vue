<template>
  <el-scrollbar
      ref="scrollbarRef"
      class="history-scrollbar"
      @scroll="handleScroll"
  >
    <div class="history-container">
      <el-card
          v-for="(item, index) in recordChange"
          :key="index"
          class="history-card"
          shadow="hover"
      >
        <div class="card-header">
          <div class="time-block">
            <el-icon class="time-icon"><clock /></el-icon>
            <span class="time-text">
              {{ CommonUtil.formatUTCDateString(pageInfo.list.find((info: any) => info.recordId == item.recordId)?.createdTime) }}
            </span>
          </div>
          <el-tag type="info" effect="light" round class="user-tag">
            <el-icon><user /></el-icon>
            {{ pageInfo.list.find((info: any) => info.recordId == item.recordId)?.createdUser.realName }}
          </el-tag>
        </div>

        <div class="change-list">
          <div
              v-for="record in (item.modifiedFields || [])"
              :key="record.field"
              class="change-item"
          >
            <div class="field-row">
              <span class="field-name">{{ record.field }}</span>
              <div class="value-container">
                <span class="old-value">
                  <span class="value-badge" v-if="record.field == '项目开始时间'||record.field=='项目结束时间'">{{ CommonUtil.formatWithDate(new Date(`${record.oldValue}z`)) }}</span>
                  <span class="value-badge" v-else>{{ record.oldValue }}</span>
                  <format-value :record="record" type="old" />
                </span>
                <el-icon class="arrow-icon"><right /></el-icon>
                <span class="new-value">
                  <span class="value-badge" v-if="record.field == '项目开始时间'||record.field=='项目结束时间'">{{ CommonUtil.formatWithDate(new Date(`${record.newValue}z`)) }}</span>
                  <span class="value-badge" v-else>{{ record.newValue }}</span>
                  <format-value :record="record" type="new" />
                </span>
              </div>
            </div>
            <el-divider class="custom-divider" />
          </div>
        </div>
      </el-card>

      <div v-if="recordChange?.length === 0" class="empty-state">
        <el-icon class="empty-icon"><document-remove /></el-icon>
        <span class="empty-text">暂无变更记录</span>
      </div>

      <div v-if="isLoading" class="loading-state">
        <el-icon class="loading-icon"><loading /></el-icon>
        加载中...
      </div>
    </div>
  </el-scrollbar>
</template>

<script setup lang="ts">


import {onMounted, reactive, ref, watch} from "vue";
import {listRecord} from "@/api/Record";
import {infoProject} from "@/api/ProjectApi";
import CommonUtil from "@/utils/CommonUtil";
import {CaretRight, DArrowRight} from "@element-plus/icons-vue";


const props = defineProps<{
  divisionId: string,
  activeTab: string
}>()


const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 100,
  extra: [],
})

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

const isLoading = ref(false); // 是否正在加载数据
const hasMore = ref(true); // 是否还有更多数据
const recordChange = ref<any>();


const recordField = ['是否归档', '项目编号', '项目名称', '项目经理', '项目类型',
  '项目状态', '成本业务线', '运管项目Id', '客户Id', '销售Id', '合同状态', '合同类型',
  '项目开始时间', '项目结束时间', '芯片平台', 'OS方案', 'OH版本', '立项工作量','项目工作量',
  'nre确收进度', '回款进度', '备注', '交付主体',]

const scrollbarRef = ref<HTMLElement | null>(null); // 引用 el-scrollbar 组件

// 滚动事件处理
const handleScroll = (e: Event) => {
  const scrollWrap = scrollbarRef.value?.$el.querySelector('.el-scrollbar__wrap'); // 获取滚动容器
  if (!scrollWrap) return;

  const { scrollTop, scrollHeight, clientHeight } = scrollWrap;

  // 判断是否滚动到底部
  if (scrollHeight - (scrollTop + clientHeight) < 50 && !isLoading.value) {
    isLoading.value = true; // 设置加载状态
    getRecord(); // 滚动到底部时触发分页查询
  }
};



function compareRecords(records: any[]) {
  const changes: any[] = [];
  // 处理后续记录，避免重复
  for (let i = 0; i < records.length -1; i++) {  // 从第二条记录开始处理
    const record1 = records[i + 1];  // 前一条记录
    const record2 = records[i];  // 当前记录
    const modifiedFields: any[] = [];

    // 比较每个字段的值
    for (let index = 0; index < recordField.length; index++) {
      const field = recordField[index];
      const value1 = record1.modifyRecord[index] == 'null' ? '' : record1.modifyRecord[index];  // 前一条记录的字段值
      const value2 = record2.modifyRecord[index] == 'null' ? '' : record2.modifyRecord[index];  // 当前记录的字段值
      if (JSON.stringify(value1) !== JSON.stringify(value2)) {
        modifiedFields.push({
          field,
          oldValue: value1,
          newValue: value2,
        });
      }
    }

    // 如果有修改字段，将其放入 changes 数组
    if (modifiedFields.length > 0) {
      changes.push({
        recordId: record2.recordId,
        modifiedFields,  // 直接是数组
      });
    }
  }
  return changes;
}

function getRecord() {
  form.extra = [
    { type: "equal", field: "depend", value: props.divisionId },
    { type: "notequal", field: "type", value: 10004 }, // 排除归档项目
  ];

  if (form.page ==1 && pageInfo.currPage == 0) {
    listRecord(form).then(res => {
      if (res.code == 200) {
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.totalPage = res.page.totalPage;
        pageInfo.currPage = res.page.currPage;
        pageInfo.list = [...pageInfo.list, ...res.page.list];
        console.log(pageInfo.list)
        recordChange.value = compareRecords(pageInfo.list);
        console.log(recordChange.value)
        hasMore.value = pageInfo.currPage < pageInfo.totalPage;
      }
    })
  }

  if ( form.page < pageInfo.totalPage) {
    form.page = pageInfo.currPage + 1;

    listRecord(form).then(res => {
      if (res.code == 200) {
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.totalPage = res.page.totalPage;
        pageInfo.currPage = res.page.currPage;
        pageInfo.list = [...pageInfo.list, ...res.page.list];

        recordChange.value = compareRecords(pageInfo.list);

        isLoading.value = false;
        hasMore.value = pageInfo.currPage < pageInfo.totalPage;
      }
    })
  }
  isLoading.value = false;

}

function getData() {
  pageInfo.currPage = 0;
  pageInfo.list = [];
  getRecord();

}

watch(() => props.activeTab, (newVal, oldVal) => {
  if (newVal == 'summary') {
    getData()
  }
}, {
  immediate: true
})
</script>

<style scoped lang="scss">
.history-scrollbar {
  height: 650px;
  --el-scrollbar-bg-color: #f8fafc;

  .history-container {
    padding: 16px;
  }
}

.history-card {
  margin-bottom: 16px;
  transition: transform 0.2s;

  &:hover {
    transform: translateX(4px);
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  .time-block {
    display: flex;
    align-items: center;
    color: #64748b;

    .time-icon {
      margin-right: 8px;
      font-size: 16px;
    }

    .time-text {
      font-size: 13px;
      font-weight: 500;
    }
  }

  .user-tag {
    padding: 4px 12px;
    .el-icon {
      margin-right: 4px;
    }
  }
}

.change-list {
  .change-item {
    margin: 12px 0;
  }

  .field-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .field-name {
    flex: 0 0 120px;
    font-weight: 600;
    color: #475569;
  }

  .value-container {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 12px;

    .value-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
      background: #f1f5f9;
      color: #64748b;
      margin-right: 8px;

      &.new-badge {
        background: #e0f2fe;
        color: #0ea5e9;
      }
    }

    .old-value {
      color: #ef4444;
      text-decoration: line-through;
    }

    .new-value {
      color: #22c55e;
      font-weight: 500;
    }
  }

  .arrow-icon {
    color: #94a3b8;
    font-size: 14px;
  }
}

.custom-divider {
  margin: 16px 0;
  border-color: #f1f5f9;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
  color: #94a3b8;

  .empty-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }

  .empty-text {
    font-size: 14px;
  }
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 16px;
  color: #64748b;

  .loading-icon {
    margin-right: 8px;
    animation: rotating 2s linear infinite;
  }
}

@keyframes rotating {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>