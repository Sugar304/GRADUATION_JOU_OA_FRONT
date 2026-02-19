<template>
  <div style="border-color: #0E87F7" id="zxczc">
    <div :id="id"
         style="position: relative;
          width: 100%;
          height: 100%;
          background-color: #0E87F7;
          border: 1px solid red; "
         @wheel="onWheel"
    >
    </div>
    <div class="pdfHeander flex">
      <el-button
          class="ml10"
          size="small"
          @click="goToOther('prev')"
          :disbled="currentPage < 2"
      >上一页
      </el-button>
            <span class="ml10">{{ currentPage }} / {{ state.pdfPages }}页</span>
      <el-button
          class="ml10"
          size="small"
          @click="goToOther('next')"
          :disbled="currentPage == state.pdfPages"
      >下一页
      </el-button
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import {nextTick, onMounted, reactive, ref, watch} from "vue";
import {getPdf} from "@/api/FileApi";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const props = defineProps<{
  id: string,
  fileType: string
  fileId: string,
}>();

let pdfDoc: any = null;

const state = reactive({
  // 总页数
  pdfPages: 1,
  // 页面缩放
  pdfScale: 0.7,
})

const currentPage = ref<number>(0);

async function getPDFData(pdfData: ArrayBuffer) {

  if (!pdfData || pdfData.byteLength === 0) {
    console.error("❌ pdfData 为空！");
    return;
  }

  await nextTick(); // 等待 DOM 更新
  await pdfjsLib.getDocument({data: pdfData}).promise.then((pdf) => {
    pdfDoc = pdf
    // 获取pdf文件总页数
    state.pdfPages = pdf.numPages;
    currentPage.value = 1;
    console.log("PDF 加载成功，页数:", pdf.numPages);
    // 清空容器中的所有 HTML 内容
    const container = document.getElementById(props.id);
    if (container) {
      container.innerHTML = '';
    }
    renderPage(currentPage.value); // 按顺序渲染每一页

  }).catch((error: any) => {
    console.error('Error getDocument', error);
  });
}


function renderPage(num: number) {
  if (!pdfDoc) {
    console.error('PDF document is not available.');
    return;
  }

  pdfDoc.getPage(num).then((page: any) => {
    // 计算视口（根据缩放比例调整大小）
    const viewport = page.getViewport({scale: state.pdfScale});
    console.log(`渲染第 ${num} 页, viewport:`, viewport);

    // 获取容器
    const container = document.getElementById(props.id);
    if (!container) {
      console.error(`未找到容器: ${props.id}`);
      return;
    }

    // 检查是否已有该页的 canvas（防止重复添加）
    let canvas = document.querySelector(`#pdf-canvas-${num}`) as HTMLCanvasElement;
    if (!canvas) {
      // 不存在则创建 canvas
      canvas = document.createElement('canvas');
      canvas.id = `pdf-canvas-${num}`;
      canvas.style.marginBottom = "10px"; // 每页间距
      container.appendChild(canvas);
    }

    // 设置 canvas 大小
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    // 获取 2D 渲染上下文
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error(`无法获取第 ${num} 页 canvas 上下文`);
      return;
    }

    // 渲染 PDF 页面到 canvas
    const renderContext = {canvasContext: ctx, viewport: viewport};
    page.render(renderContext).promise.then(() => {
      console.log(`✅ 第 ${num} 页渲染完成`);
    }).catch((error: any) => {
      console.error(`❌ 渲染第 ${num} 页时出错:`, error);
    });

  }).catch((error: any) => {
    console.error(`❌ 获取第 ${num} 页失败:`, error);
  });
}


function goToOther(value: string) {
  let originPage = currentPage.value;
  switch (value) {
    case 'prev':
      if (currentPage.value > 1) {
        originPage--;
      }
      break;
    case 'next':
      originPage++;
      break;
    default:
      break;
  }


  if (originPage != currentPage.value && originPage <= state.pdfPages && originPage > 0) {
    currentPage.value = originPage

    const container = document.getElementById(props.id);
    if (container) {
      container.innerHTML = ''; // 清空内容
    }
    renderPage(originPage);
  }

}


// 滚轮事件处理函数
function onWheel(event: WheelEvent) {
  // 阻止默认滚动行为，防止页面滚动
  event.preventDefault();

  // 设置缩放的增量
  const zoomIncrement = 0.1;

  // 向上滚动（放大）或向下滚动（缩小）
  if (event.deltaY < 0) {
    // 放大
    state.pdfScale = Math.min(state.pdfScale + zoomIncrement, 3); // 设置最大缩放为 3
  } else if (event.deltaY > 0) {
    // 缩小
    state.pdfScale = Math.max(state.pdfScale - zoomIncrement, 0.1); // 设置最小缩放为 0.1
  }
}

watch(() => state.pdfScale, async () => {
  if (pdfDoc) {
    // 清空容器中的所有 HTML 内容
    const canvas = document.querySelector(`#pdf-canvas-${currentPage.value}`) as HTMLCanvasElement;
    if (canvas) {
      canvas.remove(); // 删除当前页的 canvas
    }

    renderPage(currentPage.value); // 按顺序渲染每一页
  }
}, {immediate: true});


watch(() => props.fileId, async () => {
  console.log("pdf_change____"+ props.fileId + "__fileType__" + props.fileType)
  if (props.fileId && props.fileId !== '' && props.fileType === 'PDF') {
    const response = await getPdf(props.fileId);
    getPDFData(response.data);
  }
}, {
  immediate: true
})


watch(() => props.fileType, (newValue, oldValue) => {
  console.log( "_pdf__fileType__" + props.fileType+"pdf_change____"+ props.fileId )
}, {
  immediate: true
})
</script>


<style scoped lang="scss">

canvas {
  display: block;
  margin: 0 auto;
  border: 1px solid #000; /* 临时加个边框看看是否显示 */
  background-color: #f0f0f0; /* 临时加个背景色帮助查看 */
}
</style>