<template>
  <el-col class="container">
    <el-container class="content-detail" style="display: flex; flex-direction: column; flex: 1" v-loading="loading">
      <el-col>
        <!--        <button style="text-align: center">返回</button>-->
        <el-form
            ref="formRef"
            :model="form"
            :rules="formRules"
            label-width="150px"
            style="display: flex; flex-wrap: wrap; justify-content: space-around ;  "
        >
          <el-row style="width: 95%; justify-content: space-between; margin-bottom: 10px">
            <el-button type="primary" @click="backList()" v-show="!isEdit">返回</el-button>
            <el-row v-show="isEdit"></el-row>
            <el-row>
              <div v-if="!isEdit">
                <el-button
                    type="primary"
                    plain
                    @click="editEnable()"
                >点击编辑
                </el-button>
              </div>
              <div v-else>
                <el-button
                    type="warning"
                    plain
                    @click="exitEdit()"
                >退出编辑
                </el-button>
                <el-button
                    v-if="isEdit"
                    type="success"
                    plain
                    @click="modifyDocument()"
                >提交修改
                </el-button>
              </div>
            </el-row>
          </el-row>
          <CustomTitle title="文档信息"/>
          <el-card style="width: 95%;">
            <el-row style="width: 100%; justify-content: center;">
              <div style="display: flex; width: 80%; flex-direction: column">
                <el-row style="width: 100%">
                  <el-col :span="12">
                    <el-form-item
                        label="文档名称"
                        prop="documentName"
                        style="width: 100%;"
                    >
                      <el-input
                          v-model="form.documentName"
                          style="width: 250px"
                          :disabled="!enable"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" style=" : flex; justify-content: end">
                    <el-form-item
                        label="文档类型"
                        prop="type"
                    >
                      <el-select
                          v-model="formType"
                          style="width: 250px"
                          :disabled="!enable"
                      >
                        <el-option
                            v-for="item in documentTypeOptions"
                            :key="item.id"
                            :label="item.serial"
                            :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row style="width: 100%;">
                  <!--                  <el-form-item
                                        label="文档分组"
                                        prop="depend"
                                        style="width: 100%;"
                                    >
                                      <el-select
                                          v-model="form.group.groupId"
                                          style="width: 250px"
                                          placeholder="请选择文档分组"
                                          clearable
                                          :disabled="!enable"
                                      >
                                        <el-option
                                            v-for="item in groupOptions"
                                            :key="item.groupId"
                                            :label="item.groupName"
                                            :value="item.groupId"
                                        >
                                        </el-option>
                                      </el-select>
                                    </el-form-item>-->

                  <el-form-item
                      label="文档归属"
                      prop="depend"
                      style="width: 100%;"
                  >
                    <el-select
                        v-model="form.depend"
                        style="width: 250px"
                        placeholder="请选择项目"
                        clearable
                        :disabled="!enable"
                    >
                      <el-option
                          v-for="item in projectOptions"
                          :key="item.divisionId"
                          :label="`${item.projectName}-${item.divisionName}`"
                          :value="item.divisionId"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-row>
                <el-row style="width: 100%;">
                  <el-col :span="24">
                    <el-form-item
                        label="文档标签"
                        prop="label"
                        style="display: flex;justify-content: space-between ; width: 50%;"
                    >
                      <el-select
                          v-model="documentLabels"
                          placeholder="请选择文档标签"
                          style="width: 250px"
                          multiple
                          filterable
                          clearable
                          v-if="enable"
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
                                <el-icon @click="submitLabel"><Select/></el-icon>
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
                        </el-option>
                      </el-select>
                      <el-row v-else style="width: 100%">
                        <el-tag v-if="form.labels.length" v-for="item in form.labels" style="margin-left: 10px">
                          {{ item.label }}
                        </el-tag>
                        <span v-else>N/A</span>
                      </el-row>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row style="width: 100%;">
                  <el-form-item
                      label="文档备注"
                      prop="brief"
                      style="width: 100%;"
                  >
                    <el-input
                        v-model="form.brief"
                        type="textarea"
                        style="width: 100%"
                        :disabled="!enable"
                    ></el-input>
                  </el-form-item>
                </el-row>

                <el-row style="width: 100%">
                  <el-col :span="12">
                    <el-form-item
                        label="当前版本"
                        prop="version"
                        style="width: 100%;"
                    >
                      <el-select
                          v-model="form.version"
                          style="width: 250px"
                          :disabled="!enable"
                          @change="selectVersionChange()"
                      >
                        <el-option
                            v-for="item in versionOptions"
                            :key="item.id"
                            :label="item.value"
                            :value="item.value"
                        >
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12" style="display: flex; ">
                    <el-form-item
                        label="版本备注"
                        prop="versionBrief"
                    >
                      <el-input
                          v-model="form.versionBrief"
                          style="width: 100%"
                          :disabled="!enable"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-row style="width: 100%">
                    <el-form-item
                        label="文档资源"
                        prop="file"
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
                          style="width: 250px"
                      >
                        <el-tooltip
                            class="box-item"
                            effect="dark"
                            :content="saveAble ? fileData?.name : form.fileName"
                            placement="bottom"
                        >
                          <el-button type="primary"
                                     :disabled="!enable"
                                     style="width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;"
                          >{{ saveAble ? fileData?.name : form.fileName }}
                          </el-button>
                        </el-tooltip>
                      </el-upload>
                      <el-row style="margin-left: 10px; display: inline-flex; gap: 8px;">
                        <el-upload
                            ref="updateUploadRef"
                            :show-file-list="false"
                            :auto-upload="false"
                            :before-upload="beforeUpload"
                            :on-change="handleUpdateChange"
                            :on-exceed="handleExceed"
                            :limit="1"
                        >
                          <el-button
                              circle
                              type="warning"
                              :disabled="!enable"
                              icon="Upload"
                          ></el-button>
                        </el-upload>

                        <el-button v-if="!saveAble"  circle icon="Download" @click="downloadFile()"></el-button>
                        <el-button v-else circle icon="CloseBold" @click="deleteUpload()"></el-button>
                      </el-row>
                    </el-form-item>
                  </el-row>
                </el-row>
              </div>
            </el-row>
          </el-card>

          <CustomTitle title="历史版本"/>
          <el-card style="width: 95%; margin-top: 10px">
            <el-col style="width: 100%; justify-content: space-between;">
              <el-row>
                <el-table
                    :data="data_version"
                    style="width: 100%"
                >
                  <el-table-column
                      prop="version"
                      label="版本"
                      width="180"
                  >
                    <template #default="scope">
                      <span>{{
                          scope.row.version
                        }}</span>
                    </template>
                  </el-table-column>

                  <el-table-column
                      prop="brief"
                      label="版本备注"
                      width="180"
                  >

                  </el-table-column>

                  <el-table-column
                      prop="file.fileId"
                      label="文件ID"
                      width="180"
                  >
                  </el-table-column>

                  <el-table-column
                      prop="file.fileName"
                      label="文件名称"
                      width="180"
                  >
                  </el-table-column>

                  <el-table-column
                      prop="file.fileName"
                      label="文件名称"
                      width="180"
                  >
                  </el-table-column>

                  <el-table-column
                      prop="file.fileType"
                      label="文件类型"
                      width="180"
                  >
                  </el-table-column>

                  <el-table-column
                      prop="file.fileSize"
                      label="文件大小"
                      width="180"
                  >

                  </el-table-column>

                  <el-table-column
                      prop="file.createdTime"
                      label="版本更新时间"
                      width="180"
                  >
                    <template v-slot:default="scope">
                      <span>{{
                          CommonUtil.formatUTCDateString(scope.row.updateTime).slice(0, -9)
                        }}</span>
                    </template>
                  </el-table-column>

                  <el-table-column
                      prop="file.createdUser.realName"
                      label="文件修改用户"
                      width="180"
                  >
                  </el-table-column>


                  <el-table-column
                      label="操作"
                      align="center"
                      prop="brief"
                      fixed="right"
                      width="100"
                  >
                    <template v-slot:default="scope">
                      <el-button
                          size="small"
                          style="width: 40%"
                          @click="versionDetail(scope.row.version)"
                      >详情
                      </el-button>
                    </template>
                  </el-table-column>
                </el-table>
              </el-row>
            </el-col>

            <!-- 分页组件 -->
            <el-row class="pagination-container">
              <el-pagination
                  :current-page="form_version.page"
                  :page-size="form_version.limit"
                  :page-sizes="pageSizes"
                  :total="versionTotal"
                  size="small"
                  layout="total, sizes, prev, pager, next, jumper"
                  @current-change="handleCurrentChange"
                  @size-change="handleSizeChange"
              />
            </el-row>
          </el-card>
        </el-form>

        <el-dialog
            v-model="isShowDetail"
            :destroy-on-close=true
            :close-on-click-modal="false"
        >
          <DocumentVersionInfo :versionInfo="versionInfo" :documentName="form.documentName" :documentType="formType" :divisionId="divisionId"
                               @getData="getData" @closeVersionInfo="closeVersionInfo" ></DocumentVersionInfo>

        </el-dialog>

        <el-dialog
            v-model="dialogVisible"
            style="width: 400px; border-radius: 10px"
            center
            align-center
            :show-close="false"
            :close-on-click-modal="false"
            :close-on-press-escape="false"
            destroy-on-close
        >
          <template #header>
            <span style="margin-top: 10px">{{ fileData ? '请选择本次更新的版本号' : '文档信息更新' }}</span>
          </template>
          <el-col>
            <br>
            <el-col>

              <el-checkbox v-model="dialogData.isNewVersion"
                           style="display: flex; width: 200px"
                           :disabled=setCurrentVersion>
                <el-icon :color="'#f6d92e'">
                  <InfoFilled/>
                </el-icon>
                作为新版本保存
              </el-checkbox>

              <el-checkbox v-model="dialogData.isSetCurrentVersion"
                           v-if="dialogData.isNewVersion ||fileData"
                           style="display: flex; width: 200px">
                <el-icon :color="'#f6d92e'">
                  <InfoFilled/>
                </el-icon>
                设置该版本为当前文档版本
              </el-checkbox>
              <el-input
                  v-if="dialogData.isNewVersion ||fileData"
                  v-model="newVersion"
                  type="number"
                  style="width: 50%;height: 100%"
              >
              </el-input>
            </el-col>


          </el-col>
          <template #footer>
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-button @click="dialogVisible = false" style="margin-right: 30px">取消</el-button>
              </el-col>
              <el-col :span="12">
                <el-button @click="submitVersion()" style="margin-right: 30px">确认</el-button>
              </el-col>
            </el-row>
          </template>
        </el-dialog>
      </el-col>
    </el-container>
  </el-col>
</template>


<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {
  getGruops,
  getMaxVersion,
  infoDocument,
  infoDocumentVersion,
  infoWithVersion,
  listDocumentVersion,
  updateDocument,
  updateDocumentWithFile,
} from "@/api/DocumentApi";
import DocumentEntity from "@/model/entity/DocumentEntity";
import type {SampleProject} from "@/model/entity/SampleProject";
import {getSampleProject, updateProject} from "@/api/ProjectApi";
import {
  ElMessage,
  ElMessageBox,
  type FormInstance,
  type FormRules, genFileId, type UploadFile,
  type UploadInstance,
  type UploadProps, type UploadRawFile
} from "element-plus";
import DocumentVersionEntity from "@/model/entity/DocumentVersionEntity";
import DocumentVersionInfo from "@/views/project/components/DocumentVersionInfo.vue";
import {getLabels, saveLabel} from "@/api/LabelApi";
import CommonUtil from "@/utils/CommonUtil";
import Constants from "@/model/constants/Constants";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {InfoFilled} from "@element-plus/icons-vue";
import {uploadFileInChunks} from "@/api/FileApi";
import ApiConstants from "@/model/constants/ApiConstants";
import { Upload, Download, CloseBold } from '@element-plus/icons-vue'

const props = defineProps<{
  documentId: string;
  divisionId: string;
}>();
const divisionId = ref<string>('')

const emit = defineEmits(['back'])

const form = ref<DocumentEntity>(
    {
      documentId: '',
      documentName: '',
      type: '11',
      group: {
        groupId: '',
        groupName: ''
      },
      depend: '',
      brief: '',
      labels: [],
      version: 0,
      versionBrief: '',
      fileId: '',
      fileName: '',
      fileType: 0,
      fileSize: '',
      updateTime: new Date,
      updateUser: {
        userId: '',
        username: '',
        realName: '',
      }
    }
)

const form_version = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const pageSizes = ref([10, 20, 30, 40, 50]);

const versionTotal = ref<number>(0);

const formType = ref<string>('')

const original = ref<DocumentEntity>(
    {
      documentId: '',
      documentName: '',
      type: '11',
      group: {
        groupId: '',
        groupName: ''
      },
      depend: '',
      brief: '',
      labels: [],
      version: 0,
      versionBrief: '',
      fileId: '',
      fileName: '',
      fileType: 0,
      fileSize: '',
      updateTime: new Date,
      updateUser: {
        userId: '',
        username: '',
        realName: '',
      }
    }
)

const data_version = ref<DocumentVersionEntity[]>([
  {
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
  }
])

const versionInfo = reactive<DocumentVersionEntity>({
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
})

const uploadRef = ref<UploadInstance>()

const fileData = ref<UploadFile | undefined>()

const saveAble = ref<boolean>(false)

const isShowDetail = ref<boolean>(false);

const documentLabels = ref<string[]>([]);

const isAdding = ref<boolean>(false)

const labelForm = ref<string>('')

const documentTypeOptions = ref<
    { id: number; value: string; serial: string }[]
>([
  {id: 11, value: "project-manager", serial: '项目管理文档'},
  {id: 18, value: "project-quality", serial: '客户产品资料'},
  {id: 12, value: "project-requirement", serial: '需求文档'},
  {id: 13, value: "project-design", serial: '设计文档'},
  {id: 14, value: "project-development", serial: '开发文档'},
  {id: 15, value: "project-test", serial: '测试文档'},
  {id: 17, value: "project-acceptance", serial: '验收交付文档'},
  {id: 16, value: "project-other", serial: '其它'},
])

const projectOptions = ref<SampleProject[]>([])

const versionOptions = ref<{
  id: string;
  value: string;
}[]>([])

const labelOptions = ref<{
  labelId: string;
  label: string;
}[]>([])

const groupOptions = ref<{
  groupId: string;
  groupName: string
}[]>([])

const formRef = ref<FormInstance | null>(null);

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const dialogVisible = ref<boolean>(false);

const dialogData = reactive<{
  isNewVersion: boolean,
  isSetCurrentVersion: boolean,
}>({
  isNewVersion: false,
  isSetCurrentVersion: true
})

const setCurrentVersion = ref<boolean>(false);

const newVersion = ref<number>(0);

const maxVersion = ref<number>(0);

const formRules = ref<FormRules<string>>({
  'documentName': [{required: true, message: "请输入文档名称", trigger: "blur"}],
  'type': [{required: true, message: "请选择文档类型", trigger: "blur"}],
  'depend': [{required: true, message: "请选择文档归属", trigger: "blur"}],
  'version': [{required: true, message: "请选择当前版本", trigger: "blur"}],
});

const loading = ref(false);

const updateUploadRef = ref<UploadInstance>()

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

function handleCurrentChange(val: number) {
  form_version.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form_version.limit = val;
  getData();
}

function editEnable() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  isEdit.value = !isEdit.value;
  enable.value = !enable.value;

  getMaxVersion(form.value.documentId).then((res) => {
    if (res.code == 200) {
      maxVersion.value = res.version;
      newVersion.value = maxVersion.value + 1;
    }
  })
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
    setCurrentVersion.value = false;
    deleteUpload()
    getData()
  })
}

function closeVersionInfo() {
  isShowDetail.value = false;
  Object.assign(versionInfo, null);
}

function deleteUpload() {
  fileData.value = undefined;
  saveAble.value = false;
  if (uploadRef.value) {
    uploadRef.value.clearFiles();
  }
  if (updateUploadRef.value) {
    updateUploadRef.value.clearFiles();
  }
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

async function submitVersion() {
  loading.value = true;
  try {
    let templateVersion: number = 0;
    let templateFlag: boolean | null = true;

    if (!dialogData.isNewVersion) {
      templateVersion = form.value.version;
      templateFlag = null;
    } else {
      templateVersion = newVersion.value;
      templateFlag = dialogData.isSetCurrentVersion;
    }

    let submitForm = {
      documentId: form.value.documentId,
      documentName: form.value.documentName,
      type: formType.value,
      cluster: form.value.group.groupId,
      depend: form.value.depend,
      version: templateVersion,
      versionBrief: form.value.versionBrief,
      brief: form.value.brief,
      labels: documentLabels.value,
      flag: templateFlag,
    }

    if (fileData.value == undefined) {
      const res = await updateDocument(submitForm);
      if (res.code == 200) {
        dialogVisible.value = false;
        isEdit.value = !isEdit.value;
        enable.value = !enable.value;
        ElMessage.success("修改版本信息成功");
        // 返回并触发刷新
        backList();
      }
    } else {
      CommonUtil.load(true, true);

      const item = fileData.value as UploadFile;
      let templateForm = {
        documentId: form.value.documentId,
        documentName: form.value.documentName,
        type: formType.value,
        cluster: form.value.group.groupId,
        depend: form.value.depend,
        version: newVersion.value,
        versionBrief: form.value.versionBrief,
        brief: form.value.brief,
        labels: documentLabels.value,
        fileId: '',
      }
      if (item.raw) {
        let res = await uploadFileInChunks(formType.value, item.raw, props.divisionId)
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
          const res = await updateDocumentWithFile(templateForm);
          if (res.code == 200) {
            fileData.value = undefined;
            dialogVisible.value = false;
            isEdit.value = !isEdit.value;
            enable.value = !enable.value;
            ElMessage.success("修改版本信息成功");
            setCurrentVersion.value = false;
            dialogData.isNewVersion = false;
            dialogData.isSetCurrentVersion = true;
            // 返回并触发刷新
            backList();
          } else {
            ElMessage.error("修改版本信息失败");
          }
        }
      } else {
        CommonUtil.load(false)
      }
    }
  } catch (error) {
    ElMessage.error("操作失败，请重试");
    console.error(error);
  } finally {
    loading.value = false;
    CommonUtil.load(false);
  }
}

function backList() {
  emit('back', { refresh: true });
}

function selectVersionChange() {
  let temp = {
    documentId: props.documentId,
    version: form.value.version,
  }
  infoWithVersion(temp).then((res) => {
    if (res.code == 200) {
      form.value.versionBrief = res.list.versionBrief;
      form.value.fileName = res.list.fileName;
      form.value.fileId = res.list.fileId;
    }
  })
  //getData();
}

function submitLabel() {
  loading.value = true;
  let submitForm = {
    labelId: '',
    label: labelForm.value
  }
  saveLabel(submitForm).then((res) => {
    if (res.code) {
      initData();
      ElMessage.success('添加标签成功')
      submitForm.labelId = '';
      isAdding.value = false;
    }
  })
  loading.value = false;
}

async function modifyDocument() {
  const valid = await formRef.value?.validate();
  if (valid) {
    if (form.value.version != original.value.version) {
      setCurrentVersion.value = true;
    }
    dialogVisible.value = true;
    if (fileData.value != undefined) {
      dialogData.isNewVersion = true;
      setCurrentVersion.value = true;
    }
  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;
  }
}

function initData() {
  getLabels().then((res) => {
    if (res.code === 200) {
      labelOptions.value = res.list;
    }
  })

  getSampleProject({
    extra: [
      {
        type: "ne",
        field: "divisionStatus",
        value: -1,
      },
    ],
  }).then(res => {
    if (res.code === 200) {
      projectOptions.value = res.list
    }
  })

  getGruops([]).then((res) => {
    if (res.code === 200) {
      groupOptions.value = res.list
    }
  })
}

function versionDetail(version: string) {
  let submitForm = {
    documentId: props.documentId,
    version: version,
  }
  infoDocumentVersion(submitForm).then((res) => {
    if (res.code == 200) {
      Object.assign(versionInfo, res.list);
      isShowDetail.value = true;
    }
  })
}

function getData() {
  infoDocument(props.documentId).then((res) => {
    if (res.code === 200) {
      Object.assign(original.value, res.document) // 查询出的form
      Object.assign(form.value, res.document) // 要修改的form
      formType.value = (documentTypeOptions.value.find((item) => String(item.id) === form.value.type))?.value as string;

      documentLabels.value = res.document.labels.map((val: any) => (val.labelId));
      form_version.extra = [{
        type: "equal",
        field: "documentId",
        value: props.documentId,
      }]
      listDocumentVersion(form_version).then((res) => {
        if (res.code === 200) {
          data_version.value = res.page.list;
          versionTotal.value = res.page.totalCount;
          versionOptions.value = [];
          for (let i = 0; i < data_version.value.length; i++) {
            versionOptions.value.push({
              id: data_version.value[i].versionId,
              value: data_version.value[i].version,
            })
          }
        }
      })
    }
  })
}

watch([() => props.documentId, () => props.divisionId], () => {
  initData()
  getData()
  divisionId.value = props.divisionId;
}, {
  immediate: true,
  deep: true,
})

// 添加新的处理函数，专门处理更新按钮的文件上传
const handleUpdateChange: UploadProps['onChange'] = async (uploadFile: any, uploadFiles: any[]) => {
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
      const baseType = type.split('/')[0];
      return uploadFile.raw.type.startsWith(baseType);
    } else {
      return uploadFile.raw.type === type;
    }
  })) {
    ElMessage.error('不支持的文件类型，请上传 PDF, Word, ZIP 文件')
  } else {
    // 先获取最大版本号
    const res = await getMaxVersion(form.value.documentId);
    if (res.code == 200) {
      maxVersion.value = res.version;
      newVersion.value = maxVersion.value + 1;

      // 设置文件和显示对话框
      fileData.value = uploadFile;
      saveAble.value = fileData.value != undefined && uploadFile.raw.uid != '';
      dialogData.isNewVersion = true;
      setCurrentVersion.value = true;
      dialogVisible.value = true;
    } else {
      ElMessage.error('获取版本号失败，请重试');
      deleteUpload();
    }
  }
}

</script>

<style scoped lang="scss">

.pagination-container {
  background-color: #ffffff;
  z-index: 999;
  padding: 8px 10px;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  justify-content: end;
}

:deep(.el-upload) {
  display: inline-block;
}

:deep(.el-upload-list) {
  display: none;
}

.el-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
</style>