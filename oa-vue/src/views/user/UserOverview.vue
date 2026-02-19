<template>
  <el-col id="container-project" class="container-project">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/userOverview' }">
          <div style="font-weight: bolder; color: #41b883">用户总览</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content">
      <div style="width: 100%; display: flex; flex-direction: column;">
        <el-form :inline="true" style="display: flex; justify-content: space-between; align-items: start; flex-direction: row; width: 100%; height: 50px">
          <el-row style="align-items: center; flex: 4; margin-bottom: 10px; width: 100%;">
            <el-form-item style="flex-shrink: 0;">
              <el-button
                  type="primary"
                  plain
                  :class="{'group-button-sec': true, 'active': tabLobId === '-1' }"
                  style="border: none; min-width: 50px;"
                  @click="handleTabClick('-1')"
              >全部
              </el-button>
            </el-form-item>
            <div style="display: flex; overflow-x: auto; white-space: nowrap; padding: 5px 0; width: 90%;"
                 @wheel.prevent="handleWheel"
                 ref="scrollContainer"
                 class="hide-scrollbar">
              <el-form-item v-for="item in lobDataList"
                            :key="item.lobId"
                            style="flex-shrink: 0;">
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
                    {{item.lobName}}
                  </el-button>
                </el-tooltip>
              </el-form-item>
            </div>
          </el-row>
        </el-form>

        <div class="tab-content" style="width: 100%">
          <UserOverviewTab
              v-if="tabLobId"
              :key="tabLobId"
              :lobId="tabLobId"
              :lobName="getCurrentLobName()"
          ></UserOverviewTab>
        </div>
      </div>
    </div>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, onUnmounted, ref} from "vue";
import {listLob} from "@/api/LobApi";
import ProjectOverviewTab from "@/views/project/components/ProjectOverviewTab.vue";
import UserOverviewTab from "@/views/user/components/UserOverviewTab.vue";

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
  listLob().then((res) => {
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
  const container = document.querySelector('.tabs-container');
  if (container) {
    container.removeEventListener('wheel', handleWheel as EventListener, {passive: false} as AddEventListenerOptions);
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
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    display: flex;
    flex-direction: column;

    .el-form {
      margin-left: 1%;
      background-color: #ffffff;

      .el-form-item {
        --el-form-label-font-size: 15px;
        margin-right: 10px;
        justify-items: center;
      }
    }

    .tab-content {
      flex: 1;
      overflow-y: auto;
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