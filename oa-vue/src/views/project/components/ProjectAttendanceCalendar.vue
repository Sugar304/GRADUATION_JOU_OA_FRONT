<template>
  <el-card class="container-children">
    <el-calendar ref="calendar" v-model="_date" v-loading="loading">
      <template #header="{ date }">
        <el-row style="width: 100%; justify-content: space-between">
          <span>{{ date }}</span>
          <div style="display: flex; flex-direction: row; justify-content: right">
            <el-button-group>
              <el-button size="small" @click="selectDate('prev-month')">
                上个月
              </el-button>
              <el-button size="small" @click="selectDate('today')">今天</el-button>
              <el-button size="small" @click="selectDate('next-month')">
                下个月
              </el-button>
            </el-button-group>
            <el-tooltip content="列表视图" effect="customized">
              <el-icon size="20" style="margin-left: 20px" @click="() => emit('update:viewModel', 'list')">
                <List/>
              </el-icon>
            </el-tooltip>
          </div>
        </el-row>
      </template>
      <template #date-cell="{ data }">
        <p :class="{'item': true, 'today': isToday(data) && isCurrentMonth(data), 'is-selected': data.isSelected, 'otherMonth': !isCurrentMonth(data), 'workday': (getStatus(data) == 0 || getStatus(data) == 3), 'later': !isBefore(data),'able': isConfirm(data)!= null,'unable': isBefore(data) && getCount(data) && isConfirm(data)== null}"
           @click="handleClick(data)">
          <el-badge :value="getCount(data)"
                    :type="isConfirm(data) ? 'success' : (getCount(data) ? ((getStatus(data) == 0) ? null : 'warning') : 'info')"
                    class="item"
                    badge-class="calendar-badge"
                    style="width: 80px; height: 24px; display: flex; justify-content: center">
            <span :class="{'date-text': true}">
                          {{ data.day.split('-').slice(1).join('-') }}
                        <span>
                          {{ data.isSelected ? '✔️' : '' }}
                        </span>
            </span>
          </el-badge>

          <el-row style="margin-top: 10px;">
            <el-tag v-if="!isToday(data) && isCurrentMonth(data)"
                    :color="getStatusStyle(data).color" style="margin-left: 10px;">
              <span :style="{color: getStatusStyle(data).fontColor}">{{ getStatusStyle(data).label }}</span>
            </el-tag>
            <el-tag v-if="isToday(data) && isCurrentMonth(data)" type="info"
                    style="margin-left: 10px; background-color: #ffd990">
              {{ `今日` }}
            </el-tag>
            <el-tag
                v-if="isCurrentMonth(data) && isBefore(data) && (getCount(data) || getStatus(data) == 0 || getStatus(data) == 3) && !isConfirm(data) &&getCount(data)>0"
                type="danger"
                style="margin-left: 10px;">
              {{ '未确认' }}
            </el-tag>
            <el-tag v-if="isConfirm(data) != null" type="success" style="margin-left: 10px;">
              {{ '已确认' }}
            </el-tag>
            <el-tag v-if="!isCurrentMonth(data)" type="info" style="margin-left: 10px;">
              {{ `${data.date.getMonth() + 1} 月` }}
            </el-tag>
          </el-row>
        </p>
      </template>
    </el-calendar>
  </el-card>
</template>

<script setup lang="ts">

import {onMounted, ref, watch} from "vue";
import {type CalendarDateType, type CalendarInstance, ElMessage, ElMessageBox} from "element-plus";
import {att, getAttList} from "@/api/ProjectApi";
import {isBefore, isCurrentMonth, isToday} from "@/utils/CalendarUtil";
import DateConstants from "@/model/constants/DateConstants";
import {getMonth} from "@/api/SysDateApi";

const props = defineProps<{
  viewModel: string;
  divisionId: string;
  datePicked: Date
}>();

const emit = defineEmits(['update:viewModel', 'attendanceDetail'])

const loading = ref<boolean>(false)
const calendar = ref<CalendarInstance | null>(null)
const _date = ref(new Date())
const monthData = ref<{ [key: string]: any }>({})

const projectAttList = ref<Map<string, {
  daId: string,
  count: number
}>>(new Map())

const selectDate = (val: CalendarDateType) => {
  if (!calendar.value) return
  calendar.value.selectDate(val)
  getData(_date.value)
  getDate()
}

const getStatus = (data: any) => {
  const key = `${data.date.getFullYear()}-${(data.date.getMonth() + 1).toString().padStart(2, '0')}-${data.date.getDate().toString().padStart(2, '0')}`;
  let value: any = monthData.value[key]
  return value ? value.status : 0
}

const getStatusStyle = (data: any): { label: string, type: string, color: string, fontColor: string } => {
  const key = `${data.date.getFullYear()}-${(data.date.getMonth() + 1).toString().padStart(2, '0')}-${data.date.getDate().toString().padStart(2, '0')}`;
  let value: any = monthData.value[key]
  if (value) {
    switch (value.status) {
      case 0:
        return DateConstants.DATE_WORK
      case 1:
        return DateConstants.DATE_REST
      case 2:
        return DateConstants.DATE_VACATION(value.brief)
      case 3:
        return DateConstants.DATE_TRANSFER
      default:
        return DateConstants.DATE_WORK
    }
  }
  return DateConstants.DATE_WORK
}

const isConfirm = (data: any) => {
  return projectAttList.value.get(data.day)?.daId;
}

const getCount = (data: any) => {
  return projectAttList.value.get(data.day)?.count;
}

function attendanceConfirm(data: any) {
  let tempDate: Date = new Date(data.day);
  tempDate.setHours(0, 0, 0, 0);
  const datetime = new Date(tempDate)
  const current = new Date();
  datetime.setHours(0, 0, 0, 0);
  current.setHours(0, 0, 0, 0)
  if (datetime.getTime() >= current.getTime()) {
    ElMessage.warning(`仅可确认${datetime.getFullYear()}-${datetime.getMonth() + 1}-${datetime.getDate()}前的日报`);
    return
  }
  att(props.divisionId, datetime).then(res => {
    if (res.code == 200) {
      const date = new Date()
      getData(date)
    }
  })
}

function handleClick(data: any) {
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  if (new Date(data.day) < currentDate) {
    if (isConfirm(data) == null) {
      if (getCount(data) == 0) {
        // ElMessageBox.confirm('当天打卡用户人数为0，是否直接确认?', '提示', {
        //   cancelButtonText: '取消',
        //   confirmButtonText: '确定',
        //   type: 'warning'
        // }).then(() => {
        //   attendanceConfirm(data);
        // })
      } else {
        ElMessageBox.confirm('是否跳转项目打卡详情界面?', '提示', {
          cancelButtonText: '取消',
          confirmButtonText: '确定',
          type: 'warning'
        }).then(() => {
          emit('update:viewModel', 'list')
          emit('attendanceDetail', data);
        })
      }
    } else {
      ElMessageBox.confirm('是否跳转项目打卡详情界面?', '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        emit('update:viewModel', 'list')
        emit('attendanceDetail', data);
      })
    }
  }
}

function getMonthRange(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  // 获取当前月的第一天
  const firstDay = new Date(year, month, 1);

  // 获取下个月的第一天
  const lastDay = new Date(year, month + 1, 0);


  return [firstDay, lastDay]
}

function getData(date: Date) {
  getAttList(props.divisionId, getMonthRange(date)).then(res => {
    if (res.code == 200) {
      const dateMap = new Map();
      res.list.forEach((item: any) => {
        const date = item.date;
        const daId = item.daId;
        const count = item.count;
        dateMap.set(date, {
          daId: daId,
          count: count
        });
      });
      projectAttList.value = dateMap;
    }
  })
}

function getDate() {
  loading.value = true
  getMonth(_date.value.getFullYear(), _date.value.getMonth()).then(res => {
    if (res.code === 200) {
      monthData.value = res.map
    }
    loading.value = false
  })
}

onMounted(() => {
  _date.value = props.datePicked;
  getData(_date.value)
  getDate()
})
</script>

<style scoped lang="scss">
.container-children {
  width: 100%;
  height: 100%;

  :deep(.el-card__body) {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;

    .el-calendar {
      width: 100%;
      height: 100%;
      border: 1px solid #ffe98d;
      display: flex;
      flex-direction: column;

      :deep(.el-calendar__header) {
        padding-top: 0;
        justify-content: start;

        .el-calendar__button-group {
          margin-left: 20px;
        }
      }

      .el-calendar__body {
        width: 100%;
        height: 0;
        flex: 1;

        .el-calendar-table {
          .el-calendar-day {
            padding: 0;
            text-align: center;
            font: 13px 'Poppins-Regular';

            .item {
              width: 100%;
              height: 100%;
              font-size: 13px;
              font-weight: bold;
              padding: 10px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              align-items: center;

              .calendar-badge {
                width: 15px;
                height: 15px;
                font-size: 10px;
              }

              .date-text {
                width: 80px;
                font-size: inherit; /* 继承父元素的字体大小 */
                font-family: inherit; /* 继承父元素的字体族 */
                font-weight: inherit; /* 重置字体粗细，不继承父元素 */
                color: inherit;
              }

              .absence-text {
                background: linear-gradient(-15deg, #ffaba3 50%, #95d475 50%); /* 渐变背景 */
                -webkit-background-clip: text; /* 适用于 Webkit 内核的浏览器 */
                background-clip: text; /* 将背景裁剪到文字上 */
                color: transparent !important; /* 文字颜色设为透明 */
              }
            }

            .workday {
              color: #75a9d4;
              border: 1px solid #cbf4e9;
            }

            .later {
              color: #8f8f8f;
              border: 0 !important;
            }

            .today {
              color: #ffb222;
              border: 1px solid #ffb222 !important;
            }

            .able {
              font-size: 14px;
              color: #95d475;
              font-weight: bold;
            }

            .unable {
              font-size: 14px;
              color: #fd2861 !important;
              font-weight: bold;
            }

            .otherMonth {
              font-size: 12px;
              color: #a9a3a3 !important;
              font-weight: normal;
              background-color: #f4f3f3;
            }
          }
        }
      }
    }
  }

}
</style>