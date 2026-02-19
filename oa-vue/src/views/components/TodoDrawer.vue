<template>
  <div>
    <el-badge :value="todoCount + ignoreCount + (!clock.clocked ? 1 : 0) + UnClocksCount" :show-zero="false"
              :hidden="todoCount === 0 && ignoreCount === 0 && !clock.clocked == false && UnClocksCount === 0"
              :max="99">
      <el-icon size="26" color="#ffffff" style="cursor: pointer" @click="openDialog">
        <Bell/>
      </el-icon>
    </el-badge>

    <el-dialog
        v-model="visible"
        title="待办事项"
        width="1000px"
        :append-to-body="true"
        custom-class="todo-dialog"
        :show-close="true"
        :close-on-click-modal="true"
        :close-on-press-escape="true"
        destroy-on-close
    >
      <template #header>
        <div class="dialog-header">
          <span class="dialog-title">{{ active }}事项</span>
          <div>
            <el-button :type="todoCount > 0 ? 'danger' : 'success'" effect="dark" round size="small" @click="viewTodo">
              {{ todoCount + (!clock.clocked ? 1 : 0) }} 项待办
            </el-button>
            <el-button class="dialog-button" round type="info" @click="viewIgnore" size="small">
              {{ ignoreCount }} 项已忽略
            </el-button>
          </div>
        </div>
      </template>

      <div class="todo-container" style="overflow-y: scroll;height: 600px;">
        <div class="todo-list"
             v-if="(!clock.clocked || todoList.length > 0  || UnClocksList.value.length > 0) && active == `待办`">
          <transition-group name="todo-list">
            <div
                v-if="!clock.clocked"
                class="todo-item todo-item-hover"
            >
              <div class="todo-content">
                <div class="todo-title">
                  <div style="display: flex; flex-direction: row; align-items: center">
                    <el-tag type="danger" style="font-size: 16px; font-weight: bold">!!! 重要</el-tag>
                    <span style="font-size:16px; font-weight: bold; margin-left: 8px">每日打卡提醒</span>
                  </div>
                  <div class="todo-title-right">
                    <el-tooltip v-if="clock.ignore" content="通知已关闭">
                      <img src="@/assets/img/ic_todo_unnotice.svg" style="width: 32px"/>
                    </el-tooltip>
                    <el-tooltip v-else="clock.ignore" content="关闭通知(6小时内将不作提示)">
                      <img @click="ignoreClock" src="@/assets/img/ic_todo_notice.svg" style="width: 32px"/>
                    </el-tooltip>
                    <!--                    <el-button size="small" :disabled="clock.ignore" >{{ clock.ignore ? '已忽略' : '忽略' }}</el-button>-->
                  </div>
                </div>
                <div class="todo-desc">
                  <div style="display: flex; flex-direction: column; font-size: 16px; align-items: center">
                    <span v-if="clock.last">您昨日未打卡！</span>
                    <span v-if="clock.content.length">近30天内, 您共有{{ clock.content.length }}天未打卡</span>
                    <span style="font-weight: bolder; font-size: 14px">{{
                        clock.content.map(val => val.toLocaleDateString()).join(", ")
                      }}</span>
                  </div>
                </div>
                <div class="todo-footer">
                  <span class="todo-time">
                  </span>
                  <div>
                    <el-button class="finishBtn" type="primary" @click="goReplace()">去完成</el-button>
                    <el-tag size="small" type="warning" effect="plain">
                      待处理
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>

            <div
                v-if="UnClocksList.value.length > 0"
                class="todo-item todo-item-hover"
            >
              <div class="todo-content">
                <div class="todo-title">
                  <div style="display: flex; flex-direction: row; align-items: center">
                    <el-tag type="info" style="font-size: 16px; font-weight: bold">提醒</el-tag>
                    <span style="font-size:16px; font-weight: bold; margin-left: 8px">未打卡成员</span>
                  </div>
                </div>
                <div class="todo-desc">

                  <div style="height: 200px; overflow-y: auto;">
                    <el-table v-if="UnClocksList.value.length > 0"
                              :data="UnClocksList.value"
                              fixed height="200"
                              style="width: 100%">
                      <el-table-column
                          prop="date"
                          label="日期"
                          sortable
                          column-key="date"
                          align="center"
                      >
                      </el-table-column>
                      <el-table-column
                          prop="deptName"
                          label="部门"
                          sortable
                          column-key="date"
                          align="center">
                      </el-table-column>
                      <el-table-column
                          prop="realName"
                          label="姓名"
                          align="center">
                      </el-table-column>
                    </el-table>
                    <el-empty v-else :description="`暂无数据`">
                      <template #image>
                        <el-icon :size="60" color="#909399">
                          <Finished/>
                        </el-icon>
                      </template>
                    </el-empty>
                  </div>

                </div>
                <div class="todo-footer">
                  <span class="todo-time">
                  </span>
                  <div>
                    <el-tag size="small" type="warning" effect="plain">
                      待处理
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>


            <div v-for="(item, index) in todoList"
                 :key="item.id"
                 class="todo-item"
                 :class="{ 'todo-item-hover': !item.completed }"
            >
              <div class="todo-content" :class="{ 'completed': item.completed || item.status == 1004}">
                <div class="todo-title">
                  <div class="todo-title-left">
                    {{ item.title }}
                  </div>
                  <div class="todo-title-right">
                    <el-button v-if="!item.completed" size="small" @click="handleTodoStatusChange(item)">忽略
                    </el-button>
                  </div>
                </div>
                <div class="todo-desc">{{ item.content }}</div>
                <div class="todo-footer">
                  <span class="todo-time">
                    <el-icon><Clock/></el-icon>
                     {{ item.createTime }}
                  </span>
                  <div>
                    <el-button class="finishBtn" @click="toTarget(item.trbId)">去完成</el-button>
                    <el-tag size="small" :type="item.completed ? 'success' : 'warning'" effect="plain">
                      {{ item.ignored ? '已忽略' : item.completed ? '已完成' : '待处理' }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>
          </transition-group>
        </div>
        <div v-else class="empty-state" v-if="active == `待办`">
          <el-empty :description="'暂无' + active + '事项'">
            <template #image>
              <el-icon :size="60" color="#909399">
                <Finished/>
              </el-icon>
            </template>
          </el-empty>
        </div>

        <div class="todo-list" v-if="ignoreList.length > 0 && active == `已忽略`">
          <transition-group name="todo-list">
            <div v-for="(item, index) in ignoreList"
                 :key="item.id"
                 class="todo-item"
                 :class="{ 'todo-item-hover': !item.completed }"
            >
              <div class="todo-content" :class="{ 'completed': item.completed || item.status == 1004}">
                <div class="todo-title">
                  <div class="todo-title-left">
                    {{ item.title }}
                  </div>
                </div>
                <div class="todo-desc">{{ item.content }}</div>
                <div class="todo-footer">
                  <span class="todo-time">
                    <el-icon><Clock/></el-icon>
                     {{ item.createTime }}
                  </span>
                  <div>
                    <el-button class="finishBtn" @click="toTarget(item.trbId)">去完成</el-button>
                    <el-tag size="small" :type="item.completed ? 'success' : 'warning'" effect="plain">
                      {{ item.ignored ? '已忽略' : item.completed ? '已完成' : '待处理' }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>
          </transition-group>
        </div>
        <div v-else class="empty-state" v-if="active == `已忽略`">
          <el-empty :description="'暂无' + active + '事项'">
            <template #image>
              <el-icon :size="60" color="#909399">
                <Finished/>
              </el-icon>
            </template>
          </el-empty>
        </div>
      </div>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="visible = false">关闭</el-button>
          <el-button type="primary" @click="getTodoList">
            <el-icon>
              <Refresh/>
            </el-icon>
            刷新
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, reactive, watch, onUnmounted} from 'vue'
import {Bell, Clock, Edit, Finished, Refresh} from "@element-plus/icons-vue"
import {ElMessage} from 'element-plus'
import {getTodo, ignoreTodo} from "@/api/TodoApi";
import {isAttendance, isMonthAttendance} from "@/api/AttendanceApi";
import {useRoute, useRouter} from "vue-router";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import {getLastWorkDay} from "@/api/SysDateApi";
import eventBus from "@/utils/EventBus";
import Storage from "@/utils/Storage";
import {infoConfig} from "@/api/SysConfigApi";
import {listUnClocks} from "@/api/AttendanceApi";

interface TodoItem {
  id: string
  title: string
  content: string
  completed: boolean
  createTime: string
}

const $router = useRouter();
const $route = useRoute();
const visible = ref(false)
const todoCount = ref(0)
const UnClocksCount = ref(0)
const ignoreCount = ref(0)
const form_report = reactive<{
  quoteId: string | undefined
}>({
  quoteId: ''
})
const clock = reactive<{
  clocked: boolean
  last: boolean
  content: Date[]
  ignore: boolean
}>({
  clocked: true,
  last: false,
  content: [],
  ignore: false
})
const todoList = ref<any>([]);
const ignoreList = ref<any>([]);
const active = ref('待办')
const absenceDates = ref<Date[]>([]);
const clocked = ref(false);
const backupItem = reactive<any>({})
const UnClocksList = reactive<any>({})

// 新增，用于存储表格数据
const UnClocksListData = ref<any[]>([]);

function formatDate(date: Date) {
  let newDate = new Date(date);
  const year = newDate.getFullYear()
  const month = newDate.getMonth() + 1; // 月份从0开始，所以加1
  const day = newDate.getDate();

  return `${year}-${month}月${day}日`;
}

// 日期格式调整
function formatISODate(isoDate: any) {
  const date = new Date(isoDate);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// 日期格式调整
function formatDate2(isoDate: any) {
  const date = new Date(isoDate);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function preprocessJson(jsonStr: string): string {
  // 因为json解析trbId数值太大，需要先转换成字符串
  // 使用正则表达式匹配类似 "trbId":<大整数> 的模式，并将其转换为字符串
  const regex = /"trbId"\s*:\s*(\d+)/g;
  return jsonStr.replace(regex, '"trbId":"$1"');
}

// 查看已忽略
const viewIgnore = () => {
  active.value = '已忽略'
}

// 查看待办
const viewTodo = () => {
  active.value = '待办'
}

// 打开dialog
const openDialog = () => {
  visible.value = true;
  active.value = '待办';
}

const ignoreClock = () => {
  storage.setWithExpiry(Constants.STORAGE_ATTENDANCE_REMINDER, true, 6 * 60 * 60 * 1000);
  clock.ignore = true
}

// 忽略
const handleTodoStatusChange = (item: any) => {
  item.ignored = true

  const form_report = reactive<{
    quoteId: string | undefined
  }>({
    quoteId: item.quoteId
  })

  if (item.quoteId) {
    if (item.ignored) {
      ElMessage.success('待办事项已忽略')
      todoCount.value--
      ignoreCount.value++
    }

    item.completed = true
    ignoreTodo(form_report).then(res => {
      console.log(res)
    })
    ignoreList.value = [
      ...ignoreList.value,
      {
        ...item,
        completed: false
      }
    ]

    todoList.value = todoList.value.filter((x: any) => {
      return x.id.toString() != item.id.toString();
    });
  } else {
    if (item.ignored) {
      ElMessage.success('待办事项已忽略, 3小时候提醒！')
      todoCount.value--
      ignoreCount.value++
    }

    // 不再提醒
    // localStorage.setItem(Constants.DRAWER_RESET_IGNORE_STATUS, 'false');
    // 记录当前时间戳
    const now = Date.now();
    localStorage.setItem(`${Constants.DRAWER_IGNORED}_timestamp`, String(now));
    // 设置忽略状态
    localStorage.setItem(Constants.DRAWER_IGNORED, 'true');
    localStorage.setItem(Constants.DRAWER_IGNORE_STATUS, '待办');

    ignoreList.value = [
      ...ignoreList.value,
      {
        ...item,
        completed: false
      }
    ]

    todoList.value = todoList.value.filter((x: any) => {
      return x.id.toString() != item.id.toString();
    });
  }
}

// 接口
const getTodoList = () => {
  // ElMessage.success('刷新成功')
  getTodo().then((res: any) => {
    if (res.code == 200) {
      const user: any = localStorage.getItem(Constants.STORAGE_USER)
      const newTodoItems = res.page.list.filter((item: any) => item.userId == JSON.parse(user).userId && item.status == 1001)
          .map((item: any) => {
            const processedParams = preprocessJson(item.params);
            const parsedParams = JSON.parse(processedParams);
            const formattedDate = formatISODate(item.createdTime);

            return {
              id: item.todoId,
              trbId: parsedParams.trbId,
              title: item.title,
              content: item.description,
              createTime: formattedDate,
              completed: false,
              ignored: false,
              quoteId: item.quoteId
            }
          });

      ignoreList.value = res.page.list.filter((item: any) => item.userId == JSON.parse(user).userId && item.status == 1004)
          .map((item: any) => {
            const processedParams = preprocessJson(item.params);
            const parsedParams = JSON.parse(processedParams);
            const formattedDate = formatISODate(item.createdTime);

            return {
              id: item.todoId,
              trbId: parsedParams.trbId,
              title: item.title,
              content: item.description,
              createTime: formattedDate,
              completed: false,
              ignored: true
            }
          })

      ignoreCount.value = ignoreList.value.length
      todoList.value = newTodoItems
      todoCount.value = todoList.value.length
    }
  });
}

function goReplace() {
  $router.push({
    path: `/home/clock/replace`,
    query: {
      date: clock.content[0].getTime()
    }
  })
  visible.value = false;
}

// 跳转至待办事项页面
const toTarget = ((id: string) => {
  visible.value = false

  if (id) {
    const targetPath = {
      path: `/home/personnel/training/member/detail/${id}`,
      query: {fromJump: 'true'}
    };

    $router.push(targetPath)
  } else {
    $router.push({
      path: `/home/clock/replace`,
      query: {
        date: new Date(absenceDates.value[0]).getTime()
      }
    })
  }
})

const openDialogHandler = () => {
  visible.value = true;
  // 在对话框显示时，根据本地存储的状态设置 active 的值
  localStorage.setItem(Constants.DRAWER_IGNORE_STATUS, '待办');
  // localStorage.setItem(Constants.DRAWER_RESET_IGNORE_STATUS, 'false');

  const resetStatus = localStorage.getItem(Constants.DRAWER_RESET_IGNORE_STATUS)
  // console.log(todoList)
  if (resetStatus == 'true') {
    ignoreList.value = ignoreList.value.filter((item: any) => item.id !== 0)
    const isDuplicate = todoList.value.some((x: any) => x.id === backupItem.value.id);

    if (!isDuplicate) {
      todoList.value = [
        ...todoList.value,
        {
          ...backupItem.value,
          ignored: false
        }
      ];
      todoCount.value++;
    }

    localStorage.setItem(Constants.DRAWER_IGNORE_STATUS, 'false');
    localStorage.setItem(Constants.DRAWER_IGNORED, 'false');
  }

  const ignoreStatus = localStorage.getItem(Constants.DRAWER_IGNORED);
  if (ignoreStatus == 'true') {
    active.value = '已忽略';
  } else {
    active.value = '待办';
  }
};

const stopListening = () => {
  eventBus.off('openDrawerDialog', openDialogHandler);
};

onMounted(() => {
  getTodoList()
  // 监听事件
  // localStorage.setItem(Constants.DRAWER_RESET_IGNORE_STATUS, 'true');
  eventBus.on('openDrawerDialog', openDialogHandler);
  eventBus.on('stopOpenDrawerDialog', stopListening);

  listUnClocks().then(res => {
    // console.log('获取的 listUnClocks 数据:', res.list) // 新增调试语句
    UnClocksList.value = res.list
    UnClocksCount.value = UnClocksList.value.length

    console.log(UnClocksCount.value)
    console.log(UnClocksList.value.length)
  })


})

onUnmounted(() => {
  // 组件卸载时移除事件监听
  eventBus.off('openDrawerDialog', openDialogHandler);
  eventBus.off('stopOpenDrawerDialog', stopListening);
});

// 使用 watch 监听 ignoreList.value 的变化
watch(ignoreList, () => {
  ignoreCount.value = ignoreList.value.length;
});

watch(() => $route.path, async (newValue) => {
  clock.ignore = storage.getWithExpiry(Constants.STORAGE_ATTENDANCE_REMINDER)
  const user = ref(Storage.get(Constants.STORAGE_USER));

  let ignoreUser: string[] = [];
  const excludesRes = await infoConfig(Constants.CONFIG_ATTENDANCE_USER_EXCLUDE)
  if (excludesRes.code == 200) {
    ignoreUser = JSON.parse(excludesRes.sysConfig.configValue);
    if (ignoreUser.includes(user.value.userId)) {
      clock.clocked = true
      return
    }
  }
  if (/^\/home(\/[^\/]+)?$/.test($route.path)) {
    const current = new Date()
    let yesterday: Date = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    let unClockDates: Date[] = []
    const datesRes = await isMonthAttendance(current)
    if (datesRes.code === 200) {

      unClockDates = datesRes.list ? datesRes.list.map((val: string) => new Date(val)) : []
      if (unClockDates && unClockDates.length == 0) {
        clock.clocked = true
        storage.setWithExpiry(Constants.STORAGE_ATTENDANCE_REMINDER, true, 6 * 60 * 60 * 1000);
        return
      } else {
        clock.clocked = false
      }
    } else {
      clock.clocked = true
      return
    }
    const res = await getLastWorkDay(current);
    const date = new Date(res.date)
    if (unClockDates && unClockDates.length) {
      isAttendance(date).then(res => {
        if (res.code === 200) {
          if (formatDate(yesterday) == formatDate(unClockDates[0])) {
            clock.last = true
          }
          clock.content = unClockDates ?? []
          visible.value = !clock.ignore
        }
      })
    }
  }
}, {
  immediate: true
})

</script>

<style scoped lang="scss">
.el-badge {
  display: flex;
  align-items: center;
}

:deep(.el-dialog__wrapper) {
  position: fixed;
  z-index: 20000;
}

:deep(.el-overlay) {
  position: fixed;
  z-index: 19999;
}

:deep(.todo-dialog) {
  border-radius: 8px;
  margin-top: 8vh;

  .el-dialog__header {
    margin: 0;
    padding: 20px;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .el-dialog__body {
    padding: 0;
    max-height: 60vh;
    overflow-y: auto;
  }

  .el-dialog__footer {
    border-top: 1px solid var(--el-border-color-lighter);
    padding: 12px 20px;
  }
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .dialog-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .dialog-button {
    font-size: 12px;
    margin-left: 20px
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.todo-container {
  background-color: var(--el-bg-color-page);

  .todo-list {
    padding: 16px;

    .todo-item {
      display: flex;
      align-items: flex-start;
      padding: 16px;
      margin-bottom: 12px;
      border-radius: 8px;
      background-color: var(--el-bg-color);
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;

      &.todo-item-hover:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.1);
      }

      .todo-content {
        margin-left: 12px;
        flex: 1;

        &.completed {
          color: var(--el-text-color-secondary);
          text-decoration: line-through;
        }

        .todo-title {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 8px;
          color: var(--el-text-color-primary);
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;

          .todo-title-right {
            width: 50px;
            height: 32px;
            font-size: 12px;
          }
        }

        .todo-desc {
          font-size: 14px;
          color: var(--el-text-color-regular);
          margin-bottom: 12px;
          line-height: 1.5;
        }

        .todo-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .finishBtn {
            width: 50px;
            height: 20px;
            font-size: 12px;
            margin-right: 10px;
          }

          .todo-time {
            font-size: 12px;
            color: var(--el-text-color-secondary);
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }
      }
    }
  }

  .empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px;
  }
}

// 列表动画
.todo-list-enter-active,
.todo-list-leave-active {
  transition: all 0.3s ease;
}

.todo-list-enter-from,
.todo-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.todo-list-move {
  transition: transform 0.3s ease;
}

.fixed-header {
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 1;
}
</style>