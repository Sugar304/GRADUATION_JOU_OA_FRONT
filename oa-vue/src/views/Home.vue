<template>
  <div id="main">
    <el-container>
      <transition name="tran-aside">
        <el-aside v-show="isShow">
          <Menu/>
        </el-aside>
      </transition>
      <el-container>
        <el-header>
          <Header :isShow="isShow" @update:isShow="val => isShow = val"/>
        </el-header>
        <el-main id="home-content" class="content">
          <router-view style="width: 100%; height: 100%"></router-view>
        </el-main>
      </el-container>

      <div class="side-button" @mouseleave="flag_show = false"
           :style="(visible || flag_show) ? {minWidth: '200px', minHeight: '100px'} : {}">
        <transition name="tran-button">
          <el-button v-if="visible || flag_show" class="floating-button sphere"
                     circle
                     @click="toAttendance()"
                     @mousemove="handleMouseMove"
                     @mouseleave="resetRotation"
                     :style="flag_attendance ? {background: 'linear-gradient(45deg, #1e90ff, #00bfff)', transform: transformStyle} : {background: 'linear-gradient(45deg, #ffb663, #ff7f64)', transform: transformStyle}">
            每日打卡
          </el-button>
        </transition>
        <div v-if="!flag_show" class="side-icon-content" @mouseover="onMouseOver"
             @click="visible = false"
             :style="flag_attendance ? {backgroundColor: '#15c7ff'} : {backgroundColor: '#ffb663'}">
          <el-tooltip content="收起" placement="top" effect="customized">
            <el-icon size="100" style="width: 100%; height: 100%">
              <ArrowRightBold v-if="visible"/>
              <ArrowLeftBold v-else/>
            </el-icon>
          </el-tooltip>
        </div>
      </div>
    </el-container>
    <DownloadDialog v-model="downloadDialogVisible"/>
    <el-dialog
        v-model="attendanceNoticeDialogVisible"
        style="width: 600px; border-radius: 10px"
        draggable
        ref="dialogRef"
    >
      <span slot="title" class="custom-dialog-title">
        提醒
      </span>
      <el-col style="margin-top: 30px">
        <el-row v-if="yesterdayNotAtt">
          <el-text style="font-size: 20px;">您昨日未打卡！</el-text>
        </el-row>
        <el-row v-if="(yesterdayNotAtt && absenceDates.length > 1) || (!yesterdayNotAtt && absenceDates.length >= 1)"
                style="margin-top: 10px; display: flex; ">
          <el-text style="font-size: 20px;">前30天有{{ absenceDates.length }}个工作日有未提交打卡情况：</el-text>
          <el-row>
            <el-text style="font-size: 20px;">{{ formatDate(absenceDates[yesterdayNotAtt ? 1 : 0]) }}</el-text>
            <el-text v-if="absenceDates.length > 2" style="font-size: 20px;">
              、{{ formatDate(absenceDates[yesterdayNotAtt ? 2 : 1]) }}
            </el-text>
            <div v-if="(yesterdayNotAtt && absenceDates.length > 3) || (!yesterdayNotAtt && absenceDates.length > 2)"> .
              . .
            </div>
          </el-row>
        </el-row>
        <el-row style="display: flex; justify-content: end; margin-top: 30px">
          <el-button @click="cancelReplace()">取消(6小时内不再提醒)</el-button>
          <el-button @click="goReplace()" type="primary">前往补卡</el-button>
        </el-row>
      </el-col>
    </el-dialog>

<!--    <el-dialog-->
<!--        class="custom-dialog-animation"-->
<!--        v-model="showTODO"-->
<!--        :close-on-click-modal=false-->
<!--        :show-close=false-->
<!--        :transition="false"-->
<!--    >-->
<!--      <el-card style="width: 300px; height: 600px"></el-card>-->
<!--      <el-button @click="showTODO = false">关闭</el-button>-->
<!--    </el-dialog>-->
  </div>
</template>

<script setup lang="ts">
import Header from "@/views/components/Head.vue";
import Menu from "@/views/components/Menu.vue";
import {useRoute, useRouter} from "vue-router";
import {computed, onMounted, ref, watch} from "vue";
import {isAttendance, isMonthAttendance, listUnClocks, listUserNotAttendance} from "@/api/AttendanceApi";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import Storage from "@/utils/Storage";
import {getLastWorkDay, importDateByYear} from "@/api/SysDateApi";
import {ArrowLeftBold, ArrowRightBold} from "@element-plus/icons-vue";
import DownloadDialog from "@/views/components/DownloadDialog.vue";
import {infoConfig} from "@/api/SysConfigApi";
import type {ElDialog} from "element-plus";
import {isNewMessage} from "@/api/MessageApi";
import eventBus from "@/utils/EventBus"


const $router = useRouter();
const $route = useRoute();
const isShow = ref<boolean>(true)
const visible = ref(true)
const flag_show = ref(false);
const flag_attendance = ref(false)
const downloadDialogVisible = ref(false)
const transformStyle = ref<any>('');  // 用于保存动态的 3D 旋转效果
const absenceDates = ref<Date[]>([]);
const attendanceNoticeDialogVisible = ref<boolean>(false);
// const showTODO = ref<boolean>(true);
const messageTODO = ref<boolean>(false);
function toAttendance() {
  $router.push("/home/clock");
}

// 鼠标移动时计算 3D 偏转角度
const handleMouseMove = (event: MouseEvent) => {
  const button = event.currentTarget as HTMLElement;
  const rect = button.getBoundingClientRect();

  // 获取鼠标相对于按钮中心的偏移量
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;

  // 根据偏移量计算旋转角度（这里的数值可以调整以获得更好的视觉效果）
  const rotateX = (y / rect.height) * 50;  // 根据Y轴位置偏转，倾斜角度
  const rotateY = -(x / rect.width) * 50;  // 根据X轴位置偏转，倾斜角度

  transformStyle.value = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
};

const resetRotation = () => {
  transformStyle.value = 'rotateX(0deg) rotateY(0deg)';
};

const onMouseOver = () => {
  if (!visible.value) {
    flag_show.value = true;
  }
}

const yesterdayNotAtt = ref<boolean>(false);

function formatDate(date: Date) {
  let newDate = new Date(date);
  const month = newDate.getMonth() + 1; // 月份从0开始，所以加1
  const day = newDate.getDate();

  return `${month}月${day}日`;
}

function getVersion() {
  const localVersion: string = storage.get(Constants.STORAGE_SYSTEM_VERSION);
  let latestVersion: string = '';
  infoConfig(Constants.APP_VERSION).then((res) => {
    if (res.code == 200) {
      if (res.sysConfig.configValue != 'version') {
        latestVersion = res.sysConfig.configValue
        if (localVersion != latestVersion || !localVersion) {
          storage.set(Constants.STORAGE_SYSTEM_VERSION, latestVersion)
          window.location.reload();
        }
      }
    }
  })
}

function cancelReplace() {
  storage.setWithExpiry(Constants.STORAGE_ATTENDANCE_REMINDER, true, 6 * 60 * 60 * 1000); //
  attendanceNoticeDialogVisible.value = false;
}

function goReplace() {
  $router.push({
    path: `/home/clock/replace`,
    query: {
      date: new Date(absenceDates.value[0]).getTime()
    }
  })
  absenceDates.value = [];
  attendanceNoticeDialogVisible.value = false;
}

function getData() {
  const current = new Date()
  current.setHours(0, 0, 0, 0)
  isAttendance(current).then(res => {
    if (res.code === 200) {
      flag_attendance.value = !!res.attendance;
    }
  })
}


// watch(() => $route.path, async (newValue) => {
//   getVersion();
//   if (!attendanceNoticeDialogVisible.value && messageTODO.value) {
//     showTODO.value = true;
//   }
// }, {
//   immediate: true
// })

// watch([attendanceNoticeDialogVisible, messageTODO], (newValues, oldValues) => {
//   if (!newValues[0] && newValues[1]) {
//     showTODO.value = true;
//   }
// }, {
//   immediate: true
// })

onMounted(() => {
  getData()
  listUnClocks().then(res => {

  })
  window.addEventListener(Constants.EVENT_LOGOUT, (event: any) => {
    storage.clear()
    $router.push(`/`)
  });
  window.addEventListener(Constants.EVENT_ATTENDANCE, (event: any) => {
    getData()
  });
})

</script>


<style scoped lang="scss">
#main {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;

  /* 针对 Webkit 内核浏览器隐藏滚动条 */
  .el-aside::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
  }

  .el-container {
    width: 100%;
    height: 100%;
    min-height: 600px;

    .tran-aside-enter-active,
    .tran-aside-leave-active {
      transition: width 0.8s ease, opacity 0.8s ease;;
    }

    .tran-aside-enter-from,
    .tran-aside-leave-to {
      width: 0;
      opacity: 0.5;
    }

    .tran-aside-enter-to,
    .tran-aside-leave-from {
      width: 200px;
      opacity: 1; // 离开初始状态：完全不透明
    }

    .el-aside {
      max-width: 200px;
      min-height: 100%;
    }

    .el-container {
      .el-header {
        position: sticky;
        padding: 0;
        width: 100%;
        height: 50px !important;
      }

      .el-main {
        height: 100%;
        flex: 1;
        padding: 0 !important;
        background-color: #ffffff;

        .content {
          width: 100%;
          height: calc(100% - 50px);
          padding: 12px;
        }
      }
    }

    .tran-button-enter-active, .tran-button-leave-active {
      transition: all 0.5s ease;
    }

    .tran-button-enter-from, .tran-button-leave-to {
      transform: translateX(100%);
      opacity: 0;
    }

    .side-button {
      position: fixed;
      display: flex;
      flex-direction: row;
      justify-content: end;
      align-items: center;
      bottom: 80px;
      right: 0;
      z-index: 9999;

      .floating-button {
        position: fixed;
        bottom: 80px;
        color: #f0f0f0;
        right: 50px;
        border-radius: 50%;
        width: 10vh;
        height: 10vh;
        min-width: 50px;
        min-height: 50px;
        padding: 0;
        transition: all 0.3s;
      }

      .sphere {
        background: radial-gradient(circle at 30% 30%, #ffffff, #ffffff, #ffffff);
        box-shadow: inset -5px -5px 10px rgba(255, 255, 255, 0.5),
        inset 5px 5px 15px rgba(0, 0, 0, 0.3),
        0 4px 10px rgba(0, 0, 0, 0.3); /* 通过阴影产生的球体效果 */
      }

      .floating-button:hover {
        background-color: transparent;
        border-width: 1px;
        color: #44fbf1;
        transform: perspective(500px) rotateX(15deg) rotateY(15deg); /* 3D 旋转效果 */
        transform-origin: center;
      }


      .side-icon-content {
        width: 1vw;
        height: 7vh;
        border-radius: 10%;
        text-align: center;
        line-height: 40px;
        color: white;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3); /* 添加阴影 */
        transition: box-shadow 0.3s ease;
      }
    }
  }
}

:deep(.custom-dialog-animation .el-dialog__wrapper ){
  animation: dialog-open 10s cubic-bezier(0.32, 0.14, 0.15, 0.86) forwards !important;
}

:deep(.custom-dialog-animation .el-dialog__wrapper.dialog-fade-leave-active) {
  animation: dialog-close 3s cubic-bezier(0.78, 0.14, 0.15, 0.86) forwards !important;
}

@keyframes dialog-open {
  0% {
    opacity: 0;
    transform: scale(0.2);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes dialog-close {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.2);
  }
}

.custom-dialog-title {
  font-size: 20px; /* 设置字体大小 */
  color: #333; /* 设置字体颜色 */
  font-weight: bold; /* 设置字体粗细 */
}

:deep(.el-message-box) {
  width: 460px;
}
</style>