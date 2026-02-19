<template>
  <div ref="container">
    <el-table :data="table[currentSheet].data"
              :span-method="spanMethod"
              :cell-style="getCellStyle" border v-loading="loading" element-loading-text="拼命加载中"
              style="width: 100%; height: 100%;">
      <el-table-column
          v-for="(col, index) in table[currentSheet].cols"
          :key="index"
          :prop="col"
          :label="col"
      >
      </el-table-column>
    </el-table>

    <div class="scroll-indicators" v-if="!isEdit">
      <div class="scroll-left" v-show="showLeftButton">
        <el-tooltip :content=' table[currentSheet-1]?.sheetName ? table[currentSheet-1].sheetName : "无数据" '>
          <el-button circle
                     style="width: 50px; height: 50px; background-color: rgba(189,189,189,0.29); border-width: 2px"
                     @click.prevent="infoNextTo('previous')">
            <img src="../../assets/img/ic_right.svg" style=" width: 100%; transform: scaleX(-1);">
          </el-button>
        </el-tooltip>
      </div>
      <div class="scroll-right" v-show="showRightButton">
        <el-tooltip :content=' table[currentSheet+1]?.sheetName ? table[currentSheet+1].sheetName : "无数据" '>
          <el-button circle
                     style="width: 50px; height: 50px; background-color: rgba(189,189,189,0.29); border-width: 2px"
                     @click.prevent="infoNextTo('next')">
            <img src="../../assets/img/ic_right.svg" style="width: 100%; ">
          </el-button>
        </el-tooltip>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">


import {onMounted, onUnmounted, ref, watch} from "vue";
import {parseExcelFile, type TableRow} from "@/utils/ExcelUtil";
import {downloadChunk} from "@/api/FileApi";

const container = ref<HTMLDivElement | null>(null)

const props = defineProps<{
  fileId: string;
}>();

const table = ref<{
  sheetName: string,
  cols: string[],
  data: TableRow[],
  cellStyles: any | {},
  cellMerges: any | {}
}[]>([{
  sheetName: '',
  cols: [],
  data: [],
  cellStyles: {},
  cellMerges: {}
}]);

const currentSheet = ref<number>(0);

const isEdit = ref<boolean>(false);

const showLeftButton = ref(false);

const showRightButton = ref(false);

const loading = ref<boolean>(false);

const spanMethod = ({row, column, rowIndex, columnIndex}: any) => {
  const cellKey = `${rowIndex}-${columnIndex}`
  const cellMerge = table?.value[currentSheet.value]?.cellMerges?.[cellKey]
  if (cellMerge) {
    return {
      rowspan: cellMerge.rowspan,
      colspan: cellMerge.colspan,
    }
  }
  return {rowspan: 1, colspan: 1}
};

const getCellStyle = ({row, column, rowIndex, columnIndex}: any) => {
  const cellKey = `${rowIndex}-${columnIndex}`
  const cellStyles = table.value[currentSheet.value]?.cellStyles
  if (cellStyles) {
    return cellStyles[cellKey] || null
  }
};

const parseExcel = async (blob: Blob) => {
  const data = await parseExcelFile(blob)
  Object.assign(table.value, data)
};


function infoNextTo(type: string) {
  if (type == 'previous' && currentSheet.value > 0) {
    currentSheet.value -= 1;
  } else if (type == 'next' && currentSheet.value < table.value.length - 1) {
    currentSheet.value += 1;
  }
}

async function getData() {
  loading.value = true;
  let flag = await downloadChunk(props.fileId, false,(cur: number, total: number, _fileName: string | null) => {
  }) as {
    fileName: string,
    file: Blob
  };
  if (flag?.file){
    parseExcel(flag.file)
  }
  loading.value = false;
}

// 监听鼠标移动事件
const handleMouseMove = (event: any) => {
  if (container.value) {
    const screenWidth = container.value.offsetWidth;
    const bounding = container.value.getBoundingClientRect()
    const mousePosition = event.clientX;
    const leftThreshold = bounding.left + screenWidth * 0.2; // 左边界阈值
    const rightThreshold = bounding.right - screenWidth * 0.2; // 右边界阈值

    showLeftButton.value = mousePosition <= leftThreshold;
    showRightButton.value = mousePosition >= rightThreshold;
  }
};

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mousemove', handleMouseMove);
})

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove);
})


watch(() => props.fileId, () => {
  if (props.fileId ) {
    getData()
  }
}, {
  immediate: true
})

</script>


<style scoped lang="scss">

.scroll-indicators {
  position: fixed;
  width: 100%;
  display: flex;
  z-index: 9999;
  align-items: center;
  pointer-events: none; /* 防止干扰父组件内部元素 */

  .scroll-left,
  .scroll-right {
    position: fixed;
    top: 60%;
    transform: translateY(-30%);
    pointer-events: all; /* 允许按钮可点击 */
    opacity: 1;
    transition: opacity 0.3s;
    width: 25%;
  }

  .scroll-left {
    margin-left: 3%;
    //width: 25%; /* 设置为父组件宽度的30% */

    .a {
      width: 100%;
      height: 100%;
    }
  }

  .scroll-right {
    left: 81%;
    margin-left: 8%;
  }

  /* 鼠标悬停时显示按钮 */

  .parent-component:hover .scroll-left,
  .parent-component:hover .scroll-right {
    opacity: 1;
  }

  /* 确保img不会超出a的边界 */

  .scroll-left a img,
  .scroll-right a img {
    width: 100%;
    max-width: 100%; /* 确保图片宽度不超过a元素 */
    height: auto; /* 保持图片的宽高比 */
    display: block; /* 移除img的默认行内间距 */
  }
}
</style>