<template>
  <el-col id="container-project" class="container-project">
    <el-col class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project/overview' }">
          <div style="font-weight: bolder; color: #41b883">项目总览</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-col>

    <el-col class="row-fixed" style="margin-top: 36px">
      <el-row style="align-items: center">
        <el-button
            type="primary"
            plain
            :class="{'group-button-sec': true, 'active': tabLobId === '-1' }"
            style="border: none; min-width: 50px;"
            @click="handleTabClick('-1')"
        >全部
        </el-button>
        <div style="display: flex; overflow-x: auto; white-space: nowrap; width: 84%; margin-left: 8px"
             @wheel.prevent="handleWheel"
             ref="scrollContainer"
             class="hide-scrollbar">
          <el-row v-for="item in lobDataList"
                  :key="item.lobId"
                  style="flex-shrink: 0; padding-right: 8px;">
            <el-tooltip
                :content="item.lobName"
                placement="top"
                :show-after="200"
            >
              <el-button
                  type="primary"
                  plain
                  :class="{'group-button-sec': true, 'active': tabLobId === item.lobId }"
                  style="border: none; min-width: 50px; padding: 0 10px;"
                  @click="handleTabClick(item.lobId)"
              >
                {{ item.lobName }}
              </el-button>
            </el-tooltip>
          </el-row>
        </div>
      </el-row>
    </el-col>

    <div class="content">
      <div style="width: 100%; display: flex; flex-direction: column;">
        <div class="tab-content" style="width: 100%; margin-top: 80px">
          <ProjectOverviewTab
              :lobId="tabLobId"
              :lobName="getCurrentLobName()"
          ></ProjectOverviewTab>
        </div>
      </div>
    </div>
  </el-col>

  <!-- AI小助手 -->
  <AiAssistant/>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {listLob, listUsageLob} from "@/api/LobApi";
import {onMounted, onUnmounted, ref} from "vue";
import ProjectOverviewTab from "@/views/project/components/ProjectOverviewTab.vue";
import AiAssistant from "@/views/components/AiAssistant.vue"
import CommonUtil from "@/utils/CommonUtil";

const lobDataList = ref<any[]>([])
const tabLobId = ref<string>('-1')
const scrollContainer = ref<HTMLElement | null>(null);

function handleTabClick(id: string) {
  tabLobId.value = id
}

function getCurrentLobName() {
  if (tabLobId.value === '-1') return '全部'
  const currentLob = lobDataList.value.find(item => item.lobId === tabLobId.value)
  return currentLob?.lobName || '全部'
}

const handleWheel = (event: WheelEvent) => {
  if (scrollContainer.value) {
    event.preventDefault();
    scrollContainer.value.scrollLeft += event.deltaY > 0 ? 100 : -100;
  }
};

let touchStartX = 0;
const handleTouchStart = (event: TouchEvent) => {
  touchStartX = event.touches[0].clientX;
};

const handleTouchMove = (event: TouchEvent) => {
  if (!scrollContainer.value) return;

  const touchEndX = event.touches[0].clientX;
  const diff = touchStartX - touchEndX;
  scrollContainer.value.scrollLeft += diff;
  touchStartX = touchEndX;
};

function initData() {
  listUsageLob(CommonUtil.getLastWeek(new Date())).then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
    }
  })
}

onMounted(() => {
  initData();
  if (scrollContainer.value) {
    scrollContainer.value.addEventListener('touchstart', handleTouchStart);
    scrollContainer.value.addEventListener('touchmove', handleTouchMove);
  }
});

onUnmounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.removeEventListener('touchstart', handleTouchStart);
    scrollContainer.value.removeEventListener('touchmove', handleTouchMove);
  }
});
</script>

<style scoped lang="scss">
.container-project {
  width: 100%;
  height: 100%;
  background-color: rgba(247, 247, 247, 0.32);

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
    position: fixed;
    z-index: 999;
  }

  .row-fixed {
    width: 100%;
    height: 50px;
    padding: 8px;
    background-color: #ffffff;
    position: fixed;
    z-index: 99;
    box-shadow: 0 4px 10px rgba(255, 255, 255, 0.3);
  }

  .content {
    width: 100%;
    height: calc(100% - 86px);
    display: flex;
    flex-direction: column;
    //margin-top: 30px;

    .tab-content {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
    }
  }

  .group-button-sec {
    height: 25px;
    margin-right: 8px;
  }

  .active {
    background-color: #409eff;
    color: #fff;
  }

  /* 隐藏滚动条但保持滚动功能 */
  .hide-scrollbar {
    /* Chrome, Safari, Opera */
    &::-webkit-scrollbar {
      display: none;
    }

    /* Firefox */
    scrollbar-width: none;

    /* IE, Edge */
    -ms-overflow-style: none;

    /* 确保滚动行为流畅 */
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  /* 移除之前的滚动条相关样式 */
  div::-webkit-scrollbar,
  div::-webkit-scrollbar-track,
  div::-webkit-scrollbar-thumb {
    display: none;
  }
}
</style>
