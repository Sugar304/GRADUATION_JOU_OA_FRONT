<template>
  <el-card style="display: flex; flex-direction: row" :body-style="{display: 'flex', flexDirection: 'row'}">
    <el-form
        ref="addFormRef"
        :model="form"
        :rules="addFormRules"
        style="display: flex; flex-wrap: wrap; width: 40%; height: 30%"
    >
      <el-form-item
          label="资源组"
          label-width="30%"
          prop="resourceGroup"
          style="display: flex;justify-content: space-between ; width: 100%;"
      >
        <div style="display: flex; flex-direction: row; width: 100%">
          <el-select
              v-model="form.resourceGroup"
              style="width: 55%"
              filterable
              clearable
              placeholder="请选择资源组"
          >
            <el-option
                v-for="item in resourceGroup"
                :key="item.code"
                :label="item.value"
                :value="item.code">
            </el-option>
          </el-select>
        </div>
      </el-form-item>

      <el-form-item
          label="擅长领域"
          label-width="30%"
          prop="excelModules"
          style="display: flex;justify-content: space-between ; width: 100%;"
      >
        <div style="display: flex; flex-direction: row; width: 100%">
          <el-select
              v-model="form.excelModules"
              placeholder="请选择擅长领域"
              style="width: 80%"
              multiple
              filterable
              clearable
              :collapse-tags="true"
              :fit-input-width="true"
              :check-on-click-node="true"
          >
            <el-option-group
                v-for="group in options"
                :key="group.label"
                :label="group.label"
            >
              <el-option
                  v-for="item in group.options"
                  :key="item.moduleId"
                  :label="item.moduleName"
                  :value="item.moduleId"
              >
                <span :style="{ color: item.color,float: 'left' }">{{ item.moduleName }}</span>
                <span style="float: right" v-if="item.invest > 0">{{ item.invest }}人天</span>
              </el-option>
            </el-option-group>

          </el-select>
        </div>
      </el-form-item>


      <el-form-item
          label="简历文件"
          label-width="30%"
          prop="fileId"
          style="display: flex;justify-content: space-between ; width: 100%;"
      >
        <div style="display: flex; flex-direction: row; width: 100%">

          <el-upload
              ref="uploadRef"
              :auto-upload="false"
              :show-file-list="false"
              class="upload"
              :before-upload="beforeUpload"
              :on-change="handleChange"
              :on-exceed="handleExceed"
              :limit="1"
          >
            <el-tooltip
                class="box-item"
                effect="dark"
                :content="saveAble ? fileData?.name : form.fileName"
                placement="bottom"
            >
              <el-button type="primary"
                         :disabled="!enable"
                         style="width: 80%; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
              >{{ saveAble ? fileData?.name : form.fileName }}
              </el-button>
            </el-tooltip>
          </el-upload>

          <el-button icon="Download" @click="downloadFile()"></el-button>
        </div>
      </el-form-item>


      <el-row>
        <el-button @click="enable=true" v-if="!enable">编辑</el-button>
        <el-button type="primary" @click="cancel()" v-if="enable">取消</el-button>
        <el-button type="primary" @click="save()" v-if="enable&&!form.resumeId">提交</el-button>
        <el-button type="primary" @click="update()" v-if="enable&&form.resumeId">修改</el-button>
      </el-row>

    </el-form>

    <PreviewPDF :file-type="form.fileType" :file-id="form.fileId" id="pdf-view"
                v-if="form.fileType == FileConstances.FILE_TYPE_PDF" style="width: 50%; height: 100%;"></PreviewPDF>
    <PreviewWord :file-type="form.fileType" :file-id="form.fileId" id="word-view"
                 v-else-if="form.fileType == FileConstances.FILE_TYPE_WORD" style="width: 50%; height: 100%;"></PreviewWord>
  </el-card>
</template>


<script setup lang="ts">


import {reactive, ref, watch} from "vue";
import ModuleEntity from "@/model/entity/ModuleEntity";
import {getAllModule} from "@/api/ModuleApi";
import {getExcelModule} from "@/api/UserApi";
import {
  ElMessage, type FormInstance, type FormRules,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import Constants from "@/model/constants/Constants";
import CommonUtil from "@/utils/CommonUtil";
import {infoResume, updateResume, uploadFileInChunks} from "@/api/ResumeApi";
import {saveResume} from "@/api/ResumeApi";
import storage from "@/utils/Storage";
import PreviewPDF from "@/views/common/PreviewPDF.vue";
import FileConstances from "@/model/constants/FileConstances";
import PreviewWord from "@/views/components/PreviewWord.vue";

const props = defineProps<{
  activeTab: string,
  userId: string
}>()

const form = ref<{
  resumeId: string | null,
  resourceGroup: number,
  excelModules: string[],
  fileId: string,
  fileType: string,
  fileName: string
}>({
  resumeId: null,
  resourceGroup: 0,
  excelModules: [],
  fileId: '',
  fileType: '',
  fileName: '暂无数据'
})

const addFormRef = ref<FormInstance | null>(null);

const resourceGroup = ref<
    { code: number, value: string }[]
>(
    [{code: 0, value: "BSP"},
      {code: 1, value: "应用"},
      {code: 2, value: "系统框架"},
      {code: 3, value: "兼容组件"},
      {code: 4, value: "测试"},
      {code: 5, value: "质量"}]
)

const allModuleOptions = ref<ModuleEntity[]>([])

const options = ref<{
  label: string,
  options: {
    moduleId: string,
    moduleName: string,
    invest: number,
    color: string
  }[]
}[]>([
  {
    label: '已投入模块',
    options: []
  },
  {
    label: '未投入领域',
    options: []
  }]
)

const uploadRef = ref<UploadInstance>()

const fileData = ref<UploadFile | undefined>()

const saveAble = ref<boolean>(false)

const enable = ref<boolean>(false)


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
    fileData.value = uploadFile;
    saveAble.value = fileData.value != undefined && uploadFile.raw.uid != '';
  }
}

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

function downloadFile() {
  if (form.value.fileId) {
    // download(row.fileId)
    const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
      detail: {
        fileId: form.value.fileId
      }
    });
    window.dispatchEvent(event_download);
  }
}


function cancel() {
  fileData.value = undefined;
  saveAble.value = false
  uploadRef.value!.clearFiles();
  enable.value = false;
  getData();
}

async function save() {
  const valid = await addFormRef.value?.validate();
  if (valid) {
    CommonUtil.load(true, true);
    let newFileId = form.value.fileId; // 保留原有 fileId（如果存在）

    // 如果有新文件上传，则处理文件上传
    if (fileData.value?.raw) {
      const uploadResult = await uploadFileInChunks(fileData.value.raw);
      const successChunk = uploadResult.find(item => item?.fileId);
      if (!successChunk) {
        ElMessage.error("文件上传失败");
        CommonUtil.load(false);
        return;
      }
      newFileId = successChunk.fileId; // 更新为新 fileId
    }

    // 提交数据（无论是否有文件）
    form.value.fileId = newFileId;
    submitResume();
    CommonUtil.load(false);
  }
}

// async function save() {
//   //上传文件操作
//   const valid = await addFormRef.value?.validate();
//   if (valid) {
//
//     if (fileData.value == undefined) {
//       ElMessage.error("请选择文件资源！");
//     } else {
//       CommonUtil.load(true, true)
//
//       let item = fileData.value
//       if (item?.raw) {
//         let res = await uploadFileInChunks(item?.raw)
//         res.forEach((itemChunk, index) => {
//           if (!itemChunk) {
//             ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
//             CommonUtil.load(false)
//           }
//           if (itemChunk?.fileId != null) {
//             form.value.fileId = itemChunk.fileId;
//           }
//         })
//
//         saveAble.value = false
//         CommonUtil.load(false)
//
//         if (form.value.fileId != '' && form.value.fileId != null) {
//           submitResume();
//         } else {
//           uploadRef.value!.clearFiles()
//         }
//         CommonUtil.load(false)
//       } else {
//         ElMessage.error("请选择文件资源！");
//         CommonUtil.load(false)
//       }
//
//     }
//   }
// }

async function update() {
  const valid = await addFormRef.value?.validate();
  if (valid) {
    CommonUtil.load(true, true);
    let newFileId = form.value.fileId;

    if (fileData.value?.raw) {
      const uploadResult = await uploadFileInChunks(fileData.value.raw);
      const successChunk = uploadResult.find(item => item?.fileId);
      if (!successChunk) {
        ElMessage.error("文件上传失败");
        CommonUtil.load(false);
        return;
      }
      newFileId = successChunk.fileId;
    }

    form.value.fileId = newFileId;
    refreshResume();
    CommonUtil.load(false);
  }
}

// async function update() {
//   //上传文件操作
//   const valid = await addFormRef.value?.validate();
//   if (valid) {
//
//     if (fileData.value == undefined && form.value.fileId == '') {
//       ElMessage.error("请选择文件资源！");
//     } else {
//       let item = fileData.value
//       CommonUtil.load(true, true)
//       if (item?.raw) {
//         let res = await uploadFileInChunks(item?.raw)
//         res.forEach((itemChunk, index) => {
//           if (!itemChunk) {
//             ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
//             CommonUtil.load(false)
//           }
//           if (itemChunk?.fileId != null) {
//             form.value.fileId = itemChunk.fileId;
//           }
//         })
//
//         saveAble.value = false
//         CommonUtil.load(false)
//
//         if (form.value.fileId != '' && form.value.fileId != null) {
//         } else {
//           uploadRef.value!.clearFiles()
//         }
//       }
//       refreshResume();
//       CommonUtil.load(false)
//     }
//   }
// }

function submitResume() {
  let templateForm = {
    resourceGroup: form.value.resourceGroup,
    excelModules: form.value.excelModules,
    fileId: form.value.fileId
  }
  saveResume(templateForm).then((res) => {
    if (res.code == 200) {
      ElMessage.success("上传文档成功！")
      fileData.value = undefined;
    } else {
      ElMessage.error("上传文档失败！")
    }
    uploadRef.value!.clearFiles()
    getData();
  })
}


function refreshResume() {
  let templateForm = {
    resumeId: form.value.resumeId,
    resourceGroup: form.value.resourceGroup,
    excelModules: form.value.excelModules,
    fileId: form.value.fileId
  }
  updateResume(templateForm).then((res) => {
    if (res.code == 200) {
      ElMessage.success("更新文档成功！")
      fileData.value = undefined;
      getData();
      enable.value = false;
    } else {
      ElMessage.error("更新文档失败！")
      getData();
    }
    uploadRef.value!.clearFiles()
  })
}

async function getData() {
  options.value = [
    {
      label: '已投入模块',
      options: []
    },
    {
      label: '未投入领域',
      options: []
    }]



  infoResume(storage.get(Constants.STORAGE_USER).userId).then(async (res) => {
    console.log(res)
    if (res.code == 200) {

      if (res.resume.resumeId != null) {
        form.value.resumeId = res.resume.resumeId;
        form.value.resourceGroup = res.resume.resourceGroup;
        form.value.excelModules = res.resume.excelModules;
        form.value.fileType = res.resume.fileType;
        form.value.fileId = res.resume.fileId;
        if (res.resume.fileName) {
          form.value.fileName = res.resume.fileName;
        }



      }

    }
  })

  getExcelModule(props.userId).then((res) => {
    if (res.code == 200) {
      let investModuleOptions = res.list;

      allModuleOptions.value.forEach((item: any) => {
        let excelModule = investModuleOptions.find((investItem: any) => investItem.moduleId == item.moduleId)
        if (excelModule != undefined) {
          if (excelModule.invest > 7) {
            options.value[0].options.push({
              moduleId: excelModule.moduleId,
              moduleName: excelModule.moduleName,
              invest: excelModule.invest,
              color: '#47db5f'
            })
          } else {
            options.value[0].options.push({
              moduleId: excelModule.moduleId,
              moduleName: excelModule.moduleName,
              invest: excelModule.invest,
              color: '#000000'
            })
          }
        } else {
          options.value[1].options.push({
            moduleId: item.moduleId,
            moduleName: item.moduleName,
            invest: 0,
            color: '#000000'
          })
        }
      })
      options.value[0].options.sort((a, b) => b.invest - a.invest);
    }
  })
}


// function renderPage(num: number) {
//   pdfDoc.value.getPage(num).then((page: PDFPageProxy) => {
//     const canvas = document.getElementById('pdfCanvas') as  HTMLCanvasElement
//     const ctx = canvas?.getContext('2d')
//     const viewport = page.getViewport({ scale: state.pdfScale })
//     canvas.width = viewport.width
//     canvas.height = viewport.height
//     const renderContext = {
//       canvasContext: ctx,
//       viewport
//     }
//     page.render(renderContext)
//   })
// }


function initData() {
  getAllModule().then((res) => {
    if (res.code == 200) {
      allModuleOptions.value = res.list
    }
  })
}

watch([() => props.activeTab, () => props.activeTab], () => {
  if (props.activeTab == 'personResume') {
    initData()
    getData();
  }
}, {
  immediate: true
})


</script>

<style scoped lang="scss">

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

</style>