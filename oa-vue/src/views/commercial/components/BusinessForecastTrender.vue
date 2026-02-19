<template>
  <ECharts ref="echarts" element="chart-contract-info" :option="option" height="100%" width="100%"></ECharts>
</template>

<script setup lang="ts">
import ECharts from "@/components/ReEcharts/index.vue";
import {nextTick, onMounted, reactive, ref} from "vue";
import {listSampleForecast} from "@/api/BusinessContractApi";

defineExpose({
  getData
})

const props = defineProps<{
  contract: any;
}>()

const echarts = ref()

const colors = ['#5470C6', '#91CC75', '#EE6666'];

const option = reactive({
  color: colors,
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross'
    }
  },
  grid: {
    right: '20%'
  },
  toolbox: {
    feature: {
      dataView: {show: true, readOnly: false},
      restore: {show: true},
      saveAsImage: {show: true}
    }
  },
  legend: {
    data: ['新签合同额', '收入', '利润']
  },
  dataZoom: [
    {
      type: 'slider',
      xAxisIndex: 0,
      // yAxisIndex: 0,
      show: false,
      width: 10,      // 设置滚动条的宽度
      right: 0,       // 将滚动条固定在右边
      startValue: 0,
      endValue: 10,
      handleSize: 10,
      handleStyle: {
        color: '#a6c84c',
        borderColor: '#ffffff',
        borderWidth: 1
      },
      textStyle: {
        color: '#333'
      },
      zoomLock: true,
      disabled: true
    },
    {
      // 没有下面这块的话，只能拖动滚动条，
      // 鼠标滚轮在区域内不能控制外部滚动条
      type: "inside",
      xAxisIndex: 0,
      // yAxisIndex: 0,
      zoomOnMouseWheel: false,
      moveOnMouseMove: true,
      moveOnMouseWheel: true,
    }
  ],
  xAxis: [
    {
      type: 'category',
      axisTick: {
        alignWithLabel: true
      },
      // prettier-ignore
      data: []
    }
  ],
  yAxis: [
    {
      type: 'value',
      name: '新签合同额',
      position: 'right',
      alignTicks: true,
      axisLine: {
        show: true,
        lineStyle: {
          color: colors[0]
        }
      },
      axisLabel: {
        formatter: '{value} w'
      }
    },
    {
      type: 'value',
      name: '收入',
      position: 'right',
      alignTicks: true,
      offset: 80,
      axisLine: {
        show: true,
        lineStyle: {
          color: colors[1]
        }
      },
      axisLabel: {
        formatter: '{value} w'
      }
    },
    {
      type: 'value',
      name: '利润',
      position: 'left',
      alignTicks: true,
      axisLine: {
        show: true,
        lineStyle: {
          color: colors[2]
        }
      },
      axisLabel: {
        formatter: '{value} w'
      }
    }
  ],
  series: [
    {
      name: '新签合同额',
      type: 'line',
      data: []
    },
    {
      name: '收入',
      type: 'line',
      yAxisIndex: 1,
      data: []
    },
    {
      name: '利润',
      type: 'line',
      yAxisIndex: 2,
      data: []
    }
  ]
})

const extra = ref<any[]>([])

function getData() {
  listSampleForecast(props.contract.contractId, {
    extra: extra.value
  }).then(res => {
    if (res.code === 200) {
      option.xAxis[0].data = res.list.map((val: any) => val.date)
      option.series[0].data = res.list.map((val: any) => val.amount)
      option.series[1].data = res.list.map((val: any) => val.income)
      option.series[2].data = res.list.map((val: any) => val.profit)
    }
  })
}

onMounted(async () => {
  nextTick().then(() => {
    echarts.value.resize();
  })
  getData()
})
</script>

<style scoped lang="scss">

</style>