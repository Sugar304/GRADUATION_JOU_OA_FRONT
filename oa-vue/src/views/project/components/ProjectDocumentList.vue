<!--项目模块-项目管理-项目文档-->
<template>
  <el-col class="content">
    <!-- 当 showDetail 为 false 时显示列表视图 -->
    <template v-if="!showDetail">
      <!-- 新增的文档类型统计卡片 -->
      <el-card style="margin-bottom: 5px">
        <div style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">
          文档统计
          <span style="margin-left: 8px; color: #007bff; font-weight: bold;">
            ({{ pageInfo.totalCount }})
          </span>
        </div>
        <el-row style="width: 100%; justify-content: space-between; flex-wrap: wrap; color:#0E87F7;">
          <el-col
              v-for="type in documentTypeOptions"
              :key="type.id"
              :span="3"
              style="text-align: center;"
          >
            <div style="font-size: 24px; font-weight: bold; color: #303133;">
              {{ getTypeCount(type.id) }}
            </div>
            <div style="font-size: 14px; color: #909399; margin-top: 5px;">
              {{ type.serial }}
            </div>
          </el-col>
        </el-row>
      </el-card>

      <!-- 原有的主要内容卡片 -->
      <el-card>

        <el-row style="width: 100%; justify-content: space-between; margin-bottom: 10px;">
          <!-- 左侧搜索框 -->
          <el-input
              v-model="searchTitle"
              placeholder="请输入文档标题"
              style="width: 200px"
              clearable
              @input="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>

          <!-- 右侧按钮组 -->
          <el-row style="gap: 10px">
            <el-button type="primary" @click="exportToExcel">导出目录</el-button>
            <el-button type="success" @click="addDocumentVisible = true">创建文档</el-button>
          </el-row>
        </el-row>

        <el-table
            :data="pageInfo.list"
            fit
            v-loading="loading"
            :border=true
            size="small"
            element-loading-text="拼命加载中"
            table-layout="fixed"
            style="width: 100%; flex: 1"
            :stripe=true
            :scrollbar-always-on="true" :cell-border="true"
        >
          <el-table-column
              label="文档标题"
              align="center"
              prop="documentName"
              width="160"
          >
          </el-table-column>

          <el-table-column
              label="版本"
              align="center"
              prop="version"
              width="100"
          >
          </el-table-column>
          <el-table-column
              label="文档类型"
              align="center"
              width="110"
          >
            <template #header>
              <el-row style="display: flex; align-items: center; justify-content: center; gap: 5px">
                <span>文档类型</span>
                <el-dropdown @command="handleDocumentType">
                  <el-button type="primary" size="small" style="background: white; border: none; padding: 0; color: #000;">
                    <el-icon><ArrowDown /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item command="">全部</el-dropdown-item>
                      <el-dropdown-item
                          v-for="item in documentTypeOptions"
                          :key="item.id"
                          :command="item.id"
                      >
                        {{ item.serial }}
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </el-row>
            </template>
            <template v-slot:default="scope">
              {{ getDocumentTypeLabel(scope.row.type) }}
            </template>
          </el-table-column>

          <el-table-column
              label="文档标签"
              min-width="70"
              width="110"
              align="center"
          >
            <template #default="scope">
              <el-row v-if="scope.row.labels && scope.row.labels.length" style="justify-content: center ">
                <el-tag style="justify-content: center">
                  {{ scope.row.labels[0].label }}
                </el-tag>
              </el-row>
              <span v-else></span>
            </template>
          </el-table-column>

          <el-table-column
              label="文档资源"
              width="250"
              align="center"
          >
            <template #default="scope">
              <el-row v-if="scope.row.fileId" style="justify-content: center ">
                <span class="file-name" :title="scope.row.fileName" @click="downloadFile(scope.row)">
                  {{ scope.row.fileName }}
                </span>
              </el-row>
              <span v-else></span>
            </template>
          </el-table-column>

          <el-table-column
              label="修改者"
              align="center"
              prop="updateUser.realName"
              width="100"
          >
          </el-table-column>

          <el-table-column
              label="修改时间"
              align="center"
              prop="updateTime"
              width="100"
          >
            <template v-slot:default="scope">
            <span>{{
                CommonUtil.formatUTCDateString(scope.row.updateTime).slice(0, -9)
              }}</span>
            </template>
          </el-table-column>

          <el-table-column
              label="备注"
              align="center"
              prop="brief"
              show-overflow-tooltip
          >
          </el-table-column>

          <el-table-column
              label="操作"
              align="center"
              prop="option"
              width="150"
          >
            <template #default="scope">
              <el-row style="justify-content: center; gap: 10px">
                <el-button
                    size="small"
                    type="primary"
                    @click="toDocumentDetail(scope.row.documentId)"
                    style="width: 30px"
                >详情
                </el-button>
                <el-button
                    size="small"
                    type="danger"
                    @click="handleDelete(scope.row.documentId)"
                    style="width: 30px"
                >删除
                </el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页组件 -->
        <!--        <el-row class="pagination-container">-->
        <!--          <el-pagination-->
        <!--              :current-page="form.page"-->
        <!--              :page-size="form.limit"-->
        <!--              :page-sizes="pageSizes"-->
        <!--              :total="pageInfo.totalCount"-->
        <!--              size="small"-->
        <!--              layout="total, sizes, prev, pager, next, jumper"-->
        <!--              @current-change="handleCurrentChange"-->
        <!--              @size-change="handleSizeChange"-->
        <!--          />-->
        <!--        </el-row>-->
      </el-card>
    </template>

    <!-- 当 showDetail 为 true 时显示详情视图 -->
    <template v-if="showDetail">
      <ProjectDocumentInfo
          :document-id="currentDocumentId"
          :division-id="divisionId"
          @back="handleBackFromDetail"
      />
    </template>

    <el-dialog
        v-model="addDocumentVisible"
        center
        :destroy-on-close=true
        :close-on-click-modal="false"
        @close="getData()"
        style="width: 500px;"
        v-loading = "addLoading"
    >
      <el-form
          ref="addFormRef"
          :model="addForm"
          :rules="addFormRules"
          label-width="150px"
          style="display: flex; flex-wrap: wrap; justify-content: space-around;"
      >

        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">
            <el-form-item
                label="文档名称"
                prop="documentName"
            >
              <el-input
                  v-model="addForm.documentName"
                  style="width: 250px"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">
            <el-form-item
                label="文档版本"
                prop="version"
            >
              <el-input
                  type="text"
                  v-model="addForm.version"
                  readonly
                  reg
                  :formatter="CommonUtil.formatDocumentVersion"
                  style="width: 250px"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">
            <el-form-item
                label="文档类型"
                prop="type"
            >

              <el-select
                  v-model="addForm.type"
                  placeholder="请选择文档类型"
                  style="width: 250px"
                  filterable
                  clearable
              >
                <el-option
                    v-for="item in documentTypeOptions"
                    :key="item.id"
                    :label="item.serial"
                    :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>


        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">
            <el-form-item
                label="文档标签"
                prop="label"
            >
              <el-select
                  v-model="addLabels"
                  placeholder="请选择文档标签"
                  style="width: 250px;"
                  multiple
                  filterable
                  clearable
                  :collapse-tags="true"
                  :fit-input-width="true"
                  :check-on-click-node="true"
              >
                <template #header>
                  <el-row style="width: 100%">
                    <el-input
                        v-model="labelForm"
                        class="option-input"
                        placeholder="输入标签名"
                        size="small"
                        style="width: 100%"
                        @keydown.enter="submitLabel"
                    >
                      <template #append>
                        <el-icon @click="submitLabel"><Select /></el-icon>
                      </template>
                    </el-input>
                  </el-row>
                </template>

                <el-option
                    v-for="item in labelOptions"
                    :key="item.labelId"
                    :label="item.label"
                    :value="item.labelId"
                >
                  <el-tag :type="getLabelType()">{{ item.label }}</el-tag>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>


        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">

            <el-form-item
                label="文件资源"
                prop="addFile"
                style="display: flex;justify-content: space-between ; width: 100%;"
            >
              <el-upload
                  ref="uploadRef"
                  :auto-upload="false"
                  class="upload"
                  :before-upload="beforeUpload"
                  :on-change="handleChange"
                  :on-exceed="handleExceed"
                  :limit="1"
              >
                <el-button
                    type="success"
                    icon="Plus"
                    style="width: 72px; height: 24px"
                >
                </el-button>
              </el-upload>

            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="width: 100%; justify-content: center">
          <el-col :span="24">
            <el-form-item
                label="文档备注"
                prop="brief"
            >
              <el-input
                  type="textarea"
                  v-model="addForm.brief"
                  style="width: 250px"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="width: 68%; justify-content: space-between; margin-left: 12px">
          <el-button @click="cancel()">取消</el-button>
          <el-button type="primary" @click="save()">确定</el-button>
        </el-row>
      </el-form>

    </el-dialog>
  </el-col>
</template>


<script setup lang="ts">

import {
  ElMessage,
  ElTable, type FormInstance, type FormRules,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile,
  ElMessageBox
} from "element-plus";
import {reactive} from "vue";
import ProjectDocumentInfo from "@/views/project/components/ProjectDocumentInfo.vue";
import {getSampleProject} from "@/api/ProjectApi";
import {getDocument, getGruops, saveDocument, deleteProjectDocument} from "@/api/DocumentApi";
import type {SampleProject} from "@/model/entity/SampleProject";
import CommonUtil from "@/utils/CommonUtil";
import {getLabels, saveLabel} from "@/api/LabelApi";
import {uploadFileInChunks} from "@/api/FileApi";
import * as XLSX from 'xlsx';
import {ref, watch, onMounted, onUnmounted} from "vue";
import { Clock, Filter, ArrowDown, Download } from '@element-plus/icons-vue';
import Constants from "@/model/constants/Constants";

const loading = ref(false);

const addLoading = ref(false);

const props = defineProps<{
  divisionId: string;
  activeTab: string;
}>();

const divisionId = ref<string>('')

const currentDocumentId = ref<string>('');

// TODO 项目文档分页条数修改
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 500,
  extra: [],
})

const pageSizes = ref([10, 20, 30, 40, 50]);

const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});



const showDetail = ref<boolean>(false);

const projectOptions = ref<SampleProject[]>([])

const documentTypeOptions = ref<
    { id: number; value: string; serial: string }[]
>([
  // {id: 10, value: "project-catalog", serial: '文档目录'},
  {id: 11, value: "project-manager", serial: '项目管理文档'},
  {id: 18, value: "project-quality", serial: '客户产品资料'},
  {id: 12, value: "project-requirement", serial: '需求文档'},
  {id: 13, value: "project-design", serial: '设计文档'},
  {id: 14, value: "project-development", serial: '开发文档'},
  {id: 15, value: "project-test", serial: '测试文档'},
  {id: 17, value: "project-acceptance", serial: '验收交付文档'},
  {id: 16, value: "project-other", serial: '其它'},
])

const labelOptions = ref<{
  labelId: string;
  label: string;
}[]>([])

const uploadRef = ref<UploadInstance>()

const documentData = ref<UploadFile | undefined>()

const addDocumentVisible = ref<boolean>(false)

const saveAble = ref<boolean>(false)

const addFormRef = ref<FormInstance | null>(null);

const addForm = ref<{
  documentName: string;
  type: string;
  version: number | null;
  brief: string | null;
}>({
  documentName: '',
  type: '',
  version: 10001,
  brief: '',
})

const addLabels = ref<string[]>([]);

const isAdding = ref<boolean>(false)

const labelForm = ref<string>('')

// 不生效
const validateChooseFile = (rule: any, value: string, callback: any) => {
  if (documentData.value == undefined) {
    return callback(new Error('请选中文档资源!'));
  }
};

const addFormRules = ref<FormRules<string>>({
  documentName: [{required: true, message: "请输入文档名称", trigger: "blur"}],
  type: [{required: true, message: "请选择文档类型", trigger: "blur"}],
});

const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024 / 3) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
    return false;
  }
  return isFile && isLt100M;
};

const handleChange: UploadProps['onChange'] = (uploadFile: any, uploadFiles: any[]) => {
  const validTypes = [
    'application/msword',                   // .doc
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    'application/pdf',                      // .pdf
    'image/*',                            // .png
    'application/vnd.ms-excel',             // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/x-7z-compressed',
    'application/x-zip-compressed',
    'application/x-rar-compressed',
    'video/*'
  ]
  if (!validTypes.some(type => {
    if (type.endsWith('/*')) {
      // 处理 image/* 或 video/* 这样的类型
      const baseType = type.split('/')[0];
      return uploadFile.raw.type.startsWith(baseType);
    } else {
      return uploadFile.raw.type === type;
    }
  })) {
    ElMessage.error('不支持的文件类型，请上传 PDF, Word, ZIP 文件')
  } else {
    documentData.value = uploadFile;
    saveAble.value = documentData.value != undefined && uploadFile.raw.uid != '';
  }
}

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

const getLabelType = () => {
  const types = ['primary', 'success', 'warning', 'danger']
  return types[Math.floor(Math.random() * 4)]
}

function changeView() {
  showDetail.value = !showDetail.value;
  getData();
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function toDocumentDetail(documentId: string) {
  console.log('Showing detail for document:', documentId);
  currentDocumentId.value = documentId;
  showDetail.value = true;
  window.scrollTo(0, 0);
}


function formatFileSize(sizeInBytes: number): string {
  if (sizeInBytes < 1024) {
    return `${sizeInBytes} B`;
  } else if (sizeInBytes < 1024 * 1024) {
    return `${(sizeInBytes / 1024).toFixed(2)} KB`;
  } else if (sizeInBytes < 1024 * 1024 * 1024) {
    return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
  } else {
    return '未知';
  }
}

function cancel() {
  documentData.value = undefined;
  loading.value = false
  saveAble.value = false
  addDocumentVisible.value = false;
  uploadRef.value!.clearFiles();
  addForm.value = {
    documentName: '',
    type: '',
    version: 10001,
    brief: '',
  }
}

function submitLabel() {
  addLoading.value = true;
  let submitForm = {
    labelId: '',
    label: labelForm.value
  }
  saveLabel(submitForm).then((res) => {
    if (res.code == 200) {
      initData();
      ElMessage.success('添加标签成功')
      submitForm.labelId = '';
      isAdding.value = false;
      loading.value = false;
    } else{
      ElMessage.error('添加标签失败')
      loading.value = false;
    }
  })
  addLoading.value = false;
}

function initData() {
  getLabels().then((res) => {
    if (res.code === 200) {
      labelOptions.value = res.list;
    }
  })
}


// 添加一个变量保存原始数据
const originalList = ref<any[]>([]);

async function getData() {
  if (props.divisionId != '') {
    form.extra = form.extra.filter(item => item.field !== 'depend');
    form.extra.push({
      type: "equal",
      field: "depend",
      value: props.divisionId,
    });
  }

  try {
    const projectRes = await getSampleProject({
      extra: [
        {
          type: "ne",
          field: "divisionStatus",
          value: -1,
        },
      ],
    });

    if (projectRes.code === 200) {
      projectOptions.value = projectRes.list;
    }

    const responses = await Promise.all(
        documentTypeOptions.value.map(type => getDocument(type.value, form))
    );

    const allDocuments = responses.reduce((acc, res) => {
      if (res.code === 200) {
        return [...acc, ...res.page.list];
      }
      return acc;
    }, []);

    pageInfo.list = allDocuments;
    pageInfo.totalCount = allDocuments.length;
    originalList.value = [...allDocuments];
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}


async function save() {
  //上传文件操作
  const valid = await addFormRef.value?.validate();
  if (valid) {
    if (documentData.value == undefined) {
      ElMessage.error("请选择文件资源！");
    } else {
      CommonUtil.load(true, true);

      let templateForm={
        documentName: addForm.value.documentName,
        type: addForm.value.type,
        brief: addForm.value.brief as string,
        version: addForm.value.version,
        versionBrief: null,
        label: addLabels.value,
        fileId: ''
      }
      const item = documentData.value as UploadFile;

      if (item.raw) {
        let res = await uploadFileInChunks(addForm.value.type, item.raw, props.divisionId)
        res.forEach((itemChunk, index) => {
          if (!itemChunk) {
            ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
            CommonUtil.load(false)
          }
          if (itemChunk?.fileId != null) {
            templateForm.fileId = itemChunk.fileId;
          }
        })

        loading.value = false
        saveAble.value = false
        if (templateForm?.fileId != '') {
          saveDocument(props.divisionId, templateForm).then((res) => {
            if (res.code == 200) {
              ElMessage.success("上传成功！")
              documentData.value = undefined;
              cancel();
              getData();
            } else {
              ElMessage.error("上传失败，文件：" + item.name)
            }
            CommonUtil.load(false)
          })
        }
      } else {
        CommonUtil.load(false)
      }
    }
  }
}
function getDocumentTypeLabel(type: string): string {
  const id = parseInt(type);
  const option = documentTypeOptions.value.find(item => item.id === id);
  return option ? option.serial : type;

}


function exportToExcel() {
  // 获取当前日期并格式化
  const today = new Date();
  const dateString = today.getFullYear() + '年' +
      String(today.getMonth() + 1).padStart(2, '0') + '月' +
      String(today.getDate()).padStart(2, '0') + '日';
  let projectName = '';
  if (projectOptions.value.length > 0) {
    const project = projectOptions.value.find(p => p.divisionId === props.divisionId);
    if (project) {
      projectName = project.projectName + '_';
    }
  }

  // 备导出数据
  const exportData = pageInfo.list.map(item => ({
    '文档标题': item.documentName,
    '版本': item.version,
    '文档类型': getDocumentTypeLabel(item.type),
    '修改者': item.updateUser.realName,
    '修改时间': CommonUtil.formatUTCDateString(item.updateTime).slice(0, -9),
    '备注': item.brief
  }));

  // 创建工作簿
  const wb = XLSX.utils.book_new();
  // 创建工作表
  const ws = XLSX.utils.json_to_sheet(exportData);
  // 将工作表添加到工作簿
  XLSX.utils.book_append_sheet(wb, ws, '文档目录');

  // 设置列宽
  ws['!cols'] = [
    { wch: 20 },  // 文档类型
    { wch: 30 },  // 文档标题
    { wch: 10 },  // 版本
    { wch: 15 },  // 修改者
    { wch: 20 },  // 修改时间
    { wch: 30 },  // 备注
  ];

  XLSX.writeFile(wb, `${projectName}文档目录_${dateString}.xlsx`);
}

// 添加搜索相关的响应式变量
const searchTitle = ref('')

const handleSearch = () => {
  // 清除之前的文档名称筛选条件
  form.extra = form.extra.filter(item => item.field !== 'documentName');

  // 添加新的搜索条件
  if (searchTitle.value) {
    form.extra.push({
      type: "like",
      field: "documentName",
      value: searchTitle.value
    });
  }

  // 使用原有的数据获取方法
  Promise.all(documentTypeOptions.value.map(type =>
      getDocument(type.value, form)
  )).then(responses => {
    const allDocuments = responses.reduce((acc, res) => {
      if (res.code === 200) {
        return [...acc, ...res.page.list];
      }
      return acc;
    }, []);

    pageInfo.list = allDocuments;
    pageInfo.totalCount = allDocuments.length;
  });
}

// 添加文档类型筛选处理函数
const handleDocumentType = (type: string) => {
  if (type === '') {
    // 显示全部文档，使用原始数据
    pageInfo.list = [...originalList.value];
    pageInfo.totalCount = originalList.value.length;
  } else {
    // 从原始数据中筛选
    const filteredDocs = originalList.value.filter(doc => {
      return doc.type === type || parseInt(doc.type) === parseInt(type);
    });
    pageInfo.list = filteredDocs;
    pageInfo.totalCount = filteredDocs.length;
  }
}


watch([() => props.activeTab, () => props.divisionId], () => {
  if (props.activeTab == 'document') {
    initData();
    getData()
    divisionId.value = props.divisionId;
  }
}, {
  immediate: true
})

const getTypeCount = (typeId: number): number => {
  return originalList.value.filter(doc =>
      doc.type === typeId.toString() || parseInt(doc.type) === typeId
  ).length;
}

// 简化标签类型函数
const getTagType = (labelId: string): string => {
  const types = ['', 'success', 'warning', 'info', 'danger'];
  return types[parseInt(labelId) % types.length];
};

// 添加处理详情页返回的函数
const handleBackFromDetail = async (data?: { refresh: boolean }) => {
  showDetail.value = false;
  currentDocumentId.value = '';

  // 强制刷新数据
  loading.value = true;
  try {
    await getData();
    // 重置搜索和筛选条件
    searchTitle.value = '';
    form.extra = form.extra.filter(item => item.field !== 'documentName');
  } catch (error) {
    console.error('Failed to refresh data:', error);
    ElMessage.error('刷新数据失败，请手动刷新页面');
  } finally {
    loading.value = false;
  }
};

const handleDelete = (documentId: string | number) => {
  ElMessageBox.confirm(
      '确定要删除该文档吗？此操作不可恢复',
      '警告',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
  ).then(() => {
    loading.value = true;
    deleteProjectDocument(documentId)
        .then((res) => {
          if (res.code === 200) {
            ElMessage.success('删除成功');
            getData(); // 刷新列表
          } else {
            ElMessage.error(res.message || '删除失败');
          }
        })
        .catch((error) => {
          console.error('删除文档失败:', error);
          ElMessage.error('删除失败，请重试');
        })
        .finally(() => {
          loading.value = false;
        });
  }).catch(() => {
    // 用户取消删除操作
  });
};

// 添加下载文件方法
const downloadFile = (row: any) => {
  if (row.fileId) {
    // 使用自定义事件触发下载
    const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
      detail: {
        fileId: row.fileId
      }
    });
    window.dispatchEvent(event_download);
  }
};
</script>

<style scoped lang="scss">

.content {
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-right: 12px;
    padding-left: 12px;
    padding-top: 12px;
    background-color: #ffffff;

  }

  .content-detail {
    width: 100%;
    height: calc(100% - 36px);
    display: flex;
    flex-direction: column;

    .el-tabs {
      display: flex;
      flex-direction: row;
      width: 100%;
      height: 0;
      flex: 1
    }

    .pagination-container {
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: row;
      justify-content: end;
    }

  }

  .upload {
    width: 250px;
    display: flex;
    flex-direction: row;

    :deep(.el-upload-list) {
      width: 200px;
      margin-top: 0;
      margin-left: 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .el-upload-list__item {
        margin: 0;
      }
    }
  }

  .active {
    background-color: #409eff; /* 选中按钮的背景颜色 */
    color: #fff; /* 选中按钮的文字颜色 */
    /* 其他样式 */
  }
}

.el-tag {
  margin: 4px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
}

.el-tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.el-badge :deep(.el-badge__content) {
  font-size: 12px;
  padding: 0 8px;
  height: 20px;
  line-height: 20px;
}

.el-col {
  padding: 5px;
}

.el-col:not(:last-child) {
  border-right: 1px solid #EBEEF5;
}

.el-button {
  &.link {
    padding: 4px 8px;

    .el-icon {
      margin-right: 4px;
    }
  }
}

.file-name {
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #409EFF;  // Element Plus 的主题蓝色
  }
}

.el-tag {
  margin: 2px;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
}

.el-table {
  :deep(.el-table__cell) {
    padding: 8px 0;
  }
}

// 调整文档资源列的样式
:deep(.el-button.link) {
  height: 24px;
  padding: 0 8px;
  margin-left: 8px;

  .el-icon {
    margin-right: 4px;
  }
}
</style>