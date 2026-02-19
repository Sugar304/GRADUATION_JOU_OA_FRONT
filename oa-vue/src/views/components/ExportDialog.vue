<template>
  <el-dialog
      title="数据导出"
      :model-value="dialogVisible"
      @close="close()"
      style="width: 30%"
  >
    <div>
      <el-form
          style="
          margin-top: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
        "
      >
        <el-form-item label="导出模板">
          <el-select v-model="table" value-key="index" style="width: 200px">
            <el-option
                v-for="(item) in tableOptions"
                :key="item.index"
                :label="item.label"
                :value="item"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="table && table.timeOptions == 2">
          <el-form-item label="年份">
            <el-date-picker
                v-model="yearSelected"
                type="year"
                placeholder="选择年份"
                style="width: 200px; margin-left: 27px"
            />
          </el-form-item>
        </el-form-item>
        <el-form-item v-if="table && table.timeOptions == 3">
          <el-form-item label="月份">
            <el-date-picker
                v-model="monthSelected"
                type="month"
                placeholder="选择月份"
                style="width: 200px; margin-left: 27px"
            />
          </el-form-item>
        </el-form-item>
        <el-form-item v-if="table && table.timeOptions == -1">
          <el-form-item label="文件类型">
            <el-select v-model="fileTypeSelected" style="width: 200px">
              <el-option
                  v-for="(item, index) in fileTypeOptions"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div style="margin-top: 50px">
        <el-button @click="close()">取消</el-button>
        <el-button type="primary" @click="submit()">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref, watch} from "vue";
import TableConstants from "@/model/constants/TableConstants";
import {exportExcel, buildTable_TMPManPower, buildTable_OAManPower, buildTableFromArray} from "@/utils/ExcelUtil";
import {ElMessage} from "element-plus";
import {listUserInvestRatio} from "@/api/AttendanceApi"
import {listWorkload} from "@/api/ProjectApi"
import {saveAs} from 'file-saver';
import JSZip from "jszip";
import Constants from "@/model/constants/Constants";
import {isAfterMonth} from "@/utils/CalendarUtil";
import {listExWorkload} from "@/api/ExTmProjectApi";
import {countWorkDays} from "@/api/SysDateApi";

const props = defineProps<{
  tableOptions: {
    index: number;
    label: string;
    timeOptions: number;
  }[];
  dialogVisible: boolean;
}>();

const emit = defineEmits(["close", "exportDaily"]);

const table = ref<{
  index: number;
  label: string;
  timeOptions: number;
} | null>(null);
const yearSelected = ref(new Date());
const monthSelected = ref(new Date());
const fileTypeSelected = ref<number | null>(null)
const fileTypeOptions = ref<{
  label: string;
  value: number;
}[]>([])

function close() {
  emit("close");
}

async function submit() {
  if (table.value?.index == 1) {
    emit("exportDaily")
    emit("close")
  } else if (table.value?.index == 2) {
    if (yearSelected.value) {
      await exportManPower();
      emit("close");
    } else {
      ElMessage.warning({
        message: "请选择导出年份",
      });
    }
  } else if (table.value?.index == 3) {
    if (fileTypeSelected.value === -1) {
      const now = new Date();
      const zip = new JSZip();
      const d_history = zip.folder('history')
      const data = await exportInvestment()
      const workday = await getWeekDayRatio()
      const cfg = {
        date: `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${(now.getDate() - 1).toString().padStart(2, '0')}`,
        workday: workday,
        ...data
      }
      zip.file(`config.json`, JSON.stringify(cfg))

      const date = new Date(Constants.__start)
      while (isAfterMonth(date, now)) {
        const month = date.getMonth()
        const data = await getUserInvestMonth(date)
        const d_date = d_history?.folder(`${date.getFullYear()}${(month + 1).toString().padStart(2, '0')}`)
        d_date?.file(`raw_oa_${date.getFullYear()}${(month + 1).toString().padStart(2, '0')}.json`, JSON.stringify(data))
        date.setMonth(month + 1)
      }
      const content = await zip.generateAsync({type: 'blob'});
      saveAs(content, 'offline.cfg')
    } else if (fileTypeSelected.value === 1) {

    }
    emit("close");
  }
}

// async function exportManPower() {
//   let data = await buildTable_OAManPower(
//       TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT,
//       yearSelected.value
//   );
//   exportExcel(
//       TableConstants.TABLE_NAME_PROJECT_MANPOWER_SPLIT,
//       [{
//         sheet: TableConstants.SHEET_NAME_PROJECT_MANPOWER_SPLIT_RAW,
//         tableData: data[0].tableData,
//         tableWidth: data[0].tableWidth,
//         headerWidth: TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT.length,
//         headerColor: [{
//           color: "FFFF00",
//           scope: [[0, 0], [0, 18]]
//         }],
//         merges: data[0].merges,
//         operationLine: {bg: 'FFE4E1', scope: data[0].operationLine}
//       },
//         {
//           sheet: TableConstants.SHEET_NAME_PROJECT_MANPOWER_SPLIT_VISUAL,
//           tableData: data[1].tableData,
//           tableWidth: data[1].tableWidth,
//           headerWidth: TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT.length,
//           headerColor: [{
//             color: "FFFF00",
//             scope: [[0, 0], [0, 18]]
//           }],
//           merges: data[1].merges,
//           operationLine: {bg: 'FFE4E1', scope: data[1].operationLine}
//         }]
//   );
// }
async function exportManPower() {
  // 使用修改后的表头调用函数
  let data = await buildTable_OAManPower(
      TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT, // 使用修改后的表头
      yearSelected.value
  );
  exportExcel(
      TableConstants.TABLE_NAME_PROJECT_MANPOWER_SPLIT,
      [{
        sheet: TableConstants.SHEET_NAME_PROJECT_MANPOWER_SPLIT_RAW,
        tableData: data[0].tableData,
        tableWidth: data[0].tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT.length ,
        headerColor: [{
          color: "FFFF00",
          scope: [[0, 0], [0, 20]]
        }],
        merges: data[0].merges,
        operationLine: {bg: 'FFE4E1', scope: data[0].operationLine}
      },
        {
          sheet: TableConstants.SHEET_NAME_PROJECT_MANPOWER_SPLIT_VISUAL,
          tableData: data[1].tableData,
          tableWidth: data[1].tableWidth,
          headerWidth: TableConstants.TABLE_HEADER_PROJECT_MANPOWER_SPLIT.length ,
          headerColor: [{
            color: "FFFF00",
            scope: [[0, 0], [0, 20]]
          }],
          merges: data[1].merges,
          operationLine: {bg: 'FFE4E1', scope: data[1].operationLine}
        }]
  );
}

async function getWeekDayRatio() {
  const date = new Date();
  const start = new Date(date.getFullYear(), date.getMonth(), 1)
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const res = await countWorkDays([start, end])
  const res_ = await countWorkDays([start, date])
  return res_.count / res.count
}

async function exportInvestment() {
  const res = await listWorkload({})
  const res_ = await listExWorkload({})
  return {
    data_oa: res.list,
    data_tmp: res_.list,
  }
}

async function getUserInvestMonth(date: Date) {
  const extra = []
  const year = date.getFullYear()
  const month = date.getMonth()
  extra.push({
    type: 'between',
    field: 'createdTime',
    value1: new Date(year, month),
    value2: new Date(year, month + 1, 1, 0, 0, 0, -1),
  })
  const res = await listUserInvestRatio({
    extra: extra
  })
  if (res.code == 200) {
    return res.map
  }
}

watch(() => table.value, () => {
  if (table.value && table.value.index == 3) {
    fileTypeOptions.value = [{label: 'offline配置文件', value: -1}, {label: 'Excel', value: 1}]
    fileTypeSelected.value = -1
  }
  if (table.value && table.value.index == 4) {
    fileTypeSelected.value = -1
  }
})

onBeforeUnmount(() => {
  close();
});
</script>

<style scoped lang="scss"></style>
