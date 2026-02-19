<template>
  <el-col>
    <el-upload
        v-model:file-list="pageInfo.list"
        list-type="picture-card"
        :auto-upload="false"
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"
        :on-change="uploadFile"
        :before-remove="beforeRemove"
    >
      <el-icon>
        <Plus/>
      </el-icon>

      <template #file="{ file }">
        <div>
          <img class="el-upload-list__item-thumbnail" :src="file.url" alt=""/>
          <span class="el-upload-list__item-actions">
          <span
              class="el-upload-list__item-preview"
              @click="handlePictureCardPreview(file)"
          >
            <el-icon><zoom-in/></el-icon>
          </span>
          <span
              class="el-upload-list__item-delete"
              @click="handleCopy(file)"
          >
            <el-icon><CopyDocument/></el-icon>
          </span>
          <span
              class="el-upload-list__item-delete"
              @click="handleRemove(file, [])"
          >
            <el-icon><Delete/></el-icon>
          </span>
        </span>
        </div>
      </template>
    </el-upload>

    <el-dialog v-model="dialogVisible">
      <img :src="dialogImageUrl" alt="Preview Image" style="width: 100%; height: auto"/>
    </el-dialog>
  </el-col>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from 'vue'
import {Plus} from '@element-plus/icons-vue'

import {ElMessage, ElMessageBox, type UploadFile, type UploadProps, type UploadUserFile} from 'element-plus'
import {delFile, getImg, listFileOfMine, upload} from "@/api/FileApi";
import {deleteAsset} from "@/api/AssetApi";
import ApiConstants from "@/model/constants/ApiConstants";

const props = defineProps<{
  activeTab: string,
}>()


const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 24,
  extra: [{
    type: 'equal',
    field: 'fileGroup',
    value: 4
  }],
});

const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: UploadUserFile[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const dialogImageUrl = ref('')
const dialogVisible = ref(false)

const handleCopy = async (file: UploadFile) => {
  const { protocol, hostname, port } = window.location;
  await navigator.clipboard?.writeText(`${protocol}//${hostname}:${port}${file.url}`);
  ElMessage.success("复制成功")
}

const beforeRemove: UploadProps['beforeRemove'] = (uploadFile, uploadFiles) => {
  return ElMessageBox.confirm("确定删除该资产?", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(() => {
    return true
  }).catch(() => {
    return false
  });
}

const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  delFile(uploadFile.uid).then((res) => {
    if (res.code == 200) {
      ElMessage.success("删除成功")
      getData()
    }
  })
}

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

function uploadFile(file: UploadFile) {
  upload(ApiConstants.FILE_IMGHOST, file.raw).then(res => {
    if (res.code == 200) {
      ElMessage.success("上传成功")
      getData()
    }
  })
}

function getData() {
  listFileOfMine(form).then(res => {
    if (res.code === 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list.map((val: any) => ({
        uid: val.fileId,
        name: val.fileName,
        url: getImg(val.fileId)
      }));
    }
  })
}

watch(() => props.activeTab, () => {
  if (props.activeTab == 'img-host') {
    getData()
  }
})
</script>