<template>
  <div class="container-performance">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/performance' }">
          <div style="font-weight: bolder; color: #41b883">绩效评估</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-form
        :inline="true"
        :model="form"
        class="form-search"
        style="display: flex; justify-content: space-between; margin-top: 12px"
    >
      <el-row style="display: inline">
        <el-form-item>
          <el-date-picker
              v-model="date_form"
              type="month"
              placeholder="选择月份"
              format="YYYY年MM月"
              date-format="MMM DD, YYYY"
              :clearable="true"
              @change="getData()"
              @clear="clearMonth()"
          />
        </el-form-item>
        <el-form-item>
          <el-select
              v-model="userId"
              placeholder="请选择用户"
              style="width: 200px"
              clearable
              filterable
          >
            <el-option
                v-for="item in userOptions"
                :key="item.userId"
                :label="`${item.realName}(${item.username})`"
                :value="item.userId"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select
              v-model="managerIds"
              placeholder="请选择审核人"
              style="width: 260px"
              clearable
              collapse-tags
              collapse-tags-tooltip
              multiple
              filterable
          >
            <el-option
                v-for="(item, index) in managerOptions"
                :key="item.userId"
                :label="`${item.realName}(${item.username})`"
                :value="item.userId"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
<!--          {{totalScores}}-->
          <el-select
              v-model="totalScores"
              placeholder="请选择绩效评价"
              style="width: 150px"
              clearable
              collapse-tags
              collapse-tags-tooltip
              multiple
              filterable
          >
            <!-- 固定选项 -->
            <el-option label="A" value="A"></el-option>
            <el-option label="B" value="B"></el-option>
            <el-option label="C" value="C"></el-option>
            <el-option label="D" value="D"></el-option>
            <el-option label="E" value="E"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select
              v-model="factorNums"
              placeholder="请选择绩效工资系数"
              style="width: 260px"
              clearable
              collapse-tags
              collapse-tags-tooltip
              multiple
              filterable
          >
<!--            <el-option label="1.5" value="1.5"></el-option>-->
            <el-option
                v-for="(item, index) in factorData"
                :key="item"
                :label="item"
                :value="item"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button
              type="primary"
              @click="getData()"
              style="width: 70px; height: 32px"
          >
            <el-icon>
              <Search/>
            </el-icon>
            <span style="margin-left: 4px">搜索</span>
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="openDialog()" style="width: 70px; height: 32px"
          >导入
          </el-button>
          <el-button style="width: 70px; height: 32px" @click="exportPerformance()">导出
          </el-button>
          <el-button v-if="selectable.length>0" style="width: 70px; height: 32px" type="danger"
                     @click="BatchDeletion()">批量删除
          </el-button>
        </el-form-item>
      </el-row>
      <el-row>
        <el-button v-if="isEdit" style="width: 70px; height: 32px" @click="saveEdit()" type="success">保存修改
        </el-button>
        <el-button v-if="isEdit" style="width: 70px; height: 32px" @click="cancelEdit()" type="warning">取消修改
        </el-button>
      </el-row>
      <el-icon size="20" @click="()=>{showIntroduce = true}">
        <Warning/>
      </el-icon>
    </el-form>


    <div id="container-table-v2" ref="v2CRef" v-if="date_form"
         style="position: relative; width: 100%; height: 0; flex: 1; margin-top: 12px; color: black">
      <div ref="tableContainer" class="table-container">
        <el-table-v2
            ref="tableRef"
            :columns="columns"
            :data="data"
            :width="size.width"
            :height="size.height"
            :header-height="headerSize.height"
            :estimated-row-height="100"
            :scrolling="true"
            :key="componentKey"
        >
        </el-table-v2>
      </div>

      <div
          class="overlay-component"
          @click="add()"
      >
        <el-icon>
          <Plus/>
        </el-icon>
      </div>
    </div>

    <el-empty v-else description="请先选择日期"
              style="display: flex; flex-direction: column; width: 100%; height: 0; flex: 1; margin-top: 20px"></el-empty>

    <el-row style="padding-top: 20px; padding-left: 20px; padding-right: 20px; justify-content: end">
      <el-pagination :current-page="form.page" :page-size="form.limit" :page-sizes="pageSizes"
                     :total="pageInfo.totalCount" size="small"
                     layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                     @size-change="handleSizeChange"/>
    </el-row>

    <el-dialog
        title="绩效评估模版导出"
        v-model="dialogVisible"
        @close="closeDialog()"
        style="width: 30%"
    >
      <div>
        <el-form
            style=" margin-top: 30px;
            display: flex;
            flex-direction: column;
            align-items: center; "
        >

          <el-form-item>
            <el-text>请使用标准绩效评估模版</el-text>
          </el-form-item>
          <el-form-item>
            <el-button @click="exportTemplate()">导出模版</el-button>
          </el-form-item>
          <el-form-item>
            <el-date-picker
                v-model="date_import"
                type="month"
                placeholder="选择月份"
                format="YYYY-MM"
                date-format="MMM DD, YYYY"
            />
          </el-form-item>

          <el-form-item>
            <el-upload
                ref="uploadRef"
                :auto-upload="false"
                :show-file-list="false"
                class="upload"
                :on-change="handleChange"
                :on-exceed="handleExceed"
                :limit="1"
                accept=".xlsx,.xls,.csv"
            >
              <el-button>上传</el-button>
            </el-upload>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>

    <el-dialog
        :title="`导入表格预览--(总计数据: ${previewTable.length})`"
        v-model="previewVisible"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        style="width: 80%; height: 80%"
    >
      <div class="scroll-container" style="height: 100%; overflow: auto;">
        <el-table :data="previewTable"
                  border
                  size="small"
                  style="width: 100%; height: 450px;">
          <el-table-column
              label="基本信息"
              align="center"
          >
            <el-table-column
                prop="username"
                label="工号"
                align="center"
            >
            </el-table-column>
            <el-table-column
                prop="realName"
                label="姓名"
                align="center"
            >
            </el-table-column>
          </el-table-column>

          <el-table-column
              label="考核过程"
              align="center"
          >
            <el-table-column
                prop="outcomes"
                label="工作成果（40分）"
                align="center"
            >
            </el-table-column>
            <el-table-column
                prop="technical"
                label="技术能力（30分）"
                align="center"
            >
            </el-table-column>
            <el-table-column
                prop="attitude"
                label="工作态度（20分）"
                align="center"
            >
            </el-table-column>
            <el-table-column
                prop="beliefs"
                label="价值观（10分）"
                align="center"
            >
            </el-table-column>
          </el-table-column>

          <el-table-column
              prop="overWork"
              label="当月加班工时（小时）"
              align="center"
          >
          </el-table-column>
          <el-table-column
              label="考核结果"
              align="center"
          >
            <el-table-column
                label="绩效得分"
                align="center"
            >
              <template v-slot:default="scope">
                {{
                  scope.row.outcomes ?? 0 + scope.row.attitude ?? 0 + scope.row.technical ?? 0 + scope.row.beliefs ?? 0
                }}
              </template>
            </el-table-column>
            <el-table-column
                prop="factor"
                label="绩效工资系数（请手动评价）"
                align="center"
            >
            </el-table-column>
            <el-table-column
                label="绩效评价"
                align="center"
            >
              <template v-slot:default="scope">
                {{ evaluateLevel(scope.row) }}
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column
              prop="brief"
              label="绩效工资系数“非1”加减说明"
              align="center"
          >
          </el-table-column>
          <el-table-column
              prop="outWork"
              label="出差天数"
              align="center"
          >
          </el-table-column>
          <el-table-column
              prop="leaveDay"
              label="事假"
              align="center"
          >
            <template v-slot:default="scope">
              {{ scope.row.leaveDay }}
            </template>
          </el-table-column>
          <el-table-column
              prop="sickLeave"
              label="病假"
              align="center"
          >
            <template v-slot:default="scope">
              {{ scope.row.sickLeave }}
            </template>
          </el-table-column>
          <el-table-column
              label="年假"
              align="center"
          >
            <template v-slot:default="scope">
              {{ scope.row.annualLeave }}
            </template>
          </el-table-column>
          <el-table-column

              label="调休"
              align="center"
          >
            <template v-slot:default="scope">
              {{ scope.row.compensatoryLeave }}
            </template>
          </el-table-column>
          <el-table-column
              label="请假天数合计"
              align="center"
          >
            <template v-slot:default="scope">
              {{
                Number(scope.row.leaveDay) + Number(scope.row.sickLeave) + Number(scope.row.annualLeave) + Number(scope.row.compensatoryLeave)
              }}
            </template>
          </el-table-column>
          <el-table-column
              prop="attendance"
              label="考勤"
              align="center"
          >
          </el-table-column>
        </el-table>
        <el-row style="margin-left: 85%; margin-top: 30px">
          <el-button @click="closePreviewDialog()">取消</el-button>
          <el-button @click="submit()">确认</el-button>
        </el-row>
      </div>
    </el-dialog>

    <el-dialog
        title="修改绩效内容"
        v-model="showDialog"
        style="width: 60%; height: 70%"
    >
      <div class="dialog-content-container" style="max-height: 350px; overflow-y: auto; border: 1px solid black;">
        <el-form
            ref="updateRef"
            :rules="formRules"
            :inline="true"
            :model="updateForm"
            style=" display: flex; justify-content: space-between; margin-top: 12px; flex-direction: column"
        >
          <el-col style="width: 100%">
            <CustomTitle title="考核过程" color="#FFC0CB"></CustomTitle>
            <el-row style="display: flex; align-content: space-between; width: 100%">
              <el-form-item
                  label="工作成果（40分）"
                  prop="outcomes"
                  label-width="50%"
                  style="width: 45%"
              >
                <el-input
                    v-model="updateForm.outcomes"
                    type="number"
                    style="width: 70%; margin-left: 10px"
                >
                </el-input>
              </el-form-item>

              <el-form-item
                  label="技术能力（30分）"
                  prop="technical"
                  label-width="50%"
                  style="width: 45%"
              >
                <el-input
                    v-model="updateForm.technical"
                    type="number"
                    style="width: 70%; margin-left: 10px"
                >
                </el-input>
              </el-form-item>

              <el-form-item
                  label="工作态度（20分）"
                  prop="attitude"
                  label-width="50%"
                  style="width: 45%"
              >
                <el-input
                    v-model="updateForm.attitude"
                    type="number"
                    style="width: 70%; margin-left: 10px"
                >
                </el-input>
              </el-form-item>

              <el-form-item
                  label="价值观（30分）"
                  prop="beliefs"
                  style="width: 45%"
                  label-width="50%"
              >
                <el-input
                    v-model="updateForm.beliefs"
                    type="number"
                    style="width: 70%; margin-left: 10px"
                >
                </el-input>
              </el-form-item>
            </el-row>
          </el-col>

          <el-col style="width: 100%">
            <CustomTitle title="考核结果" color="#FFC0CB"></CustomTitle>
            <el-form-item
                label="绩效工资系数"
                prop="factor"
                label-width="50%"
                style="width: 45%"
            >
              <el-input
                  v-model="updateForm.factor"
                  type="number"
                  style="width: 70%; margin-left: 10px"
              >
              </el-input>
            </el-form-item>

            <el-form-item
                label="绩效工资系数“非1”加减说明"
                prop="brief"
                label-width="50%"
                style="width: 45%"
            >
              <el-input
                  v-model="updateForm.brief"
                  type="textarea"
                  style="width: 100%; margin-left: 10px"
              >
              </el-input>
            </el-form-item>
          </el-col>

          <el-col style="width: 100%">
            <CustomTitle title="考勤" color="#FFC0CB"></CustomTitle>
            <el-form-item
                label="当月加班工时（小时）"
                prop="overWork"
                label-width="50%"
                style="width: 45%"
            >
              <el-input
                  v-model="updateForm.overWork"
                  type="number"
                  style="width: 70%; margin-left: 10px"
              >
              </el-input>
            </el-form-item>

            <el-form-item
                label="出差天数"
                prop="outWork"
                label-width="50%"
                style="width: 45%"
            >
              <el-input
                  v-model="updateForm.outWork"
                  type="number"
                  style="width: 70%; margin-left: 10px"
              >
              </el-input>
            </el-form-item>

            <el-form-item
                label="考勤说明"
                prop="attendance"
                label-width="50%"
                style="width: 45%"
            >
              <el-input
                  v-model="updateForm.attendance"
                  type="textarea"
                  style="width: 100%; margin-left: 10px"
              >
              </el-input>
            </el-form-item>
          </el-col>

        </el-form>
      </div>
      <el-row style="margin-left: 80%; margin-top: 10px">
        <el-button @click="showDialog = false"> 取消</el-button>
        <el-button @click="update()"> 修改</el-button>
      </el-row>
    </el-dialog>

    <el-dialog
        title="请选择添加的用户"
        v-model="addDialog"
        style="width: 30%; height: 20%"
    >
      <div style="height: 100%;width: 100%;display: flex; flex-direction: column ;align-items: center;">
        <el-select
            v-model="addForm.userId"
            placeholder="请选择用户"
            style="width: 200px"
            clearable
            filterable
        >
          <el-option
              v-for="item in userNoOptions"
              :key="item.userId"
              :label="`${item.realName}(${item.username})`"
              :value="item.userId"
          >
          </el-option>
        </el-select>
        <el-row style="width: 100%" justify="end">
          <el-button type="success" size="small" @click.capture="addConfirm()">
            确定
          </el-button>
        </el-row>
      </div>
    </el-dialog>

    <el-dialog v-model="showIntroduce" :show-close="false" style="width: 80%">
      <img src="../../assets/img/table_introduce.jpg" alt="" style="width: 100%">
    </el-dialog>
  </div>
</template>

<script setup lang="tsx">
import {computed, nextTick, onBeforeUnmount, onMounted, onUnmounted, reactive, ref, unref, watch, withKeys} from "vue";
import type {FunctionalComponent} from 'vue'
import {type Column, type InputInstance, type CheckboxValueType, type ElTable, ElTableV2} from 'element-plus'
import {
  deletePrformance, getUserNoPerformance,
  listPerformance, listPerformanceOfFactor,
  save,
  saveBatch,
  updatePerformance,
  updatePerformanceBatch
} from "@/api/PerformanceApi";
import {AttendanceField} from "@/model/enum/AttendanceField";
import {getSampleUser} from "@/api/UserApi";
import {
  buildTable_Performance_Evaluation, buildTable_Performance_Template,
  exportExcel,
  parseExcelFile, parseToArray, type TableRow
} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import {
  ElButton, ElInput, ElCheckbox, ElMessage, ElMessageBox, type FormInstance,
  genFileId,
  type UploadFile, type UploadFiles,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import CustomTitle from "@/views/components/CustomTitle.vue";
import CommonUtil from "@/utils/CommonUtil";
import {ArrowRight, Plus, Warning} from "@element-plus/icons-vue";

type InputCellProps = {
  value: string
  intermediate?: boolean
  onChange: (value: string) => void
  onBlur: () => void
  onKeydownEnter: () => void
  forwardRef: (el: InputInstance) => void
  type?: string
  autosize?: boolean
}

type CheckboxCellProps = {
  value: boolean
  intermediate?: boolean
  onChange: (value: CheckboxValueType) => void
}


class extra {
  base: string = ''
  station: string = ''
  employmentDate: string = ''
  resignationDate: string = ''
  employeeStatus: string = ''
}

class Performance {
  username: string = ''
  realName: string = ''
  outcomes: number = 0
  technical: number = 0
  attitude: number = 0
  beliefs: number = 0
  overWork: number = 0
  factor: number = 0
  brief: string = ''
  outWork: number = 0
  leaveDay: number = 0
  sickLeave: number = 0
  annualLeave: number = 0
  compensatoryLeave: number = 0
  attendance: string = ''
  extra: extra | string = {
    base: '',
    station: '',
    employmentDate: '',
    resignationDate: '',
    employeeStatus: '',
  }
}

class PerformanceFlatEntity {
  serial: number = 0
  username: string = ''
  realName: string = ''
  base: string = ''
  station: string = ''
  employmentDate: string = ''
  resignationDate: string = ''
  employeeStatus: string = ''
  overWork: number = 0
  outcomes: number = 0
  technical: number = 0
  attitude: number = 0
  beliefs: number = 0
  score: number = 0
  appraisal: string = ''
  factor: number = 0
  brief: string = ''
  outWork: number = 0
  leaveDay: number = 0
  sickLeave: number = 0
  annualLeave: number = 0
  compensatoryLeave: number = 0
  totalLeaveDays: number = 0
  attendance: string = ''
}

class AddPerformance {
  year: number | undefined = 0
  month: number | undefined = 0
  userId: string = ''
  outcomes: number = 0
  technical: number = 0
  attitude: number = 0
  beliefs: number = 0
  overWork: number = 0
  factor: number = 0
  brief: string = ''
  outWork: any = null
  attendance: string = ''
}

// const props = defineProps<{
//   active: string
// }>()

const updateRef = ref<FormInstance | null>(null);

const loading = ref<boolean>(false);

const showDialog = ref<boolean>(false);

const addDialog = ref<boolean>(false);

const selectable = ref<any[]>([]);

const isEdit = ref<boolean>(false);

const showIntroduce = ref<boolean>(false);

const formRules = ref<any>({
  'outcomes': [{required: true, message: "请输入工作成果评价", trigger: "blur"}],
  'technical': [{required: true, message: "请输入技术能力评价", trigger: "blur"}],
  'attitude': [{required: true, message: "请输入工作态度评价", trigger: "blur"}],
  'beliefs': [{required: true, message: "请输入价值观评价", trigger: "blur"}],
  'factor': [{required: true, message: "请输入绩效工资系数", trigger: "blur"}]
})

const userId = ref("");
const managerIds = ref<string[]>([])
const totalScores = ref<string[]>([])
const factorNums = ref<string[]>([])
const factorData = ref<string[]>([])
const pageSizes = ref([
  10, 20, 30, 40, 50
])

const componentKey = ref<number>(0);

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageInfo = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[],
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const userNoOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const managerOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const dialogVisible = ref(false);

const uploadRef = ref<UploadInstance>()

const v2CRef = ref<HTMLElement | null>(null)

const date_form = ref<Date | undefined>();

const date_import = ref<Date>();

const size = ref<{
  width: number,
  height: number
}>({
  width: 0,
  height: 0
})

const updateForm = reactive<Performance>({
  username: "",
  realName: '',
  outcomes: 0,
  technical: 0,
  attitude: 0,
  beliefs: 0,
  overWork: 0,
  factor: 0,
  brief: '',
  outWork: 0,
  leaveDay: 0,
  sickLeave: 0,
  annualLeave: 0,
  compensatoryLeave: 0,
  attendance: '',
  extra: {
    base: '',
    station: '',
    employmentDate: '',
    resignationDate: '',
    employeeStatus: '',
  }
})

const addForm = reactive<AddPerformance>({
  year: 0,
  month: 0,
  userId: '',
  outcomes: 0,
  technical: 0,
  attitude: 0,
  beliefs: 0,
  overWork: 0,
  factor: 0,
  brief: '',
  outWork: null,
  attendance: ''
})

const SelectionCell: FunctionalComponent<CheckboxCellProps> = ({
                                                                 value,
                                                                 intermediate = false,
                                                                 onChange,
                                                               }) => {
  return (
      <ElCheckbox
          onChange={onChange}
          modelValue={value}
          indeterminate={intermediate}
      />
  )
}

const InputCell: FunctionalComponent<InputCellProps> = ({
                                                          value,
                                                          onChange,
                                                          onBlur,
                                                          onKeydownEnter,
                                                          forwardRef,
                                                          type,
                                                          autosize
                                                        }) => {
  return (
      <ElInput
          ref={forwardRef as any}
          onInput={onChange}
          onBlur={onBlur}
          type={type}
          onKeydown={withKeys(onKeydownEnter, ['enter'])}
          modelValue={value}
          autosize={autosize}
      />
  )
}

const columns: Column<any>[] = [
  {
    key: 'username',
    dataKey: 'username',
    title: '工号',
    width: 120,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return (
          <div>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'realName',
    dataKey: 'realName',
    title: '姓名',
    width: 100,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return (
          <div>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'outcomes',
    dataKey: 'outcomes',
    title: '工作成果(40)',
    width: 100,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          if (Number(value) <= 40) {
            rowData[column.dataKey!].val = value
            rowData["score"].val = Number(rowData['outcomes'].val) + Number(rowData['attitude'].val) + Number(rowData['technical'].val) + Number(rowData['beliefs'].val)
            rowData["evaluate"].val = evaluateLevelRowData(rowData["score"].val)
            isEdit.value = true
          } else {
            ElMessage.warning("超出限制范围!")
          }
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }
      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'technical',
    dataKey: 'technical',
    title: '技术能力(30)',
    width: 100,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          if (Number(value) <= 30) {
            rowData[column.dataKey!].val = value
            rowData["score"].val = Number(rowData['outcomes'].val) + Number(rowData['attitude'].val) + Number(rowData['technical'].val) + Number(rowData['beliefs'].val)
            rowData["evaluate"].val = evaluateLevelRowData(rowData["score"].val)
            isEdit.value = true
          } else {
            ElMessage.warning("超出限制范围!")
          }
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }
      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'attitude',
    dataKey: 'attitude',
    title: '工作态度(20)',
    width: 100,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          if (Number(value) <= 20) {
            rowData[column.dataKey!].val = value
            rowData["score"].val = Number(rowData['outcomes'].val) + Number(rowData['attitude'].val) + Number(rowData['technical'].val) + Number(rowData['beliefs'].val)
            rowData["evaluate"].val = evaluateLevelRowData(rowData["score"].val)
            rowData["evaluate"].val = evaluateLevelRowData(rowData["score"].val)
            isEdit.value = true
          } else {
            ElMessage.warning("超出限制范围!")
          }
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'beliefs',
    dataKey: 'beliefs',
    title: '价值观(10)',
    width: 100,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          if (Number(value) <= 10) {
            rowData[column.dataKey!].val = value
            rowData["score"].val = Number(rowData['outcomes'].val) + Number(rowData['attitude'].val) + Number(rowData['technical'].val) + Number(rowData['beliefs'].val)
            rowData["evaluate"].val = evaluateLevelRowData(rowData["score"].val)
            isEdit.value = true
          } else {
            ElMessage.warning("超出限制范围!")
          }
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'overWork',
    dataKey: 'overWork',
    title: '当月加班工时',
    width: 150,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'score',
    dataKey: 'score',
    title: '绩效得分',
    width: 120,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return (
          <div>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'factor',
    dataKey: 'factor',
    title: '绩效工资系数',
    width: 100,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'evaluate',
    dataKey: 'evaluate',
    title: '绩效评价',
    width: 100,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return (
          <div>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'brief',
    dataKey: 'brief',
    title: '绩效工资系数"非1"加减说明',
    width: 300,
    flexGrow: 1,
    align: 'center',
    style: {
      backgroundColor: '#e2fad6',
      height: 'auto'
    },
    cellRenderer: ({rowData, column}) => {
      const showTextDialog = () => {
        ElMessageBox.prompt('', '绩效工资系数"非1"加减说明', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputType: 'textarea',
          inputValue: rowData[column.dataKey!].val || '',
          customClass: 'custom-message-box'
        }).then(({value}) => {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        }).catch(() => {
        })
      }

      return (
          <div class="table-v2-inline-editing-trigger" onClick={showTextDialog}>
            <div style="width:100%">{rowData[column.dataKey!].val}</div>
          </div>
      )
    }
  },
  {
    key: 'outWork',
    dataKey: 'outWork',
    title: '出差天数',
    width: 140,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'leaveDay',
    dataKey: 'leaveDay',
    title: '事假',
    width: 140,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'sickLeave',
    dataKey: 'sickLeave',
    title: '病假',
    width: 140,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }
      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'annualLeave',
    dataKey: 'annualLeave',
    title: '年假',
    width: 140,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'compensatoryLeave',
    dataKey: 'compensatoryLeave',
    title: '调休',
    width: 140,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        if (!isNaN(Number(value))) {
          rowData[column.dataKey!].val = value
          isEdit.value = true
        } else {
          ElMessage.error({
            message: '请输入数字！'
          })
        }
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            {rowData[column.dataKey!].val}
          </div>
      )
    }
  },
  {
    key: 'totalLeaveDays',
    dataKey: 'totalLeaveDays',
    dataKey1: 'compensatoryLeave',
    dataKey2: 'annualLeave',
    dataKey3: 'leaveDay',
    dataKey4: 'sickLeave',
    title: '请假天数合计',
    width: 100,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return (
          <div>
            {Number(rowData[column.dataKey1!].val) + Number(rowData[column.dataKey2!].val) + Number(rowData[column.dataKey3!].val) + Number(rowData[column.dataKey4!].val)}
          </div>
      )
    }
  },
  {
    key: 'attendance',
    dataKey: 'attendance',
    title: '考勤',
    width: 200,
    flexGrow: 1,
    align: 'center',
    style: {
      backgroundColor: '#edf8f8'
    },
    cellRenderer: ({rowData, column}) => {
      const onChange = (value: string) => {
        isEdit.value = true
        rowData[column.dataKey!].val = value
      }

      const onEnterEditMode = () => {
        rowData[column.dataKey!].status = true
      }

      const onExitEditMode = () => (rowData[column.dataKey!].status = false)
      const input = ref<string>('')
      const setRef = (el: any) => {
        input.value = el
        if (el) {
          el.focus?.()
        }
      }

      return rowData[column.dataKey!].status ? (
          <InputCell
              forwardRef={setRef}
              value={rowData[column.dataKey!].val}
              onChange={onChange}
              onBlur={onExitEditMode}
              onKeydownEnter={onExitEditMode}
              type="textarea"
              autosize={true}
          />
      ) : (
          <div class="table-v2-inline-editing-trigger" onClick={onEnterEditMode}>
            <span class="table-v2-inline-span">{rowData[column.dataKey!].val}</span>
          </div>
      )
    }
  },
  {
    key: '操作',
    title: '操作',
    cellRenderer: ({rowData}) => {
      const deleteById = () => {
        ElMessageBox.confirm("确定删除该项评估数据?", "提示", {
          cancelButtonText: "取消",
          confirmButtonText: "确定",
          type: "warning",
        }).then(async () => {
          const formData: string[] = [];
          formData.push(rowData.id);
          deletePrformance(formData).then((res) => {
            if (res.code == 200) {
              ElMessage.success({
                message: "删除绩效成功"
              })
              getData()
            }
          })
        })
      }
      return (
          <>
            <ElButton size="small" type="danger" onClick={deleteById}>
              删除
            </ElButton>
          </>
      )
    },
    width: 150,
    align: 'center',
  }
];

columns.unshift({
  key: 'selection',
  width: 50,
  cellRenderer: ({rowData}) => {
    const onChange = (value: CheckboxValueType) => {
      rowData.checked = value;
      if (value) {
        selectable.value.push(rowData.id);
      } else {
        selectable.value = selectable.value.filter(item => item !== rowData.id)
      }
    }
    return <SelectionCell value={rowData.checked} onChange={onChange}/>
  },

  headerCellRenderer: () => {
    const _data = unref(data)
    const onChange = (value: CheckboxValueType) => {
      let tempData: string[] = []
      data.value = _data.map((row: any) => {
        row.checked = value
        if (value) {
          tempData.push(row.id)
        } else {
          tempData = tempData.filter(item => item !== row.id)
        }
        return row
      })
      selectable.value = tempData;
    }
    const allSelected = _data.every((row) => row.checked)
    const containsChecked = _data.some((row) => row.checked)

    return (
        <SelectionCell
            value={allSelected}
            intermediate={containsChecked && !allSelected}
            onChange={onChange}
        />
    )
  },
})

const data = ref<any[]>([])

// const data = ref<any[]>(generateData(columns,5))

function openDialog() {
  dialogVisible.value = true;
}

function saveEdit() {
  CommonUtil.load(true)
  //保存修改
  let newData: any[] = IntegrateData()
  const _data = newData.filter((item: any) => {
    let flag = true
    pageInfo.list.forEach(raw => {
      if (raw.performanceId === item.performanceId && dataCheck(item, raw)) {
        flag = false
        return
      }
    })
    if (flag) {
      return item
    }
  })

  function dataCheck(val1: any, val2: any) {
    if (val1 && val2) {
      return (Number(val1.outcomes) == Number(val2.outcomes)) &&
          (Number(val1.attitude) == Number(val2.attitude)) &&
          (Number(val1.technical) == Number(val2.technical)) &&
          (Number(val1.beliefs) == Number(val2.beliefs)) &&
          (Number(val1.overWork) == Number(val2.overWork)) &&
          (Number(val1.factor) == Number(val2.factor)) &&
          (Number(val1.outWork) == Number(val2.outWork)) &&
          (Number(val1.leaveDay) == Number(val2.leaveDay)) &&
          (Number(val1.sickLeave) == Number(val2.sickLeave)) &&
          (Number(val1.annualLeave) == Number(val2.annualLeave)) &&
          (Number(val1.compensatoryLeave) == Number(val2.compensatoryLeave)) &&
          (val1.brief == val2.brief) &&
          (val1.attendance == val2.attendance)
    }
    return false
  }

  updatePerformanceBatch(_data).then((res: any) => {
    if (res.code == 200) {
      ElMessage.success({
        message: '修改成功！',
      })
      isEdit.value = false
      getData()
      componentKey.value += 1;
    }
    CommonUtil.load(false)
  })
}

function cancelEdit() {
  ElMessageBox.confirm("取消则不会保存数据，是否取消保存？", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(() => {
    isEdit.value = false
    getData()
  })
}

function BatchDeletion() {
  ElMessageBox.confirm("确定删除选中的评估数据?", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(async () => {
    const formData: string[] = [];
    selectable.value.forEach((item: any) => {
      formData.push(item);
    })
    deletePrformance(formData).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: "删除绩效成功"
        })
        selectable.value = [];
        getData()
      }
    })
  })
}

function closeDialog() {
  dialogVisible.value = false;
}

function handleCurrentChange(val: number) {
  form.page = val
  getData()
}

function handleSizeChange(val: number) {
  form.limit = val
  getData()
}

async function exportTemplate() {
  let data = buildTable_Performance_Template(
      TableConstants.TABLE_HEADER_PERFORMANCE_TEMPLATE,
  );

  exportExcel(
      TableConstants.TABLE_NAME_PERFORMANCE_TEMPLATE,
      [{
        sheet: TableConstants.TABLE_NAME_PERFORMANCE_TEMPLATE,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_PERFORMANCE_TEMPLATE.length,
        headerColor: [{
          color: "FCD5B4",
          scope: [[7, 0], [8, 7]]
        }, {
          color: "91CF50",
          scope: [[7, 8], [9, 12]]
        }, {
          color: "C5D9F1",
          scope: [[7, 12], [8, 14]]
        }, {
          color: "FFFF00",
          scope: [[8, 13], [data.tableData.length - 1, 13]]
        }, {
          color: "E6B8B7",
          scope: [[7, 15], [8, 22]]
        }],
        merges: data.merges
      }]
  )
}

const previewTable = ref<Performance[]>([]);
const previewVisible = ref<boolean>(false);

const handleChange = async (file: UploadFile, fileList: UploadFiles) => {

  if (date_import.value === undefined) {
    ElMessage.error({
      message: "请先选择日期！",
    })
  } else {
    // file 是选择的单个文件对象
    // fileList 是选择的所有文件列表
    if (file.raw) {
      // 获取原生的 File 对象
      const blob = file.raw;
      // 这里可以对 Blob 进行操作，例如上传到服务器等

      let data: any[] | undefined = undefined;
      try {
        data = parseToArray<PerformanceFlatEntity>(await blob.arrayBuffer(), PerformanceFlatEntity, 10)
        // Object.assign(previewTable.value, data)
        previewTable.value = data ? data.map((item: any) => (
            {
              username: item.username,
              realName: item.realName,
              outcomes: item.outcomes || 0,
              technical: item.technical || 0,
              attitude: item.attitude || 0,
              beliefs: item.beliefs || 0,
              overWork: item.overWork,
              factor: item.factor,
              brief: item.brief,
              outWork: item.outWork,
              leaveDay: item.leaveDay,
              sickLeave: item.sickLeave,
              annualLeave: item.annualLeave,
              compensatoryLeave: item.compensatoryLeave,
              totalLeaveDays: null,
              attendance: item.attendance,
              extra: {
                base: item.base,
                station: item.station,
                employmentDate: item.employmentDate,
                resignationDate: item.resignationDate,
                employeeStatus: item.employeeStatus
              }
            })
        ) : []
        if (previewTable.value.length) {
          previewVisible.value = true;
          closeDialog();
        }
      } catch (e) {
        ElMessage.error({
          message: "解析表格失败，请确认导入表格样式与标准模版是否相同",
        })
      }
    }
  }

}

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

function evaluateLevel(value: any) {
  let score: number = Number(value.outcomes) + Number(value.attitude) + Number(value.technical) + Number(value.beliefs);
  let evaluate: string = ''
  if (score > 95) {
    evaluate = 'A';
  } else if (score >= 90) {
    evaluate = 'B';
  } else if (score >= 80) {
    evaluate = 'C';
  } else if (score >= 70) {
    evaluate = 'D';
  } else {
    evaluate = 'E';
  }
  return evaluate;
}

function evaluateLevelRowData(value: any) {
  let evaluate: string = ''
  if (Number(value) > 95) {
    evaluate = 'A';
  } else if (Number(value) >= 90) {
    evaluate = 'B';
  } else if (Number(value) >= 80) {
    evaluate = 'C';
  } else if (Number(value) >= 70) {
    evaluate = 'D';
  } else {
    evaluate = 'E';
  }
  return evaluate;
}

function clearMonth() {
  date_form.value = undefined;
}

function closePreviewDialog() {
  previewVisible.value = false;
  previewTable.value = []
}

const currentIndex = ref<number>(-1);

function submit() {
  let newPreviewTable = previewTable.value.map(item => {
    // 使用解构赋值并重新分配除了 'realName' 之外的所有属性
    const {realName, extra, ...rest} = item;
    return {
      year: date_import.value?.getFullYear(),
      month: date_import.value?.getMonth(),
      ...rest,
      extra: JSON.stringify(extra)
    };
    /*return rest;*/
  });

  saveBatch(newPreviewTable).then((res) => {
    if (res.code == 200) {
      if (res?.error == 501) {
        ElMessage.error({
          message: "数据异常"
        })
      } else {
        ElMessage.success({
          message: "提交月度绩效成功"
        })
        closePreviewDialog();
        getData();
      }
    }
  })
}

function update() {

  updateRef.value?.validate(valid => {
    if (valid) {
      const {username, realName, ...rest} = updateForm;
      const formData = {
        performanceId: pageInfo.list[currentIndex.value].performanceId,
        year: date_form.value?.getFullYear(),
        month: date_form.value?.getMonth(),
        ...rest
      }
      updatePerformance(formData).then((res) => {
        if (res.code == 200) {
          ElMessage.success({
            message: "更新绩效成功"
          })

          showDialog.value = false;
          getData();
        }
      })
    } else {
      ElMessage.error({
        message: "信息填写有误，请修改"
      })
    }
  })

}

function add() {
  getUserNoOptions()
  addDialog.value = true
}

function addConfirm() {
  if (addForm.userId == '') {
    ElMessage.error({
      message: '请选择用户！'
    })
  } else {
    addForm.month = date_form.value?.getMonth();
    addForm.year = date_form.value?.getFullYear();
    save(addForm).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: '添加成功！'
        })
        addDialog.value = false
        addForm.userId = ''
        getData()
      }
    })
  }
}

function exportPerformance() {
  if (date_form.value == undefined) {
    ElMessage.warning("请选择月份！")
  } else {
    let exportForm: {
      page: number;
      limit: number;
      extra: any[];
    } = {
      page: 1,
      limit: 1000,
      extra: [],
    };
    exportForm.extra = [];
    if (userId.value != null && userId.value != "") {
      exportForm.extra.push({
        type: "equal",
        field: "userId",
        value: userId.value,
      });
    }
    if (managerIds.value != null && managerIds.value.length) {
      const ids = managerIds.value.filter(value => value !== '-1')
      if (ids.length) {
        exportForm.extra.push({
          type: "in",
          field: "approver",
          value: ids
        });
      }
      if (managerIds.value.find(val => val === '-1')) {
        exportForm.extra.push({
          type: "isnull",
          field: "approver"
        });
      }
    }
    if (date_form.value) {
      exportForm.extra.push({
        type: 'equal',
        field: "year",
        value: date_form.value?.getFullYear(),
      })
      exportForm.extra.push({
        type: 'equal',
        field: "month",
        value: date_form.value?.getMonth(),
      })
    }
    listPerformance(exportForm).then(res => {
      if (res.code == 200) {
        let data = buildTable_Performance_Evaluation(
            TableConstants.TABLE_HEADER_PERFORMANCE_PERFORMANCE,
            res.page.list
        );
        exportExcel(
            TableConstants.TABLE_NAME_PERFORMANCE_PERFORMANCE,
            [{
              sheet: TableConstants.TABLE_NAME_PERFORMANCE_PERFORMANCE,
              tableData: data.tableData,
              tableWidth: data.tableWidth,
              tableHeight: [null, null, null, null, null, null, null, null, null, null, { hpx: 64 }],
              headerWidth: TableConstants.TABLE_HEADER_PERFORMANCE_PERFORMANCE.length,
              headerColor: [{
                color: "FCD5B4",
                scope: [[7, 0], [9, 7]]
              }, {
                color: "91CF50",
                scope: [[8, 8], [9, 12]]
              }, {
                color: "d8e4bc",
                scope: [[10, 8], [10, 12]]
              }, {
                color: "FFFF00",
                scope: [[8, 13], [data.tableData.length - 1, 15]]
              }, {
                color: "E6B8B7",
                scope: [[8, 16], [10, 23]]
              }],
              unborder: [
                  [[1, 8], [4, 22]]
              ],
              align: {
                left: [
                    [[1, 8], [5, 22]]
                ]
              },
              merges: data.merges
            }]
        )
      }
    })
  }
}

function handleData() {
  let tempData: any[] = []
  pageInfo.list.forEach((item: any, index: number) => {
    let temp: any = {
      "id": item.performanceId,
      "editing": true,
      "parentId": null,
      "username": {"status": false, "val": item.user.username},
      "realName": {"status": false, "val": item.user.realName},
      "outcomes": {"status": false, "val": item.outcomes},
      "technical": {"status": false, "val": item.technical},
      "attitude": {"status": false, "val": item.attitude},
      "beliefs": {"status": false, "val": item.beliefs},
      "diligent": {"status": false, "val": item.diligent},
      "overWork": {"status": false, "val": item.overWork},
      "score": {"status": false, "val": item.score},
      "factor": {"status": false, "val": item.factor},
      "evaluate": {"status": false, "val": item.evaluate},
      "brief": {"status": false, "val": item.brief},
      "outWork": {"status": false, "val": item.outWork},
      "leaveDay": {"status": false, "val": item.leaveDay},
      "sickLeave": {"status": false, "val": item.sickLeave},
      "annualLeave": {"status": false, "val": item.annualLeave},
      "compensatoryLeave": {"status": false, "val": item.compensatoryLeave},
      "attendance": {"status": false, "val": item.attendance},
      "extra": {"status": false, "val": item.extra},
      "checked": false
    }
    tempData.push(temp);
  })
  data.value = tempData
}

function IntegrateData() {
  let tempData: any[] = [];
  data.value.forEach((item: any, index: number) => {
    let temp: any = {
      performanceId: item.id,
      year: date_form.value?.getFullYear(),
      month: date_form.value?.getMonth(),
      outcomes: item.outcomes.val,
      technical: item.technical.val,
      attitude: item.attitude.val,
      beliefs: item.beliefs.val,
      overWork: item.overWork.val,
      factor: item.factor.val,
      brief: item.brief.val,
      outWork: item.outWork.val,
      leaveDay: Number(item.leaveDay.val),
      sickLeave: Number(item.sickLeave.val),
      annualLeave: Number(item.annualLeave.val),
      compensatoryLeave: Number(item.compensatoryLeave.val),
      attendance: item.attendance.val
    }
    tempData.push(temp);
  })
  return tempData;
}

function getData() {
  loading.value = true;
  form.extra = [];
  if (userId.value != null && userId.value != "") {
    form.extra.push({
      type: "equal",
      field: "userId",
      value: userId.value,
    });
  }
  if (totalScores.value != null && totalScores.value.length) {
    form.extra.push({
      type: "or",
      value: [],
    });
    totalScores.value.forEach(item => {
      if(item=="A"){
        form.extra[form.extra.length - 1].value.push({
          // 处理逻辑，例如：
          type: "between",
          field: "total_score",
          value1: "96",
          value2: "100",
        });
      }
      if(item=="B"){
        form.extra[form.extra.length - 1].value.push({
          // 处理逻辑，例如：
          type: "between",
          field: "total_score",
          value1: "90",
          value2: "95",
        });
      }
      if(item=="C"){
        form.extra[form.extra.length - 1].value.push({
          // 处理逻辑，例如：
          type: "between",
          field: "total_score",
          value1: "80",
          value2: "89",
        });
      }
      if(item=="D"){
        form.extra[form.extra.length - 1].value.push({
          // 处理逻辑，例如：
          type: "between",
          field: "total_score",
          value1: "70",
          value2: "79",
        });
      }
      if(item=="E"){
        form.extra[form.extra.length - 1].value.push({
          // 处理逻辑，例如：
          type: "between",
          field: "total_score",
          value1: "0",
          value2: "69",
        });
      }
    });
  }

  if (managerIds.value != null && managerIds.value.length) {
    const ids = managerIds.value.filter(value => value !== '-1')
    if (ids.length) {
      form.extra.push({
        type: "in",
        field: "approver",
        value: ids
      });
    }
    if (managerIds.value.find(val => val === '-1')) {
      form.extra.push({
        type: "isnull",
        field: "approver"
      });
    }
  }
  if (factorNums.value != null && factorNums.value.length) {
    form.extra.push({
      type: "or",
      value: [],
    });

    factorNums.value.forEach(item => {
      form.extra[form.extra.length - 1].value.push({
        type: "between",
        field: "factor",
        value1: item-0.0001,
        value2: item+0.0001,
      })

    })

      // form.extra.push({
      //   type: "in",
      //   field: "factor",
      //   value: factorNums.value
      // });

  }
  if (date_form.value != undefined || date_form.value != null) {
    form.extra.push({
      type: 'equal',
      field: "year",
      value: date_form.value?.getFullYear(),
    })
    form.extra.push({
      type: 'equal',
      field: "month",
      value: date_form.value?.getMonth(),
    })
  }

  if (date_form.value == undefined) {
    ElMessage.info({
      message: "请先选择月份"
    })
    loading.value = true;
    pageInfo.list = [];
  } else {
    listPerformance(form).then(res => {
      if (res.code == 200) {
        pageInfo.currPage = res.page.currPage;
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.list = res.page.list;
        managerOptions.value = res.approver || []

        // // 提取factor并去重
        // const factors = res.page.list.map(item => item.factor);
        // factorData.value = Array.from(new Set(factors));
        handleData()
      }
    })

    listPerformanceOfFactor(date_form.value?.getFullYear(),date_form.value?.getMonth()).then(res=>{
      // factorData.value = Array.from(new Set(res));
      factorData.value = res.list

    })

    loading.value = false;
  }
}

function getUserOptions() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [0, 1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  })
}

function getUserNoOptions() {
  getUserNoPerformance({
    extra: [
      {
        type: 'equal',
        field: "month",
        value: date_form.value?.getMonth(),
      },
      {
        type: 'equal',
        field: "year",
        value: date_form.value?.getFullYear(),
      }
    ]
  }).then((res) => {
    if (res.code === 200) {
      userNoOptions.value = res.list;
    }
  })
}

const headerSize = reactive<{
  height: number
}>({
  height: 0,
})
// 计算 headerSize 的逻辑
const userSelect = reactive<{
  width: string
}>({
  width: ""
})
const ReviewerSize = reactive<{
  width: string
}>({
  width: ""
})

let isShow = ref<boolean>(false)

const tableRef = ref<InstanceType<typeof ElTableV2> | null>(null);
const tableContainer = ref<HTMLElement | null>(null);

const getSize = () => {
  if (v2CRef.value) {
    console.log("getSize v2CRef offsetWidth" + v2CRef.value.offsetWidth)
    console.log("getSize v2CRef offsetWidth" + v2CRef.value.offsetHeight)
    size.value.width = v2CRef.value.offsetWidth
    size.value.height = v2CRef.value.offsetHeight

    // 检查窗口高度是否小于某个阈值，并据此调整 headerSize
    const thresholdHeight = 1300; // 阈值高度，可以根据需要调整
    if (window.innerWidth < thresholdHeight) {
      headerSize.height = 160; // 当窗口高度小于阈值时，设置 headerSize 为 160
      userSelect.width = "100px"
      ReviewerSize.width = "100px"
      isShow.value = true
    } else {
      headerSize.height = 60; // 否则，保持默认的 headerSize
      userSelect.width = "200px"
      ReviewerSize.width = "200px"
      isShow.value = false
    }

    // // 强制让 Vue 更新表格尺寸
    // nextTick(() => {
    //   if (tableRef.value) {
    //     console.log("doLayout__"+tableRef.value)
    //     tableRef.value.updateLayout()
    //   }
    // });

    // if (tableContainer.value) {
    //   size.value = {
    //     width: tableContainer.value.offsetWidth,
    //     height: tableContainer.value.offsetHeight,
    //   };
    // }
  }
};

watch(() => updateForm.factor, () => {
  if (updateForm.factor) {
    formRules.value = {
      'outcomes': [{required: true, message: "请输入工作成果评分", trigger: "blur"}],
      'attitude': [{required: true, message: "请输入工作态度评分", trigger: "blur"}],
      'technical': [{required: true, message: "请输入技术能力评分", trigger: "blur"}],
      'beliefs': [{required: true, message: "请输入价值观评分", trigger: "blur"}],
      'factor': [{required: true, message: "请输入绩效工资系数", trigger: "blur"}],
      'brief': [{
        required: Number(updateForm.factor) !== 1,
        message: "请输入绩效工资系数“非1”加减说明",
        trigger: "blur"
      }]
    }
  }
})

// watch(() => props.active, () => {
//   if (props.active === 'performance') {
//     date_form.value = new Date()
//     if (date_form.value) {
//       getData()
//     }
//   }
// }, {
//   immediate: true
// })

watch(
    () => v2CRef.value, (newVal) => {
      getSize()
    }, {
      deep: true,
      immediate: true
    }
);

onMounted(() => {
  window.addEventListener('resize', getSize);
  date_form.value = new Date()
  getData()
  getUserOptions()
})

onUnmounted(() => {
  window.removeEventListener('resize', getSize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', getSize);
});
</script>

<style scoped lang="scss">

.container-performance {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding-left: 12px;
  padding-right: 12px;
  padding-bottom: 12px;

  :deep(.table-v2-inline-editing-trigger) {
    border: 1px transparent dotted;
    padding: 4px;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    .table-v2-inline-span {
      font-size: 13px;
      width: 100%;
      height: 100%;
      text-align: start;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }


  .overlay-component {
    position: absolute;
    bottom: -18px; /* 紧贴表格底部的距离，视情况调整 */
    left: 50%; /* 水平居中 */
    transform: translateX(-50%); /* 调整至完全居中 */
    z-index: 10;
    border: 2px solid #afafaf; /* 蓝色边框 */
    background-color: rgba(255, 255, 255, 0.9);
    width: 60px; /* 方型按钮的宽度 */
    height: 18px; /* 方型按钮的高度 */
    border-radius: 4px; /* 方形 */
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    opacity: 0.5; /* 初始半透明 */
    transition: opacity 0.3s ease; /* 平滑过渡效果 */
  }

  .overlay-component:hover {
    border-color: #44fbf1;
    opacity: 1; /* 悬停时完全不透明 */
  }

  :deep(.table-v2-inline-editing-trigger:hover) {
    border-color: #1fffda;
    border-width: 1px;
    border-style: solid;
  }

  .content-fixed {
    width: 100%;
    padding-top: 12px;
    background-color: #ffffff;

    .text-title {
      font-size: 16px;
      font-weight: bolder;
      color: #000000;
      text-align: start;
      width: 100%;

      .text-content {
        font-size: 15px;
        margin-left: 5px;
        font-weight: bold;
        text-align: start;
      }
    }
  }
}

:deep(.custom-message-box) {
  max-width: 600px;
  word-break: break-all;

  .el-message-box__content {
    max-height: 400px;
    overflow-y: auto;
  }
}
</style>