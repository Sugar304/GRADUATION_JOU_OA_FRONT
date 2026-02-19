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
        <p :class="{'item': true, 'today': isToday(data) && isCurrentMonth(data), 'is-selected': data.isSelected, 'otherMonth': !isCurrentMonth(data), 'workday': (getStatus(data) == 0 || getStatus(data) == 3), 'later': !isBefore(data), 'able': isAttendance(data), 'unable': (getStatus(data) == 0 || getStatus(data) == 3) && isBefore(data) && !isAttendance(data) }"
           @click="handleClick(data)">
          <span :class="{'date-text': true, 'absence-text': !!getAbsence(data)}">
                        {{ data.day.split('-').slice(1).join('-') }}
                      <span>
                        {{ data.isSelected ? '✔️' : '' }}
                      </span>
          </span>
          <el-row class="tag-grid" style="margin-top: 10px;">
            <el-tag v-if="!isToday(data) && isCurrentMonth(data)"
                    :color="getStatusStyle(data).color">
              <span :style="{color: getStatusStyle(data).fontColor}">{{ getStatusStyle(data).label }}</span>
            </el-tag>
            <el-tag v-if="isToday(data) && isCurrentMonth(data)" type="info"
                    style="background-color: #ffd990">
              {{ `今日` }}
            </el-tag>
            <el-tag
                v-if="isCurrentMonth(data) && (getStatus(data) == 0 || getStatus(data) == 3) && isBefore(data) && !isAttendance(data)"
                type="danger">
              {{ '未打卡' }}
            </el-tag>
            <el-tag v-if="isAttendance(data)&&!isReplace(data)&&!getAbsence(data)" type="success">
              {{ (getStatus(data) == 0 || getStatus(data) == 3) ? '已打卡' : '加班打卡' }}
            </el-tag>
            <el-tag v-if="isReplace(data)&&!getAbsence(data)" type="success" color="#fdf6ec" style="color: #905800">
              {{ isUpdateTime(data)?'补卡':'已打卡'}}
            </el-tag>
            <el-tag v-if="getAbsence(data)" type="info" :color="'#f4cfcf'">
              <span style="color: #989898">
                              {{ `请假` }}
              </span>
            </el-tag>
            <el-tag v-if="!isCurrentMonth(data)" type="info">
              {{ `${data.date.getMonth() + 1} 月` }}
            </el-tag>
          </el-row>
        </p>
      </template>
    </el-calendar>
    <el-dialog v-model="absenceDialogVisible">
      <Absence :selected-date="_date" @close="closeAbsence"></Absence>
    </el-dialog>
  </el-card>
</template>

<script setup lang="ts">

import {onMounted, reactive, ref, watch} from "vue";
import {listDateAttendance, listMyAttendance} from "@/api/AttendanceApi";
import {type CalendarDateType, type CalendarInstance, ElMessage, ElMessageBox} from "element-plus";
import {useRouter} from "vue-router";
import {AttendanceField} from "@/model/enum/AttendanceField";
import AddProjectEntity from "@/model/entity/AddProjectEntity";
import {isBefore, isCurrentMonth, isToday} from "@/utils/CalendarUtil";
import {getMonth} from "@/api/SysDateApi";
import DateConstants from "@/model/constants/DateConstants";
import Absence from "@/views/attendance/components/Absence.vue";
import {List} from "@element-plus/icons-vue";
import {json} from "node:stream/consumers";
import CommonUtil from "@/utils/CommonUtil";

const props = defineProps<{
  viewModel: string;
}>();

const emit = defineEmits(['update:viewModel'])

const loading = ref<boolean>(false)
const calendar = ref<CalendarInstance | null>(null)
const $router = useRouter()
const _date = ref(new Date())
const monthData = ref<{ [key: string]: any }>({})
const attendanceByDate = ref<Map<string, {
  attendanceId: string,
  absence: any
}>>(new Map())

const absenceByDate = ref<{
  myDate: string,
  replace: any
}[]>([])

const absenceByDate1 = ref<{
  myDate: string,
  replace: any
}[]>([])

const absenceDialogVisible = ref<boolean>(false)

const selectDate = (val: CalendarDateType) => {
  if (!calendar.value) return
  calendar.value.selectDate(val)
  getData(_date.value)
  getDate()
}

function getLastDayOfMonth(date: Date) {
  // 创建一个新的 Date 对象，避免修改原始 date
  const lastDay = new Date(date);
  // 将月份加1（因为月份从0开始），并将日期设置为0，这会自动将日期设置为上一个月的最后一日
  lastDay.setMonth(lastDay.getMonth() + 1, 0);
  return lastDay;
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

// const isRepair = (data: any) => {
//   listMyAttendance(data).then((res)=>{
//     let creatTime = res.data.creatTime.slice(0, 10);
//     let data = res.data
//     console.log('ssdasd'+creatTime+'sdsdad'+data)
//     return
//   })
// }

const isAttendance = (data: any) => {
  const val = attendanceByDate.value.get(data.day)
  return (!!val) && (!!val.attendanceId);
}

const getAbsence = (data: any) => {

  const val = attendanceByDate.value.get(data.day)
  return val ? val.absence : null;
}

interface User {
  userId: string;
  username: string;
  realName: string;
  deptId: string;
}

interface Project {
  projectSerial: string;
  invest: number;
  projectId: string;
  projectDivisionName: string;
}


// AttendanceItem interface represents the structure of an attendance record.
interface AttendanceItem {
  attendanceId: string;
  absence?: null | string; // Optional field, can be null or string
  appendix?: null | string[]; // Optional field, can be null or array of strings
  createdTime: string; // ISO 8601 datetime string
  date: string; // Date string in YYYY-MM-DD format
  modules: string[];
  projects: Project[];
  time: string; // Time string in HH:MM:SS format
  user: User;
  updateTime:string
}


function isReplace(data: any) {
  let aaa = absenceByDate.value.find((item: any) => item.myDate == data.day)?.replace
  if (aaa == undefined) {
    return false;
  }
  return !aaa;
}
function isUpdateTime(data: any):boolean {
  let aaa = absenceByDate1.value.find((item: any) => item.myDate == data.day)?.replace
  if (aaa == undefined) {
    return false;
  }
  return !aaa;
}


// function formatDate(date:any) {
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以需要加1，并确保两位数
//   const day = String(date.getDate()).padStart(2, '0'); // 确保两位数
//   return `${year}-${month}-${day}`;
// }



async function getAbsences(data: any) {
  try {
    listMyAttendance(data).then((res) => {
      if (res.code === 200) {
        absenceByDate.value =[];
        absenceByDate1.value =[];
        res.page.list.forEach((item: AttendanceItem) => {
          // 创建 Date 对象并打印原始和 ISO 格式的日期时间
          const createdTime = new Date(item.createdTime);
          // 提取年、月、日以构建正确的本地日期字符串
          const year = createdTime.getFullYear();
          const month = String(createdTime.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以需要加1，并确保两位数
          const day = String(createdTime.getDate()).padStart(2, '0'); // 确保两位数
          const createdDate = `${year}-${month}-${day}`;

          const updateTime = new Date(item.updateTime);
          const year1 = updateTime.getFullYear();
          const month1 = String(updateTime.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以需要加1，并确保两位数
          const day1 = String(updateTime.getDate()).padStart(2, '0'); // 确保两位数
          const updateDate = `${year1}-${month1}-${day1}`;

          console.log('date'+item.date);
          console.log('updateTime'+updateDate);
          console.log('createdTime'+createdDate);
          const isEqual = item.date === createdDate;
          const isEqualUpdateTime = item.date=== updateDate ;

          if (new Date(item.date) > new Date(data.extra[0].value1) && new Date(item.date) < new Date(data.extra[0].value2)) {
            absenceByDate.value.push({
              myDate: item.date,
              replace: isEqual
            });
          }

          if (new Date(item.date) > new Date(data.extra[0].value1) && new Date(item.date) < new Date(data.extra[0].value2)) {
            absenceByDate1.value.push({
              myDate: item.date,
              replace: isEqualUpdateTime
            });
          }

        });

        console.log("absenceByDate1__"+JSON.stringify(absenceByDate1.value));
        console.log("absenceByDate  __"+JSON.stringify(absenceByDate.value));
      } else {
        console.error('Failed to fetch attendance data with code:', res.code);
      }
    }).catch((error) => {
      console.error('Error fetching attendance data:', error);
    });

  } catch (error) {
    console.error('Error fetching attendance data:', error);
  }
}

function handleClick(data: any) {
  if (isAttendance(data)) {
    ElMessageBox.confirm('即将跳转打卡详情界面?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      $router.push({
        path: `/home/attendance/detail/${attendanceByDate.value.get(data.day)?.attendanceId}`,
        query: {
          field: AttendanceField.MINE
        }
      })
    })
  } else if (isToday(data) && isCurrentMonth(data)) {
    ElMessageBox.confirm('即将返回打卡界面?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      $router.push({
        path: `/home/clock`,
      })
    })
  } else if (isCurrentMonth(data) && isBefore(data) && !isAttendance(data)) {
    ElMessageBox.confirm('即将跳转补卡界面?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      $router.push({
        path: `/home/clock/replace`,
        query: {
          date: data.date.getTime()
        }
      })
    })
  } else if (isCurrentMonth(data) && (getStatusStyle(data) === DateConstants.DATE_WORK || getStatusStyle(data) === DateConstants.DATE_TRANSFER)) {
    absenceDialogVisible.value = true
  } else if (!isCurrentMonth(data)) {
    _date.value = data.date
    getData(data.date)
    getDate()
  }
}

function closeAbsence() {
  absenceDialogVisible.value = false
  getData(_date.value)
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
  listDateAttendance(getMonthRange(date)).then(res => {
    if (res.code === 200) {
      const dateMap = new Map();
      res.list.forEach((item: any) => {
        const date = item.date;
        const attendanceId = item.attendanceId || null;
        const absence = item.absence
        dateMap.set(date,
            {
              attendanceId: attendanceId,
              absence: absence
            })
      });
      attendanceByDate.value = dateMap
    }

    console.log("attendanceByDate.value __" + JSON.stringify(attendanceByDate.value))
  })


  let newDate1 = new Date(date);
  let newDate2 = new Date(date);

  newDate1.setMonth(newDate1.getMonth(), 1);
  newDate2 = getLastDayOfMonth(newDate1)
  queryForm.limit = newDate2.getDate();
  queryForm.extra = []
  queryForm.extra.push({
    field: "date",
    value1: `${newDate1.getFullYear()}-${(newDate1.getMonth() + 1).toString().padStart(2, '0')}-${newDate1.getDate().toString().padStart(2, '0')}`,
    value2: `${newDate2.getFullYear()}-${(newDate2.getMonth() + 1).toString().padStart(2, '0')}-${newDate2.getDate().toString().padStart(2, '0')}`
  })
  getAbsences(queryForm)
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

const queryForm = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});


const mySelectDate = ref<Date[]>([])

onMounted(() => {
  const date = new Date()
  getData(date)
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
          width: 100%;
          height: 100%;

          .prev {
            font-size: 12px;
            color: #a9a3a3 !important;
            font-weight: normal;
            background-color: #f4f3f3;
          }

          .next {
            font-size: 12px;
            color: #a9a3a3 !important;
            font-weight: normal;
            background-color: #f4f3f3;
          }

          .el-calendar-day {
            width: 100%;
            height: 100%;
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

              .tag-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
                gap: 4px; /* 设置子元素之间的间距 */
              }

              .date-text {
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