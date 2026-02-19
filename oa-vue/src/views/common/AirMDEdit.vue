<template>
  <MdEditor ref="mdEditor" class="md-editor"
            :model-value="modelValue"
            :toolbars="state.toolbars"
            :footers="['markdownTotal', '=', 0, 'scrollSwitch']"
            @change="onChange"
            @onUploadImg="onUploadImg"
            @error="onError"
  >
    <template #defToolbars>

      <OriginalImg>
        <template #trigger>
          <el-text size="small">IMG</el-text>
        </template>
      </OriginalImg>
      <Mark>
        <template #trigger>
          <el-text size="small">高亮</el-text>
        </template>
      </Mark>
      <Emoji/>
      <!--      <ReadExtension :mdText="state.text" />-->
      <!--      <ExportPDF-->
      <!--          :modelValue="state.text"-->
      <!--          height="700px"-->
      <!--          @onSuccess="onSuccess"-->
      <!--          @onProgress="onProgress"-->
      <!--      />-->


    </template>
  </MdEditor>
</template>

<script setup lang="ts">
import {config, type ExposeParam, MdEditor, type ToolbarNames} from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import {reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {getImg, upload} from "@/api/FileApi";
import ApiConstants from "@/model/constants/ApiConstants";
import {Emoji, Mark, OriginalImg, ExportPDF} from '@vavt/v3-extension';
import '@vavt/v3-extension/lib/asset/style.css';
import '@vavt/v3-extension/lib/asset/OriginalImg.css';
import MarkExtension from 'markdown-it-mark'

const props = defineProps<{
  modelValue: string
}>()

config({
  markdownItConfig(md) {
    md.use(MarkExtension);
  }
});

const emit = defineEmits(['update:modelValue']);

const mdEditor = ref<ExposeParam>()

const state = reactive<{
  toolbars: ToolbarNames[];
}>({
  toolbars: [
    'bold',
    'underline',
    'italic',
    'strikeThrough',
    '-',
    'title',
    'sub',
    'sup',
    'quote',
    'unorderedList',
    'orderedList',
    'task',
    '-',
    'codeRow',
    'code',
    'link',
    'image',
    'table',
    'mermaid',
    'katex',
    0,
      1,
      2,
    '-',
    'revoke',
    'next',
    'save',
    '=',
    'prettier',
    'pageFullscreen',
    'fullscreen',
    'preview',
    'previewOnly',
    'htmlPreview',
    'catalog',
    'github'
  ]
});

let alt: string | null = null

const srcPath = ref<string>()

function onChange(value: string) {
  emit('update:modelValue', value);
}

const beforeUpload = (file: any) => {
  const validImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];
  // 检查文件类型是否是图片
  const isValidType = validImageTypes.includes(file.type);
  // 5MB 大小限制
  const maxSizeInBytes = 10 * 1024 * 1024;
  const isValidSize = file.size <= maxSizeInBytes;
  return isValidType && isValidSize;
};

async function onUploadImg(files: Array<File>, callback: (urls: string[] | {
  url: string;
  alt: string;
  title: string
}[]) => void) {
  if (files && files.length) {
    if (!alt) {
      alt = await getImg('300011');
    }
    const urls: { url: string; alt: string; title: string }[] = []
    for (const item of files) {
      if (beforeUpload(item)) {
        const res = await upload(ApiConstants.FILE_IMGHOST, item)
        if (res.code === 200) {
          const url = getImg(res.file)
          srcPath.value = url
          urls.push({
            url: url,
            alt: alt,
            title: 'test'
          })
        }
      } else {
        ElMessage.error('请上传不超过10MB的图片文件(jpeg, png, gif, bmp, webp)')
      }
    }
    callback(urls)
  }
}

function onError(err: { name: 'Cropper' | 'fullscreen' | 'prettier' | 'overlength'; message: string }) {}

// const onProgress = ({ ratio }: any) => {
//   if (updateRatio) {
//     updateRatio(`Progress: ${ratio * 100}%`);
//   } else {
//     const { close, update } = message.info(`Progress: ${ratio * 100}%`, {
//       zIndex: 999999,
//       duration: 0
//     });
//
//     updateRatio = update;
//     closrRatio = close;
//   }
// };
//
// const onSuccess = () => {
//   closrRatio();
//
//   setTimeout(() => {
//     updateRatio = undefined;
//   }, 100);
//
//   message.success('Export successful.', {
//     zIndex: 999999
//   });
// };
</script>

<style scoped lang="scss">
.md-editor {
  width: 100%;
  height: 100%;
  min-height: 240px;
}
</style>