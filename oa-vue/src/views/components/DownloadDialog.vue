<template>
  <el-dialog :model-value="modelValue"
             :close-on-click-modal="flag !== 0"
             :close-on-press-escape="flag !== 0"
             draggable
             @open="() => handleDialog(true)"
             @close="() => handleDialog(false)"
             style="width: 500px; height: 300px; border-radius: 20px">
    <div class="progress-container" v-loading="loading">
      <el-form style="display: flex; flex-direction: column; align-items: center;">
        <el-form-item label="文件名称">
          <el-text>{{ fileName }}</el-text>

        </el-form-item>
        <el-form-item label="文件大小">
          {{ (size / 1024 / 1024).toFixed(3) }}MB
        </el-form-item>
      </el-form>

      <el-progress type="dashboard" :percentage="percentage" :color="colors"
                   style="display: flex; flex-direction: row; justify-content: center">
        <el-button v-if="flag === 1" type="success" :icon="Check" circle/>
        <el-button v-else-if="flag === -1" type="danger" :icon="Close" circle/>
      </el-progress>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">

import {onMounted, onUnmounted, ref} from "vue";
import {Check, Close} from "@element-plus/icons-vue";
import Constants from "@/model/constants/Constants";
import {download, downloadChunk} from "@/api/FileApi";
import {ElMessage, ElMessageBox} from "element-plus";
import {deleteDivision} from "@/api/ProjectApi";

const props = withDefaults(defineProps<{
  modelValue: boolean,
  colors?: {
    color: string
    percentage: number
  }[]
}>(), {
  colors: (): { color: string; percentage: number; }[] => [
    {color: '#  f56c6c', percentage: 20},
    {color: '#e6a23c', percentage: 40},
    {color: '#5cb87a', percentage: 60},
    {color: '#1989fa', percentage: 80},
    {color: '#6f7ad3', percentage: 100},
  ]
});

const emit = defineEmits(['update:modelValue']);

const flag = ref<number>(0);

const loading = ref<boolean>(true);

const fileName = ref<string>('未命名')

const size = ref<number>(0)

const percentage = ref<number>(0)

const handleDialog = (val: boolean) => {
  if (val) {
    emit('update:modelValue', true)
  } else {
    if (flag.value === 0) {
      ElMessageBox.confirm('取消下载当前文件?', '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        emit('update:modelValue', false)
      })
    } else {
      emit('update:modelValue', false)
    }
  }
}

onMounted(() => {
  window.addEventListener(Constants.EVENT_DOWNLOAD, async (event: any) => {
    loading.value = true
    emit('update:modelValue', true);
    flag.value = await downloadChunk(event.detail.fileId, true,(cur: number, total: number, _fileName: string | null) => {
      loading.value = false
      percentage.value = Number((cur / total * 100).toFixed(2))
      fileName.value = _fileName ?? '未命名'
      size.value = total
    }) as number;
    loading.value = false
  })
})
</script>


<style scoped lang="scss">
.progress-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  justify-content: center;
}
</style>