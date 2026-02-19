<template>
  <el-form
      ref="formRef"
      :model="form"
      :rules="formRules"
      label-width="150px"
      v-loading="loading"
      style="display: flex; flex-wrap: wrap; justify-content: space-around ; align-items: center "
  >
    <el-row style="width: 90%; justify-content: space-between; margin-left: -30px">
      <span style="text-align: center; font-weight: bold">文档：{{
          props.documentName
        }} - 版本：{{ props.versionInfo.version }}</span>
      <el-row v-if="!isEdit">
        <el-tooltip
            content="编辑版本信息"
            placement="top"

        >
          <el-icon
              style="width: 100%; height: 100%"
              @click="editEnable()">
            <EditPen style="width: 25px;height: 25px"/>
          </el-icon>
        </el-tooltip>
      </el-row>
      <el-row v-else style="width: 20%">
        <el-button
            style="width: 40%; height: 100%"
            size="small"
            @click="exitEdit()"
        >退出编辑
        </el-button>
        <el-button
            style="width: 40%; height: 100%"
            v-if="isEdit"
            size="small"
            @click="submit()"
        >提交修改
        </el-button>
      </el-row>
    </el-row>

    <el-row style="width: 85%;margin-top: 30px">
      <el-row style="width: 100%">
        <el-form-item
            prop="form.version"
            label="版本号"
            label-width="100"
            style="width: 45%"
        >
          <el-input
              v-model="form.version"
              style="width: 200px"
              :disabled="true"
          ></el-input>
        </el-form-item>

        <el-form-item
            prop="fileType"
            label="文件类型"
            label-width="100"
            style="width: 45%"
        >
          <el-select
              v-model="form.file.fileType"
              clearable
              allow-create
              filterable
              :disabled="true"
              style="width: 200px; background-color: #ffffff;"
          >
            <el-option
                v-for="item in fileTypeOptions"
                :key="item.id"
                :label="item.type"
                :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>


      </el-row>


      <el-row style="width: 100%">
        <el-form-item
            prop="fileName"
            label="文件名称"
            label-width="100"
            style="width: 45%"
        >
          <el-input
              v-model="form.file.fileName"
              style="width: 200px"
              :disabled="true"
          ></el-input>
        </el-form-item>

        <el-form-item
            prop="fileSize"
            label="文件大小"
            label-width="100"
            style="width: 45%"
        >
          <el-input
              v-model="form.file.fileSize"
              style="width: 200px"
              :disabled="true"
          ></el-input>
        </el-form-item>
      </el-row>


      <el-row style="width: 100%">


        <el-form-item
            prop="fileCreatedUser"
            label="文件创建人"
            label-width="100"
            style="width: 45%"
        >
          <el-select
              v-model="form.file.createdUser.userId"
              placeholder="请选择文件创建人"
              style="width: 200px"
              :disabled="true"
              filterable
              clearable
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

        <el-form-item
            prop="versionCreatedUser"
            label="版本创建人"
            label-width="100"
            style="width: 45%"
        >
          <el-select
              v-model="form.createdUser.userId"
              placeholder="请选择文件创建人"
              style="width: 200px"
              :disabled="true"
              filterable
              clearable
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
      </el-row>


      <el-row style="width: 100%">

        <el-form-item
            prop="updateTime"
            label="版本创建时间"
            label-width="100"
            style="width: 45%"
        >
          <el-date-picker
              v-model="form.createdTime"
              :disabled="true"
              placeholder="选择时间"
              :picker-options="{
                  selectableRange: '08:30:00-18:30:00',}"
              style="width: 200px;"
          ></el-date-picker>
        </el-form-item>

        <el-form-item
            prop="updateUser"
            label="版本修改人"
            label-width="100"
            style="width: 45%"
        >
          <el-select
              v-model="form.updateUser.userId"
              placeholder="请选择版本更新人"
              style="width: 200px"
              disabled
              filterable
              clearable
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

      </el-row>


      <el-row style="width: 100%">
        <el-form-item
            prop="updateTime"
            label="版本修改时间"
            label-width="100"
            style="width: 45%"
        >
          <el-date-picker
              v-model="form.updateTime"
              disabled
              placeholder="选择时间"
              :picker-options="{
                  selectableRange: '08:30:00-18:30:00',}"
              style="width: 200px;"
          ></el-date-picker>
        </el-form-item>

        <el-form-item
            prop="brief"
            label="版本备注"
            label-width="100"
            style="width: 45%"
        >
          <el-input
              v-model="form.brief"
              type="textarea"
              style="width: 200px"
              :disabled="!enable"
          ></el-input>
        </el-form-item>


        <el-form-item
            prop="file"
            label="修改文件"
            label-width="100"
            style="width: 45%"
        >
          <el-upload
              ref="uploadRef"
              multiple
              :show-file-list="false"
              :auto-upload="false"
              class="upload"
              :before-upload="beforeUpload"
              :on-change="handleChange"
              :on-exceed="handleExceed"
              :limit="10"
          >
            <el-button type="primary" :disabled="!enable">{{
                saveAble ? documentData?.name : props.versionInfo.file.fileName
              }}
            </el-button>
          </el-upload>
          <el-row style="margin-left: 10px">
            <el-button v-if="!saveAble" circle icon="Download" @click="downloadFile()"></el-button>
            <el-button v-else circle icon="CloseBold" @click="deleteUpload()"></el-button>
          </el-row>
        </el-form-item>
      </el-row>
    </el-row>


  </el-form>
</template>


<script setup lang="ts">

import DocumentVersionEntity from "@/model/entity/DocumentVersionEntity";
import {EditPen} from "@element-plus/icons-vue";
import {ref, watch} from "vue";
import {
  ElMessage,
  ElMessageBox,
  type FormInstance,
  type FormRules, genFileId, type UploadFile, type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import {infoDocumentVersion, updateVersion} from "@/api/DocumentApi";
import Constants from "@/model/constants/Constants";
import {uploadFileInChunks} from "@/api/FileApi";
import ApiConstants from "@/model/constants/ApiConstants";
import CommonUtil from "@/utils/CommonUtil";

const formRef = ref<FormInstance | null>(null);

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const loading = ref(false);

const props = defineProps<{
  versionInfo: DocumentVersionEntity;
  documentName: string;
  documentType: string;
  divisionId: string;
}>();

const emit = defineEmits(['getData', 'closeVersionInfo'])

const form = ref<DocumentVersionEntity>({
  versionId: '',
  documentId: '',
  version: '',
  file: {
    fileId: '',
    fileName: '',
    fileType: '',
    fileSize: '',
    createdTime: new Date,
    createdUser: {
      userId: '',
      username: '',
      realName: '',
      deptId: ''
    },
    brief: ''
  },
  brief: '',
  createdTime: new Date,
  createdUser: {
    userId: '',
    username: '',
    realName: '',
    deptId: ''
  },
  updateTime: new Date,
  updateUser: {
    userId: '',
    username: '',
    realName: '',
    deptId: ''
  },
});

const validateQuantity_schedule = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('进度必须是数字'));
  } else if (numberValue < 10001) {
    return callback(new Error('进度必须大于10001'));
  } else if (numberValue > 999999) {
    return callback(new Error('进度必须小于999999'));
  } else {
    return callback();
  }
};

const formRules = ref<FormRules<string>>({
  'version': [{validator: validateQuantity_schedule, trigger: 'blur'}],
});

const fileTypeOptions = ref<{ id: number, type: string, value: string }[]>([
  {id: 1, type: '图片', value: 'IMG'},
  {id: 2, type: '视频', value: 'VIDEO'},
  {id: 3, type: '图片', value: 'IMG'},
  {id: 4, type: 'word', value: 'text/plain'},
  {id: 5, type: 'excel', value: 'XLS'},
  {id: 6, type: 'pdf', value: 'PDF'},
  {id: 7, type: '其他', value: 'OTHER'},
])

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const uploadRef = ref<UploadInstance>()

const documentData = ref<UploadFile | undefined>(undefined)

const saveAble = ref<boolean>(false)
const currentVersion = ref<string>('');


function editEnable() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  isEdit.value = !isEdit.value;
  enable.value = !enable.value;
  currentVersion.value = form.value.version

}

function exitEdit() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = !isEdit.value;
    enable.value = !enable.value;

    versionDetail(currentVersion.value);
  })
}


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

function deleteUpload() {
  documentData.value = undefined;
  saveAble.value = false;
}

function versionDetail(version: string) {
  let submitForm = {
    documentId: form.value.documentId,
    version: version,
  }
  infoDocumentVersion(submitForm).then((res) => {
    if (res.code == 200) {
      form.value = res.list;
    }
  })
}

function downloadFile() {
  if (form.value.file.fileId) {
    // download(row.fileId)
    const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
      detail: {
        fileId: form.value.file.fileId
      }
    });
    window.dispatchEvent(event_download);
  }
}

async function submit() {
  const valid = await formRef.value?.validate();

  if (valid) {
    let versionFile = documentData.value as UploadFile;

    let templateForm = {
      versionId: form.value.versionId,
      brief: form.value.brief,
      fileId: null,
    }
    CommonUtil.load(true, true);
    if (versionFile?.raw) {
      let res = await uploadFileInChunks(props.documentType, versionFile.raw, props.divisionId)
      res.forEach((itemChunk, index) => {
        if (!itemChunk) {
          ElMessage.error(versionFile.name + "上传失败, " + "分片(" + index + ")上传错误")
          CommonUtil.load(false)
        }
        if (itemChunk?.fileId != null) {
          templateForm.fileId = itemChunk.fileId;
        }
      })

      loading.value = false
      saveAble.value = false
    }

    updateVersion(templateForm).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: "修改文档成功",
        });
        isEdit.value = !isEdit.value;
        enable.value = !enable.value;
        emit('getData');
        emit('closeVersionInfo');
        documentData.value = undefined;
        saveAble.value = false;
      } else{
        ElMessage.error({
          message: "修改文档失败",
        });
      }
      CommonUtil.load(false)
    });


  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;
  }
}

function initData() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

watch(() => props.versionInfo, () => {
  form.value = JSON.parse(JSON.stringify(props.versionInfo));
  initData();
}, {
  immediate: true,
  deep: true,
})

</script>


<style scoped lang="scss">

</style>