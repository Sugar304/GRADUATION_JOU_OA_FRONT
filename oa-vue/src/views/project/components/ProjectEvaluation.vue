<template>
  <div v-if="evaluationId && evaluationId.length" class="content-evaluation">
    <el-card style="width:100%;">
      <el-row style="width:100%; justify-content: space-between;align-items: center;">
        <el-row style="width: 100%; display: flex; align-items: center; justify-content: center">
          <div >技术评估-工作量统计</div>
          <el-select
              v-model="mode"
              placeholder="选择评估视图"
              @change="handleSelectChange"
              style="flex: 1; margin-left: 10px; "
          >
            <el-option
                v-for="(item, index) in viewOptions"
                :key="item"
                :label="item"
                :value="item"
                :disabled="getModeEnable(index)"
            ></el-option>
          </el-select>
          <el-button type="success" size="small" style="flex: 0.5; margin-left: 20px" @click="exportTable">导出表格</el-button>
          <el-upload
              v-if="mode === '文件视图'"
              ref="uploadRef"
              :show-file-list="false"
              :auto-upload="false"
              class="upload"
              :before-upload="beforeUpload"
              :on-change="handleChange"
              :on-exceed="handleExceed"
              :limit="1"
              style="flex: 1"
          >
            <el-button type="primary" size="small" style="margin-left: 10px; width: 90%">上传评估文件</el-button>
          </el-upload>
          <div style="flex: 4; display: flex; flex-direction:row; justify-content: end">
            <el-select
                v-model="versionId"
                :filterable="true"
                placeholder="请选择版本"
                @change="handleVersionChange"
                style="width: 50%"
            >
              <el-option
                  v-for="(item, index) in versionOptions"
                  :key="item.fileId"
                  :label="item.fileName"
                  :value="item.fileId"
                  style="width: 365px; display: flex; justify-content: space-between; align-items: center;"
              >
                <!-- Tooltip 左边占 50% -->
                <el-tooltip
                    effect="dark"
                    :content="item.fileName"
                    placement="left-start"
                    style="flex: 1; display: flex; justify-content: flex-start;"
                >
                  <el-text style="width: 50%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    {{ item.fileName }}
                  </el-text>
                </el-tooltip>
                <!-- Span 右边占 50% -->
                <span
                    style="flex: 1; text-align: right; color: var(--el-text-color-secondary); font-size: 13px; margin-left: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"
                >
                {{ item.createdUser }} {{ item.createdTime }}
              </span>
              </el-option>
            </el-select>
          </div>
          <el-button style="flex: 0.5; margin-left: 10px" type="danger" size="small" @click="deleteCurrentEvaluation">删除</el-button>
        </el-row>
        <div v-if="mode === '列表视图'" style="display:flex; flex-direction: row; gap:30px">
          <div>
            <el-tag type="primary" style="width: 120px;margin-right: 10px">平台工作量（人月）</el-tag>
            <span>0.00</span>
          </div>
          <div>
            <el-tag type="primary" style="width: 120px;margin-right: 10px">项目工作量（人月）</el-tag>
            <span>0.00</span>
          </div>
          <div>
            <el-tag type="primary" style="width: 120px;margin-right: 10px">合计（人月）</el-tag>
            <!--            <span>{{ totalTime }}</span>-->
          </div>
        </div>
      </el-row>
    </el-card>

    <EleTable :file-id="evaluationFileId" style="width: 100%; height: 90%"></EleTable>

  </div>
  <div v-else class="content-evaluation">
    <el-card style="width:100%;">
      <el-row style="width:100%; justify-content: space-between;align-items: center;">
        <el-row>
          <div>技术评估-工作量统计</div>
        </el-row>
        当前项目未评估
      </el-row>
    </el-card>
    <el-row style="width: 100%; justify-content: center; margin-top: 40px">
<!--      <el-upload-->
<!--          ref="uploadRef"-->
<!--          :show-file-list="false"-->
<!--          :auto-upload="false"-->
<!--          class="upload"-->
<!--          :before-upload="beforeUpload"-->
<!--          :on-change="handleChange"-->
<!--          :on-exceed="handleExceed"-->
<!--          :limit="1"-->
<!--      >-->
<!--        <el-button type="primary">导入评估文件</el-button>-->

<!--      </el-upload>-->

  </el-row>

  </div>
</template>

<script setup lang="ts">
import {computed, nextTick, onMounted, onUnmounted, reactive, ref, watch} from "vue";
import TableConstants from "@/model/constants/TableConstants";
import * as XLSX from "xlsx";
import {deleteEvaluation, evaluateExcel, getEvaluation, uploadFileInChunks,setEvaluationUrl,getEvaluationUrl} from "@/api/ProjectApi";
import {download} from "@/api/FileApi";
import {parseExcelFile, type TableRow} from "@/utils/ExcelUtil";
import {
  ElMessage,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import EleTable from "@/views/components/EleTable.vue";
import CommonUtil from "@/utils/CommonUtil";
import {strict} from "node:assert";

interface attribute {
  prop: string;
  value: string;
  key: string;
}

interface tableItem {
  fieldName: string;
  attribute: attribute[]
}

const props = defineProps<{
  divisionId: string;
  divisionStatus: number;
  evaluationId: string | null;
  activeTab: string;
}>();

const emit = defineEmits(['getData'])

const uploadRef = ref<UploadInstance | null>(null)
const uploadDocument = ref<UploadFile | undefined>()
const loading = ref(false)
const mode = ref<string | null>(null)

const evaluation = reactive<{
  evaluationId: string | null
  tableId: string | null
  fileId: string | null
}>({
  evaluationId: null,
  tableId: null,
  fileId: null
});

const viewOptions = ref<string[]
>(['列表视图', '文件视图']);

const evaluationFileId = ref<string>('')

const versionId = ref<string>('')

const versionOptions = ref<{
  evaluationId: string,
  tableId: string,
  fileId: string,
  fileName: string,
  createdTime: string,
  createdUser: string,
  flag: boolean
}[]>([]);

const getModeEnable = (index: number) => {
  if (!evaluation) {
    return false
  }
  if (index === 0) {
    return !evaluation.tableId
  } else if (index === 1) {
    return !evaluation.fileId
  }
}


function exportTable() {
  // let tableHeader = JSON.parse(JSON.stringify(TableConstants.TABLE_HEADER_PROJECT_Evaluation));
  // tableFields.value.forEach(item => {
  //   tableHeader[0].push(item.key)
  // })
  // let data = buildTable_Evaluation(tableHeader, tableData.value, tableFields.value)
  // exportExcel(
  //     TableConstants.TABLE_NAME_PROJECT_Evaluation,
  //     data.tableData,
  //     tableHeader.length,
  //     data.tableWidth,
  //     "D3D3D3",
  //     data.merges,
  //     data.operationLine
  // );
  if (mode.value === '文件视图' && evaluation.fileId) {
    download(evaluation.fileId)
  }
}




const beforeUpload = (file: any) => {
  const isExcel = (file.type === 'application/vnd.ms-excel' ||
      file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const isLt100M = ((file.size / 1024 / 1024) < 50);
  if (!isExcel) {
    ElMessage.error('只允许上传Excel文件!');
  }
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 50MB!');
  }
  return isExcel && isLt100M;
};

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

const handleChange = (file: UploadFile, fileList: any) => {
  if (!beforeUpload(file.raw)) {
    return
  }
  uploadDocument.value = file
  uploadEvaluation()
};

function handleSelectChange(value: any) {
  if (value == '列表视图') {

  } else if (value == '文件视图') {
    getData()
  }
}

function handleVersionChange(fileId: string){
  evaluationFileId.value = fileId;
}

function deleteCurrentEvaluation(){
  let evaluationId = versionOptions.value.find((item => item.fileId === evaluationFileId.value))?.evaluationId;

  deleteEvaluation(evaluationId).then((res)=>{
    if (res.code === 200) {
      ElMessage.success('删除成功')
      emit('getData')
      //返回最新的evaluationId
      getData();
    }
  })
}

function getData() {
  if (!props.evaluationId || props.evaluationId.trim() === '') {

  } else {
    loading.value = true
    getEvaluation(props.divisionId).then((res) => {
      if (res.code == 200) {
        versionOptions.value = []
        res.evaluation.forEach((evaluationItem: any) => {
          if (evaluationItem.flag == true) {
            evaluation.fileId = evaluationItem.fileId;
            evaluation.tableId = evaluationItem.tableId;
            versionId.value = evaluationItem.fileId;
          }
          let templateItem = {
            evaluationId: evaluationItem.evaluationId,
            tableId: evaluationItem.tableId,
            fileId: evaluationItem.fileId,
            fileName: evaluationItem.fileName,
            createdTime: CommonUtil.formatUTCDateString(CommonUtil.formatDate(new Date(evaluationItem.createdTime))),
            createdUser: evaluationItem.createdUser.realName,
            flag: evaluationItem.flag,
          }
          versionOptions.value.push(templateItem)

        })

        if (evaluation.fileId && evaluation.fileId.trim() !== '') {
          mode.value = getModeEnable(0) ? (getModeEnable(1) ? null : '文件视图') : '列表视图'
          if (evaluation.fileId && evaluation.fileId.trim() !== '') {
            evaluationFileId.value = evaluation.fileId;
          }
          loading.value = false
        }
      }
    })
  }
}

async function uploadEvaluation() {
  if (uploadDocument.value) {
    CommonUtil.load(true, true);
    let item = uploadDocument.value
    let uploadFileId: string = '';

    let res = await uploadFileInChunks(item.raw as UploadRawFile, props.divisionId)
    res.forEach((itemChunk, index) => {
      if (!itemChunk) {
        ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
        CommonUtil.load(false)
      }
      if (itemChunk?.fileId != null) {
        uploadFileId = itemChunk.fileId;
      }
    })

    let submitForm = {
      divisionId: props.divisionId,
      fileId: uploadFileId
    }
    evaluateExcel(submitForm).then(res => {
      if (res.code === 200) {
        emit('getData')
      }
    })
    uploadDocument.value = undefined;
    CommonUtil.load(false)
  }
}
const STORAGE_KEY = `docUrl_${props.divisionId}`;
// const saveToLocalStorage = () => {
//   try {
//     const data = {
//       url: currentFeishuUrl.value,
//       hasUrl: hasUrl.value
//     };
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
//     console.log('liyy')
//   } catch (e) {
//     console.error('本地存储失败:', e);
//   }
// };
// const loadFromLocalStorage = () => {
//   try {
//     const savedData = localStorage.getItem(STORAGE_KEY);
//     if (savedData) {
//       const parsedData = JSON.parse(savedData);
//       if (parsedData.url) {
//         currentFeishuUrl.value = parsedData.url;
//         hasUrl.value = true;
//       }
//       return true;
//     }
//   } catch (e) {
//     console.error('读取本地存储失败:', e);
//   }
//   return false;
// };
watch([() => props.activeTab, () => props.evaluationId], () => {
  if (props.activeTab == 'evaluation') {
    getData()
  }
}, {
  immediate: true
})


</script>
<style scoped lang="scss">
.content-evaluation {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.doc-manager-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.header {
  background: #3370ff;
  color: white;
  padding: 25px 30px;
  display: flex;
  align-items: center;
}

.header-icon {
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 15px;
}

.header h1 {
  font-weight: 600;
  font-size: 22px;
  margin: 0;
}



</style>