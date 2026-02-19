<template>
  <el-col class="content">
    <el-row style="width: 100%; height: 500px; justify-content: space-between">
      <el-card style="width: 49%; height: 750px; min-width: 500px">
        <el-row>
          <h3>项目阶段性总结</h3>
          <!--          <el-button style="margin-left: 20px">-->
          <!--            提交总结-->
          <!--          </el-button>-->
        </el-row>
        <el-scrollbar height="650px" style="margin-top: 20px">
          <el-timeline style="width: 90%">
            <el-timeline-item v-for="item in summary"
                              :timestamp="`${CommonUtil.transferUTCDate(item.createdTime).toLocaleDateString()} —— ${item.createdUser.realName}`"
                              placement="top">
              <el-card>
                <div style="width: 100%;display: flex;flex-direction: column; align-items: center">
                  <el-row style="width: 100%; align-items: center; margin-bottom: 4px" justify="space-between">
                    <el-text size="small" style="font-weight: bolder">
                      项目总结:
                    </el-text>
                  </el-row>
                  <el-text
                      style="font-size: 13px; white-space: pre-line; text-align: start; width: 100%; padding: 8px 10px;border-radius: 20px; min-height: 32px; align-content: center; background-color: #ebeef5; margin-bottom: 4px">
                    {{ item.summary }}
                  </el-text>

                  <el-row style="width: 100%; align-items: center; margin-bottom: 4px" justify="space-between">
                    <el-text size="small" style="font-weight: bolder">
                      交付进度:
                    </el-text>
                    <el-progress :percentage="item.delivery ?? 0" stroke-width="8"
                                 style="width: 0; flex-grow: 1; margin-left: 12px"></el-progress>
                  </el-row>
                  <div v-if="item.exposure"
                       style="width: 100%; display: flex; flex-direction: column; align-items: center; margin-bottom: 6px;">
                    <el-row style="width: 100%; align-items: center; margin-bottom: 4px" justify="space-between">
                      <el-text size="small" style="font-weight: bolder; margin-top: 10px">
                        项目风险:
                      </el-text>
                      <el-row style="align-items: center">
                        <span style="font-size: 11px" :style="{color: getExposureStyle(item.exposureLevel).color}">
                          {{ getExposureText(item.exposureLevel) }}
                        </span>
                        <el-icon v-if="item.exposure" :color="getExposureStyle(item.exposureLevel).color">
                          <InfoFilled/>
                        </el-icon>
                      </el-row>
                    </el-row>
                    <div
                        style="display: flex; flex-direction: column; width: 100%; padding: 8px 10px; border-radius: 20px"
                        :style="{backgroundColor: item.backgroundColor, color: item.color}">
                      <el-row>
                    <span style="font-size: 12px; font-weight: bolder;"
                          :style="{backgroundColor: item.backgroundColor, color: item.color}">
                      风险类型:
                    </span>
                        <el-row>
                          <el-tag v-for="(val) in getExposureTypes(item.exposureType)"
                                  style="border-width: 0; margin-left: 4px">
                            {{ val }}
                          </el-tag>
                        </el-row>
                      </el-row>

                      <el-row>
                        <span style="font-size: 12px; font-weight: bolder;"
                              :style="{backgroundColor: item.backgroundColor, color: item.color}">
                          风险说明:
                        </span>
                        <span style="font-size: 12px; font-style: italic; text-align: start; margin-left: 8px">
                          {{ item.exposureStatement }}
                        </span>
                      </el-row>
                    </div>

                    <el-row v-if="item.solution" style="width: 100%; align-items: center; margin-bottom: 4px" justify="space-between">
                      <el-text size="small" style="font-weight: bolder;">
                        解决措施:
                      </el-text>
                    </el-row>
                    <el-text v-if="item.solution"
                             style="font-size: 13px; white-space: pre-line; text-align: start; width: 100%; padding: 8px 10px;border-radius: 20px; min-height: 32px; align-content: center; background-color: #D9F7DD; color:#67C23A; margin-bottom: 4px">
                      {{ item.solution }}
                    </el-text>
                  </div>
                </div>
                <!--                <p>{{ item.summary }}</p>-->
                <!--                <div v-if="item.exposure"-->
                <!--                     style="width: 100%; display: flex; flex-direction: column; align-items: center;">-->

                <!--                  <el-tooltip :content="getExposureTypes(item.exposureType).join(' ')">-->
                <!--                    <el-row style="width: 100%; align-items: center; justify-content: space-between">-->
                <!--                      <el-row style="align-items: center; justify-content: start">-->
                <!--                        <el-icon :color="getExposureStyle(item.exposureLevel).color">-->
                <!--                          <InfoFilled/>-->
                <!--                        </el-icon>-->
                <!--                        <span style="font-size: 12px; margin-left: 4px"-->
                <!--                              :style="{color: getExposureStyle(item.exposureLevel).color}">{{-->
                <!--                            getExposureText(item.exposureLevel)-->
                <!--                          }}</span>-->
                <!--                      </el-row>-->
                <!--                      <el-tag size="small" type="primary">{{ getExposureTypes(item.exposureType)[0] }}</el-tag>-->
                <!--                    </el-row>-->

                <!--                  </el-tooltip>-->

                <!--                  <el-text-->
                <!--                      style="font-size: 12px; text-indent: 2em; font-style: italic; width: 100%; text-align: start; background-color: #f7f8f9; padding-left: 10px; padding-right: 10px; border-radius: 20px">-->
                <!--                    {{ item.exposureStatement }}-->
                <!--                  </el-text>-->
                <!--                </div>-->
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-scrollbar>
      </el-card>
      <el-card style="width: 49%;  height: 750px; min-width: 500px">
        <el-col>
          <h3>项目修改记录</h3>
          <ProjectRecord :activeTab="activeTab" :divisionId="divisionId"></ProjectRecord>

        </el-col>
      </el-card>
    </el-row>
    <!--    <el-row style="width: 100%; height: 300px; justify-content: space-between">-->
    <!--      <el-card style="width: 100%; height: 100%; min-width: 500px">-->
    <!--        <ECharts :option="options_calendar" element="chart_calendar" height="200px" width="100%"></ECharts>-->
    <!--      </el-card>-->
    <!--    </el-row>-->
  </el-col>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {getSummary} from "@/api/ProjectApi";
import CommonUtil from "@/utils/CommonUtil";
import ECharts from "@/components/ReEcharts/index.vue";
import {time as Time} from "echarts"
import {InfoFilled} from "@element-plus/icons-vue";
import ProjectRecord from "@/views/project/components/ProjectRecord.vue";
import {listRecord} from "@/api/Record";

const props = defineProps<{
  divisionId: string,
  activeTab: string
}>()

const summary = ref<any[]>([])

const activeTab = ref<string>('')

const options_calendar = reactive<any>({
  title: {
    top: 30,
    left: 'center',
    text: 'Daily Step Count'
  },
  tooltip: {},
  visualMap: {
    min: 0,
    max: 10000,
    type: 'piecewise',
    orient: 'horizontal',
    left: 'center',
    top: 65
  },
  calendar: {
    top: 120,
    left: 30,
    right: 30,
    cellSize: ['auto', 13],
    range: '2016',
    itemStyle: {
      borderWidth: 0.5
    },
    yearLabel: {show: false}
  },
  series: {
    type: 'heatmap',
    coordinateSystem: 'calendar',
    data: []
  }
})

const options_exposure_type = [
  {label: '人力资源风险', value: 1},
  {label: '技术风险', value: 2},
  {label: '进度风险', value: 3},
  {label: '成本风险', value: 4},
  {label: '范围风险', value: 5},
  {label: '质量风险', value: 6},
  {label: '沟通风险', value: 7},
  {label: '外部风险', value: 8}
]

const exposureOptions = ref<
    { id: number; value: string, color_bg: string, color_font: string }[]
>([
  {id: 0, value: "正常", color_bg: 'rgba(240, 249, 235)', color_font: 'rgba(103, 194, 58)'},
  {id: 1, value: "低风险", color_bg: 'rgba(253, 246, 236)', color_font: 'rgba(231, 166, 68)'},
  {id: 2, value: "中风险", color_bg: 'rgb(255,235,219)', color_font: 'rgba(251,139,27)'},
  {id: 3, value: "高风险", color_bg: 'rgba(254, 240, 240)', color_font: 'rgba(245, 108, 108)'},
])

const options_tree = reactive({
  title: {
    text: 'Disk Usage',
    left: 'center'
  },
  tooltip: {
    formatter: function (info: any) {
      let value = info.value;
      let treePathInfo = info.treePathInfo;
      let treePath = [];
      for (var i = 1; i < treePathInfo.length; i++) {
        treePath.push(treePathInfo[i].name);
      }
      // return [
      //   '<div class="tooltip-title">' +
      //   formatUtil.encodeHTML(treePath.join('/')) +
      //   '</div>',
      //   'Disk Usage: ' + formatUtil.addCommas(value) + ' KB'
      // ].join('');
    }
  },
  series: [
    {
      name: 'Disk Usage',
      type: 'treemap',
      visibleMin: 300,
      label: {
        show: true,
        formatter: '{b}'
      },
      itemStyle: {
        borderColor: '#fff'
      },
      levels: getLevelOption(),
      data: []
    }
  ]
})

function getLevelOption() {
  return [
    {
      itemStyle: {
        borderWidth: 0,
        gapWidth: 5
      }
    },
    {
      itemStyle: {
        gapWidth: 1
      }
    },
    {
      colorSaturation: [0.35, 0.5],
      itemStyle: {
        gapWidth: 1,
        borderColorSaturation: 0.6
      }
    }
  ];
}

function getVirtualData(year: string) {
  const date = Time.parse(year + '-01-01').getTime();
  const end = Time.parse(+year + 1 + '-01-01').getTime();
  const dayTime = 3600 * 24 * 1000;
  const data = [];
  for (let time = date; time < end; time += dayTime) {
    data.push([
      Time.format(time, '{yyyy}-{MM}-{dd}', false),
      Math.floor(Math.random() * 10000)
    ]);
  }
  return data;
}


// 定义一个方法，根据 exposure 值返回对应的文本
function getExposureText(exposure: number) {
  // 使用 find 方法查找匹配的对象
  const exposureOption = exposureOptions.value.find(option => option.id === exposure);
  // 返回匹配对象的 value 属性，如果没有找到则返回空字符串
  return exposureOption ? exposureOption.value : '';
}

function getExposureStyle(exposure: number) {
  let res = {
    backgroundColor: '#ffffff',
    color: '#ffffff'
  }
  for (let e of exposureOptions.value) {
    if (e.id === exposure) {
      res.backgroundColor = e.color_bg
      res.color = e.color_font
    }
  }
  return res
}

function getExposureTypes(exposureType: number[]) {
  return exposureType.map(val => options_exposure_type.find((v: {
    label: string,
    value: number
  }) => v.value === val)?.label)
}

function getData() {
  getSummary(props.divisionId).then(res => {
    summary.value = res.list.map((val: any) => {
      const style = getExposureStyle(val.exposureLevel)
      return {
        ...val,
        backgroundColor: style.backgroundColor,
        color: style.color
      }
    });
  })
}

watch(() => props.activeTab, (newVal, oldVal) => {
  if (newVal == 'summary') {
    getData()
  }
  activeTab.value = props.activeTab
}, {
  immediate: true
})

onMounted(() => {
  options_calendar.series.data = getVirtualData('2024')
})
</script>

<style scoped lang="scss">
.content {
  width: 100%;
  height: 100%;
}


:deep(.el-progress__text) {
  font-size: 12px !important;
}

</style>