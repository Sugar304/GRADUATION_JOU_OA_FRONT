<template>
  <div :id="element" ref="ele" :style="{ height: height, width: width }"/>
</template>

<script setup lang="ts">
import {type ECharts, type EChartsOption} from 'echarts';
import {ref, watch, onMounted, onBeforeUnmount} from 'vue';
import type {ECBasicOption} from "echarts/types/dist/shared";
import * as echarts from 'echarts';

// 定义props
interface Props {
  width?: string;
  height?: string;
  element: string;
  functionType?: number,
  option: ECBasicOption;
}

const emit = defineEmits(['chartFunction'])

defineExpose({
  resize,
});

const props = withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '100%',
  element: 'element',
  option: () => ({})
});

const ele = ref<HTMLElement | null>(null);
let myChart: ECharts;
let timer: NodeJS.Timeout | undefined = undefined

// 初始化echarts
const initChart = (): void => {
  console.log("=============IIbjhsfjgh"+props.element)
  if (myChart) {
    myChart.dispose();
  }
  // myChart.value = echarts.init(ele.value);
  myChart = echarts.init(document.getElementById(props.element), null, {devicePixelRatio: 2});
  if (props.functionType == 1) {
    onEvent();
  } else if (props.functionType == 2) {
    showDialog();
  } else if (props.functionType == 12) {
    onEvent();
    showDialog();
  }
  // 拿到option配置项，渲染echarts
  myChart?.setOption(props.option, true);

  console.log("after initChart")
};

//监听事件
function onEvent() {
  if (myChart) {
    myChart.on('click', (params) => {
      // 获取 x 轴的名称（即点击的柱状图的类别）
      const clickedData = params.name;
      // 获取 y 轴的数值（即点击柱状图的对应值）
      const yValue = params.value;

      // 打印详细信息
      console.log(`点击了：${clickedData}`);
      console.log(`对应的 y 值是：${yValue}`);

      // 获取点击的系列和数据点的索引
      let seriesIndex = params.seriesIndex;
      let dataIndex = params.dataIndex;

      // 高亮点击的点
      myChart.dispatchAction({
        type: 'highlight',        // 高亮
        seriesIndex: seriesIndex, // 指定系列
        dataIndex: dataIndex      // 指定数据点
      });

      emit('chartFunction',params)
    });
  } else {
    console.error('myChart 未初始化');
  }
}



//关闭tooltip
function showDialog() {
  if (myChart) {
    myChart.on('click', (params) => {
      console.log("click__series_seriesIndex__"+params.seriesIndex);
      console.log("click__series_seriesName__"+params.seriesName);
      console.log("click__series_dataIndex__"+params.dataIndex);
      // 如果点击的是图表区域（没有点击到具体的数据点），则关闭 Tooltip
      console.log("chartFunction__")
      emit('chartFunction',params)
    });
  } else {
    console.error('myChart 未初始化');
  }
}

// 重新渲染echarts
function resize() {
  console.log("===============IIIi")
  timer = setTimeout(() => {
    if (myChart) {
      console.log("_____________")
      myChart.resize();
    }
    console.log("_____________222")

  }, 500);
};

watch(() => props.option, () => {
  initChart();
  }, {
      deep: true
    }
);

onMounted(() => {
  // initChart();
  window.addEventListener('resize', resize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resize);
  if (timer) {
    clearTimeout(timer)
    timer = undefined
  }
})
</script>
