<template>
  <el-col id="content-setting-common" style="position: relative;">
    <CustomTitle title="系统配置文件设置"/>
    <SysConfig></SysConfig>
    <CustomTitle title="日期设置"/>
    <el-card>
      <el-calendar ref="calendar" v-model="_date" v-loading="loading">
        <template #header="{ date }">
          <el-row style="width: 100%; justify-content: space-between">
            <span>{{ date }}</span>
            <div style="display: flex; flex-direction: row; justify-content: right">
              <el-button-group>
                <el-tooltip v-if="isEdit" :content="`更新${_date.getFullYear()}数据`" effect="customized">
                  <el-button size="small" icon="CircleCheck" @click="submit"/>
                </el-tooltip>
                <el-tooltip v-if="isEdit" content="取消" effect="customized">
                  <el-button size="small" icon="CircleClose" @click="cancel"/>
                </el-tooltip>
                <el-tooltip v-if="!isEdit" content="获取外部数据" effect="customized">
<!--                  <el-button size="small" icon="UploadFilled" @click="getData"/>-->
                  <el-button size="small" icon="UploadFilled" @click="showUnimplementedDialog()"/>
                </el-tooltip>
                <el-button size="small" @click="selectDate('prev-month')">
                  上个月
                </el-button>
                <el-button size="small" @click="selectDate('today')">今天</el-button>
                <el-button size="small" @click="selectDate('next-month')">
                  下个月
                </el-button>
              </el-button-group>
            </div>
          </el-row>
        </template>
        <template #date-cell="{ data }">
          <p :class="{'item': true, 'today': isToday(data) && isCurrentMonth(data), 'is-selected': data.isSelected, 'otherMonth': !isCurrentMonth(data), 'later': !isBefore(data) }"
             @click="handleClick(data)">
            <!--          <el-text>-->
            <span :class="{'date-text': true}">
                        {{ data.day.split('-').slice(1).join('-') }}
                      <span>
                        {{ data.isSelected ? '✔️' : '' }}
                      </span>
          </span>
            <!--          <br>-->
            <el-row style="margin-top: 10px;">
              <el-tag v-if="!isToday(data) && isCurrentMonth(data)"
                      :color="getStatusStyle(data).color" style="margin-left: 10px;">
                <span :style="{color: getStatusStyle(data).fontColor}">{{ getStatusStyle(data).label }}</span>
              </el-tag>
              <el-tag v-if="isToday(data) && isCurrentMonth(data)" type="info"
                      style="margin-left: 10px; background-color: #ffd990">
                {{ `今日` }}
              </el-tag>
              <el-tag v-if="!isCurrentMonth(data)" type="info" style="margin-left: 10px;">
                {{ `${data.date.getMonth() + 1} 月` }}
              </el-tag>
            </el-row>
          </p>
        </template>
      </el-calendar>
      <el-dialog
          v-model="dialogVisible" align-center
          :title="`${_date.getFullYear()}-${(_date.getMonth() + 1).toString().padStart(2, '0')}-${_date.getDate().toString().padStart(2, '0')}`"
          style="width: 360px; max-height: 200px; border-radius: 20px">
        <el-form ref="formRef_update" :model="editData" label-width="80px" :rules="rules_update">
          <el-form-item label="日期类型" prop="status">
            <el-select v-model="editData.status">
              <el-option
                  v-for="item in DateStatusOptions"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="editData.status != 0 && editData.status != 1" label="简述" prop="brief">
            <el-input v-model="editData.brief"></el-input>
          </el-form-item>
          <el-row style="width: 100%; justify-content: center">
            <el-button size="small" type="primary" @click="updateDate">提交</el-button>
          </el-row>
        </el-form>
      </el-dialog>
    </el-card>
  </el-col>

</template>

<script setup lang="ts">
import CustomTitle from "@/views/components/CustomTitle.vue";
import {isBefore, isCurrentMonth, isToday} from "@/utils/CalendarUtil";
import {getCurrentInstance, onMounted, reactive, ref, watch} from "vue";
import {type CalendarDateType, type CalendarInstance, ElMessage, ElMessageBox, type FormInstance} from "element-plus";
import {getMonth, importDateByYear, updateDateByDay, updateDateByYear} from "@/api/SysDateApi";
import {DateStatusOptions} from "@/model/constants/OptionsConstants";
import DateConstants from "@/model/constants/DateConstants";
import SysConfig from "@/views/settings/components/SysConfig.vue";
import {showUnimplementedDialog} from "@/utils/AirDialog";

const props = defineProps<{
  activeTab: string;
}>();

const calendar = ref<CalendarInstance | null>(null)

const _date = ref<Date>(new Date())

const loading = ref<boolean>(false)

const isEdit = ref<boolean>(false)

const dialogVisible = ref<boolean>(false)

const monthData = ref<{ [key: string]: any }>({})

const exData = ref<Map<string, {
  time: Date,
  year: number,
  month: number,
  status: number,
  brief: string
}>>(new Map())

const editData = reactive<{
  dateId: string | null,
  time: Date,
  year: number,
  month: number,
  status: number,
  brief: string
}>({
  dateId: null,
  time: new Date(),
  year: 0,
  month: 0,
  status: 0,
  brief: ''
})

const formRef_update = ref<FormInstance | null>()

const rules_update = ref({
  status: [
    { required: true, message: '请选择日期类型', trigger: 'change' }
  ],
  brief: [
    { required: true, message: '简述不能为空', trigger: 'blur'}
  ]
});

const selectDate = (val: CalendarDateType) => {
  const current = new Date()
  const year = _date.value.getFullYear()
  if (isEdit.value &&
      ((_date.value.getMonth() == 0 && val == 'prev-month') ||
          (_date.value.getMonth() == 11 && val == 'next-month') ||
          (year != current.getFullYear() && val == 'today'))) {
    ElMessage.warning(`请先完成${year}年数据导入!`)
    return
  }
  if (!calendar.value) return
  calendar.value.selectDate(val)
  initData()
}

const getStatusStyle = (data: any): { label: string, type: string, color: string, fontColor: string } => {
  const key = `${data.date.getFullYear()}-${(data.date.getMonth() + 1).toString().padStart(2, '0')}-${data.date.getDate().toString().padStart(2, '0')}`;
  let value: any = null
  if (isEdit.value) {
    value = exData.value.get(key)
  } else {
    value = monthData.value[key]
  }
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
};

function handleClick(data: any) {
  if (!isEdit.value) {
    const key = `${data.date.getFullYear()}-${(data.date.getMonth() + 1).toString().padStart(2, '0')}-${data.date.getDate().toString().padStart(2, '0')}`;
    let value: any = monthData.value[key]
    editData.dateId = null;
    if (value) {
      Object.assign(editData, value)
    } else {
      editData.year = data.date.getFullYear()
      editData.month = data.date.getMonth()
      editData.time = data.date
      editData.status = 0
      editData.brief = ''
    }
    dialogVisible.value = true
  }
}

function getData() {
  loading.value = true
  importDateByYear(_date.value.getFullYear()).then(res => {
    if (res.code === 0) {
      const dateMap: Map<string, any> = new Map();
      Object.keys(res.type).forEach((key: string, index: number) => {
        const dateStr = key; // 日期字符串
        const _data: any = res.type[key]
        const dateObj = new Date(dateStr); // 创建 Date 对象
        const value = {
          time: dateObj,
          year: dateObj.getFullYear(),
          month: dateObj.getMonth(),
          status: _data.type,
          brief: _data.name
        }
        dateMap.set(dateStr, value)
      });
      exData.value = dateMap
    }
    isEdit.value = true
    loading.value = false
  })
}

function submit() {
  loading.value = true
  const obj: { [key: string]: any } = {};
  exData.value.forEach((value, key) => {
    obj[key] = value;
  });
  updateDateByYear(_date.value.getFullYear(), obj).then(res => {
    if (res.code === 200) {
      ElMessage.success("导入成功")
      isEdit.value = false
      initData()
    }
    loading.value = false
  })
}

function cancel() {
  initData()
  isEdit.value = false
}

function updateDate() {
  loading.value = true
  formRef_update.value?.validate((valid: boolean) => {
    if (valid) {
      updateDateByDay({dateId: editData.dateId, date: editData.time, status: editData.status, brief: editData.brief}).then(res => {
        if (res.code === 200) {
          ElMessage.success("修改成功")
          dialogVisible.value = false
        }
        loading.value = false
        initData()
      })
    }
  })
}

function initData() {
  loading.value = true
  getMonth(_date.value.getFullYear(), _date.value.getMonth()).then(res => {
    if (res.code === 200) {
      monthData.value = res.map
    }
    loading.value = false
  })
}

watch(() => editData.status, (newValue) => {
  if (editData.status == 0 || editData.status == 1) {
    editData.brief = ''
  }
})

watch(() => props.activeTab, () => {
  if (props.activeTab == 'CommonSetting') {
    initData()
  }
}, {
  immediate: true
})
</script>

<style scoped lang="scss">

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

    :deep(.el-calendar__header) {
      padding-top: 0;
      justify-content: start;

      .el-calendar__button-group {
        margin-left: 20px;
      }
    }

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

</style>