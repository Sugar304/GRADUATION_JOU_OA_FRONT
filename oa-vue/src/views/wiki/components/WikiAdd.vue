<template>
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
            label="wiki名称"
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
            label="wiki分组"
            prop="cluster"
        >
<!--          {{groupOptions}}-->
<!--          {{addForm}}-->

          <el-tree-select
              v-model="addForm.cluster"
              :data="groupOptions"
              :props="defaultProps"
              check-strictly
              :render-after-expand="false"
              filterable
              style="width: 250px"
              placeholder="请选择wiki分组"
          />
<!--          <el-select-->
<!--              v-model="addForm.cluster"-->
<!--              style="width: 250px"-->
<!--              placeholder="请选择wiki分组"-->
<!--          >-->
<!--            <el-option-->
<!--                v-for="item in groupOptions"-->
<!--                :key="item.groupId"-->
<!--                :label="item.groupName"-->
<!--                :value="item.groupId"-->
<!--            >-->
<!--            </el-option>-->
<!--          </el-select>-->
        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="wiki版本"
            prop="type"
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
              style="display: flex"
          >
            <el-button
                type="success"
                icon="Plus"
                style="width: 72px; height: 28px"
            >
            </el-button>
          </el-upload>

        </el-form-item>
      </el-col>
    </el-row>
<!--    <el-row style="width: 100%; justify-content: center">-->
<!--      <el-col :span="24">-->
<!--        <el-form-item-->
<!--            label="创建人"-->
<!--            prop="createUser"-->
<!--        >-->
<!--          <el-input-->
<!--              type="text"-->
<!--              v-model="addForm.createUser"-->
<!--              style="width: 250px"-->
<!--          ></el-input>-->
<!--        </el-form-item>-->
<!--      </el-col>-->
<!--    </el-row>-->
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

</template>

<script setup lang="ts">

import {onMounted, ref} from "vue";
import {
  ElMessage, type FormInstance, type FormRules,
  genFileId,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {Remove} from "@element-plus/icons-vue";
import CommonUtil from "@/utils/CommonUtil";
import {uploadFileInChunks} from "@/api/FileApi";
import ApiConstants from "@/model/constants/ApiConstants";
import {getGruops, resourceLinkSave, resourceLinkUpdate, saveWiki} from "@/api/DocumentApi";
import {getLabels, saveLabel} from "@/api/LabelApi";
import CustomTitle from "@/views/components/CustomTitle.vue";

//tree结构数据绑定展示


const handleNodeClick = (node:any) => {
  console.log(node.groupId)
  // groupChange(node.groupId)
}

let data=ref([])
// const data: Tree[] = [
//
// ]

const defaultProps = {
  label: 'groupName',
  value: 'groupId',
  children: 'children'
}







const emit = defineEmits(['close'])

const loading = ref(false)

const uploadRef = ref<UploadInstance>()

const documentData = ref<UploadFile | undefined>()

const addFormRef = ref<FormInstance | null>(null);

const addForm = ref<{
  documentName: string;
  type: string;
  cluster: string;
  version: number;
  brief: string;
  fileId: string;
  link: string;
  linkId: string;
  createdUser: string;
  updateUser: string;
  linkName: string;
  linkUrl: string;
}>({
  documentName: '',
  type: 'wiki',
  cluster: '',
  version: 10001,
  brief: '',
  fileId: '',
  link: '',
  linkId: '',
  createdUser: '',
  updateUser: '',
  linkName: '',
  linkUrl: ''

});

const addFormRules = ref<FormRules<string>>({
  documentName: [{required: true, message: "请输入文档名称", trigger: "blur"}],
  cluster: [{required: true, message: "请选择文档分组", trigger: "blur"}],
  type: [{required: true, message: "请选择文档类型", trigger: "blur"}],
});

const saveAble = ref<boolean>(false)

const groupOptions = ref<{
  groupId: string;
  groupName: string
}[]>([])

const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024 / 3) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
    return false;
  }
  return isFile && isLt100M;
};

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

const handleChange: UploadProps['onChange'] = (uploadFile: any, uploadFiles: any[]) => {
  const validTypes = [
    'application/msword',                   // .doc
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    'application/pdf',                      // .pdf
    'application/vnd.ms-excel',             // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/x-7z-compressed',
    'application/x-zip-compressed',
    'application/x-rar-compressed',
    'text/plain',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation', // .pptx
    'application/vnd.ms-powerpoint',        // .ppt
    'image/*',                            // .png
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

function removeDocument(data: any) {
  documentData.value = undefined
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
  uploadRef.value!.clearFiles();
  addForm.value = {
    documentName: '',
    type: '',
    cluster: '',
    version: 10001,
    brief: '',
    fileId: '',
    link: '',
    linkId: '',
    createdUser: '',
    updateUser: '',
    linkName: '',
    linkUrl: '' +
        ''
  }
  console.log("cancel")
  emit('close')
}

async function save() {
  //上传文件操作
  const valid = await addFormRef.value?.validate();
  if (valid) {
    if (documentData.value == undefined) {
      ElMessage.error("请选择文件资源！");
    } else
    {
      CommonUtil.load(true, true)

      let item = documentData.value
      if (item?.raw) {
        let res = await uploadFileInChunks(ApiConstants.FILE_WIKI, item?.raw)
        res.forEach((itemChunk, index) => {
          if (!itemChunk) {
            ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
            CommonUtil.load(false)
          }
          if (itemChunk?.fileId != null) {
            addForm.value.fileId = itemChunk.fileId;
          }
        })

        loading.value = false
        saveAble.value = false
        CommonUtil.load(false)

        if (addForm.value.fileId != '' && addForm.value.fileId != null) {
          await submitWiki();
        } else {
          uploadRef.value!.clearFiles()
          emit('close')
        }
        CommonUtil.load(false)
      }
      else {
        ElMessage.error("请选择文件资源！");
        CommonUtil.load(false)
      }
    }
  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;

}}



async function submitWiki() {
  saveWiki(addForm.value).then((res) => {
    if (res.code == 200) {
      ElMessage.success("上传文档成功！")
      documentData.value = undefined;
    } else{
      ElMessage.error("上传文档失败！")
    }
    uploadRef.value!.clearFiles()
    emit('close')
  })
}

function initData() {

  getGruops([]).then((res) => {
    if (res.code === 200) {
      groupOptions.value = res.tree
    }
  })
}

onMounted(() => {
  initData();
})

</script>

<style scoped lang="scss">

</style>
