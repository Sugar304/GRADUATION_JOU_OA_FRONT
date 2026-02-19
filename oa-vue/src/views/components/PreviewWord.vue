<template>
  <div class="viewer-container">
    <!-- 用于显示 Word 文件的 div -->
    <div :id="id" ref="viewer"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch, nextTick } from "vue";
import { getWord } from "@/api/FileApi";
import * as mammoth from "mammoth";

// 导入 viewerjs
import ViewerJS from "viewerjs";  // 导入 ViewerJS

const props = defineProps<{
  id: string;
  fileType: string;
  fileId: string;
}>();

// 用于存储解析后的 HTML 内容
const htmlContent = ref<string>("");

// 获取文件并渲染
async function getWordData(wordData: ArrayBuffer) {
  if (!wordData || wordData.byteLength === 0) {
    console.error("❌ wordData 为空！");
    return;
  }

  await nextTick(); // 等待 DOM 更新

  // 使用 mammoth 解析 word 文件数据
  try {
    const { value } = await mammoth.convertToHtml({ arrayBuffer: wordData });
    htmlContent.value = value; // 将 HTML 内容保存到 ref 中

    // 使用 ViewerJS 渲染文件
    initializeViewer(htmlContent.value);
  } catch (error) {
    console.error("❌ 解析 Word 文件时出错:", error);
  }
}

// 初始化 ViewerJS
function initializeViewer(htmlContent: string) {
  const viewerElement = document.querySelector(`#${props.id}`);
  if (viewerElement) {
    // 将解析的 HTML 内容插入到 div 中
    viewerElement.innerHTML = htmlContent;

    // 现在初始化 ViewerJS 进行显示
    new ViewerJS(viewerElement);  // 初始化并显示文件
  }
}

// 监听 fileId 变化，加载新的 Word 文件
watch(
    () => props.fileId,
    async () => {
      if (props.fileId && props.fileType === "WORD") {
        const response = await getWord(props.fileId); // 假设此 API 用于获取 Word 文件的流
        getWordData(response.data);
      }
    },
    { immediate: true }
);
</script>

<style scoped lang="scss">
.viewer-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 10px;
  border: 1px solid #ddd;
}
</style>
