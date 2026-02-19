<template>
  <el-col id="container-project" class="container-project">
    <div class="content">
      <div style="width: 100%; display: flex; flex-direction: column; align-items: center">
<!--        <el-card-->
<!--            style="width: 93%; height:100px; border-radius: 8px; background-color: white; display: flex; flex-direction: row"-->
<!--            shadow="never">-->
<!--          <el-row style="width: 100%; display: flex; flex-direction: row; justify-content: space-around;">-->
<!--            <NumberCard-->
<!--                label="用户总数"-->
<!--                :number="numberCardValue_1"-->
<!--                number-color='#333333'-->
<!--                label-color="#999999"-->
<!--                style="flex: 1; display: inline-flex; align-items: center"-->
<!--            />-->

<!--            <NumberCard-->
<!--                label="考勤人员"-->
<!--                :number="numberCardValue_3"-->
<!--                number-color='#333333'-->
<!--                label-color="#999999"-->
<!--                style="flex: 1"-->
<!--            />-->
<!--          </el-row>-->
<!--        </el-card>-->

        <el-card style="width: 93%; height:700px; border-radius: 8px; background-color: white; margin-top: 20px;"
                 shadow="never">
          <ECharts ref="child_2" :option="option_map" element="chart_2" height="700px" width="100%"></ECharts>
        </el-card>

        <div class="chart-container">
          <el-card style="width: 93%; height:550px; border-radius: 8px; background-color: white; margin-top: 20px;"
                   shadow="never">
            <ECharts :option="options_skills_human" element="chart_333" height="520px" width="100%"
                     @chartFunction=showTipDialog :functionType=2></ECharts>

            <div
                v-if="showTooltip"
                class="tooltip-popup"
                :style="{ top: '80px', right: '350px', width:'350px' }"
            >
              <UserTooltipDialog :tooltipData="tooltipData_1" @closeTooltip="closeTooltip"></UserTooltipDialog>
            </div>
          </el-card>
        </div>
      </div>

    </div>
  </el-col>
</template>

<script setup lang="ts">

import {infoLob, listLob} from "@/api/LobApi";
import {onMounted, reactive, ref, watch} from "vue";
import {overviewLastWorkDayAttendance} from "@/api/AttendanceApi";
import NumberCard from "@/views/project/components/NumberCard.vue";
import {getAllDepts, getDeptTree, getUserListBySkill} from "@/api/DeptApi";
import {getSampleUser, getUserByLob} from "@/api/UserApi";
import ECharts from "@/components/ReEcharts/index.vue";
import {prov_city, provinceToCoordinateMap} from "@/utils/Constants";
import {getSampleProject} from "@/api/ProjectApi";
import china_province from '/src/assets/map/china_province.json';  // 直接导入 JSON 文件
import china_city from '/src/assets/map/china_city.json';
import * as echarts from "echarts";
import UserTooltipDialog from "@/views/user/components/UserTooltipDialog.vue";

echarts.registerMap('china', china_province);

const tooltipData_1 = ref<{
  title: string;
  count: number;
  userList: any[];
}>({
  title: '',
  count: 0,
  userList: []
});

const lobDataList = ref<any[]>([])

const props = defineProps<{
  lobId: string;
  lobName: string;
}>();

const numberCardValue_1 = ref<number>(0);
const numberCardValue_3 = ref<number>(0);

const showTooltip = ref<boolean>(false);

// 模拟数据：城市名称和对应的人数
const data_map: any[] = [];

const provinceDataArray = reactive<any>([]);


const options_skills_human = reactive({
  title: {
    text: '人员技能分布图',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  legend: {
    type: 'scroll',
    orient: 'vertical',
    itemWidth: 5,
    right: 0,
    top: 40,
    bottom: 20,
    textStyle: {
      width: 200, // 设置图例文字区域的宽度
      overflow: 'truncate' // 当文字超出宽度时显示省略号
    }
  },
  toolbox: {
    show: true,
    feature: {
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  tooltip: {
    trigger: 'item',
  },
  series: [
    {
      type: 'pie',
      radius: '80%',
      center: ['50%', '60%'],
      data: [],
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      },
      label: {
        show: true,
        position: 'outside',
        formatter: function (params: any) {
          let valueArr = params.data
          return `${valueArr.name} - ${valueArr.value}人`
        }
      }
    }
  ]
})

const option_map = reactive<any>({
  title: {
    text: '人员地域分布图',
    left: 'left'
  },
  tooltip: {
    trigger: 'item',
    formatter: function (params: any) {
      var myDate = data_map.filter((item: any) => item.name == params.name);
      let content = `<div style="font-size: 12px">省份: ${params.name}</div>`;
      myDate.forEach((item: any) => {
        content += `
        <div style="display: flex; flex-direction: row; align-items: start;">
          <div style="font-size: 12px; margin-right: 10px">城市: ${item.city || 'N/A'}</div><br/>
          <div style="font-size: 12px">人数: ${item.value}</div>
        </div>`;
      });
      return content;
    }
  },
  visualMap: {
    min: 0,
    max: 80,
    left: 'left',
    top: 'bottom',
    text: ['高', '低'],
    calculable: true,
    inRange: {
      color: ['#e0ffff', '#006edd']
    }
  },
  // legend: {
  //   type: 'scroll',
  //   orient: 'vertical', // 图例列表的布局朝向，默认为水平（horizontal），可选值为：'horizontal'（水平）| 'vertical'（垂直）
  //   right: '10%', // 图例组件离容器右侧的距离
  //   bottom: '80%', // 图例组件离容器底部的距离，调整这个值可以向上偏移
  //   textStyle: {
  //     fontSize: 12
  //   }
  // },
  series: [
    {
      name: '人数',
      type: 'map',
      mapType: 'china',
      roam: true, // 是否允许缩放和平移
      // center: ['50%', '55%'],
      label: {
        show: true,
        fontSize: 10
      },
      data: data_map,
      itemStyle: {
        normal: {
          areaColor: '#eeeeee', // 默认区域颜色
          borderColor: '#fff'   // 边界颜色
        },
        emphasis: {
          areaColor: '#f44242'  // 鼠标悬停时的颜色
        }
      },
      zoom: 1.25
    },
  ]
});

// 将原来的 cityToProvinceMap 反转为 { cityName: provinceName }
// 使用 reduce 方法创建一个更加优化的映射
const optimizedCityToProvinceMap: { [city: string]: string } = prov_city.reduce((map, {provName, cityName}) => {
  map[cityName] = provName;  // 通过城市名查找省份
  return map;
}, {} as { [city: string]: string });

const optimizedProvinceToCoordinateMap = provinceToCoordinateMap.reduce((map, {provName, cp}) => {
  map[provName] = cp;
  return map;
}, {} as { [province: string]: number[] });

function showTipDialog(clickedData: any) {
  tooltipData_1.value.title = clickedData.data.name
  tooltipData_1.value.count = clickedData.data.value;
  tooltipData_1.value.userList = clickedData.data.userList;
  showTooltip.value = true;
}

function closeTooltip() {
  showTooltip.value = false
}

// Step 2: 递归遍历部门数据，统计每个城市的成员数
function getCityMemberCount(departments: any) {
  const cityData: any[] = [];
  departments.forEach((department: any) => {
    // 如果有子部门，递归处理子部门
    if (department.children && department.children.length > 0) {
      const subCityData = getCityMemberCount(department.children); // 获取子部门的数据

      // 合并子部门数据时避免重复
      subCityData.forEach(subItem => {
        // 查找当前 cityData 中是否已存在相同的 province 和 city 组合
        const existing = cityData.find(item => item.name === subItem.name && item.city === subItem.city);

        if (existing) {
          // 如果存在，累加成员数
          existing.value += subItem.value;
        } else {
          // 如果不存在，直接添加
          cityData.push(subItem);
        }
      });
    }

    // 当前部门的城市和成员数量
    const city = department.city;
    const memberCount = department.memberCount;

    // 如果该部门有 city，处理该城市的成员数
    if (city) {
      // 根据城市找到对应的省份
      const province = optimizedCityToProvinceMap[city];

      // 如果没有找到省份，跳过该城市
      if (province) {
        // 查找该省和城市是否已存在
        const existing = cityData.find(item => item.name === province && item.city === city);

        const coord = optimizedProvinceToCoordinateMap[province]
        if (existing) {
          // 如果已存在，累加成员数
          existing.value += memberCount;
        } else {
          // 如果不存在，新增省市数据
          cityData.push({name: province, value: memberCount, city: city, coord: coord});
        }
      }
    }
  });

  return cityData;
}


function getEasyCityMemberCount(departments: any) {
  const cityDataMap = new Map(); // 使用 Map 来存储省市组合及其成员数和经纬度

  departments.forEach((department: any) => {
    const {city, memberCount} = department;
    if (city) {
      // 根据城市找到对应的省份
      const province = optimizedCityToProvinceMap[city];
      // 如果找不到对应的省份，跳过该城市
      if (province) {
        const key = `${province}-${city}`;
        // 获取省份的经纬度
        const coord = optimizedProvinceToCoordinateMap[province];
        // 如果 Map 中已有该省市组合，累加成员数
        if (cityDataMap.has(key)) {
          const existingData = cityDataMap.get(key);
          existingData.value += memberCount;
          cityDataMap.set(key, existingData);
        } else {
          // 如果 Map 中没有该省市组合，添加新的项
          cityDataMap.set(key, {
            name: province,
            city: city,
            value: memberCount,
            coord: coord
          });
        }
      }
    }
  });

  // 将 Map 转换为数组格式
  const result = Array.from(cityDataMap.values());
  return result;
}

async function getMyData() {

  // TODO 根据lob获得deptId，再根据deptId获得用户信息，获得用户的地址信息
  if (props.lobId == '-1') {
    let templateForm = {
      extra: [
        {
          type: 'eq',
          field: 'superId',
          value: '17'
        }]
    }
    getAllDepts(templateForm).then((res) => {
      if (res.code === 200) {
        var easyCityMemberCount = getEasyCityMemberCount(res.list);
        Object.assign(data_map, easyCityMemberCount)
        option_map.series[0].data = easyCityMemberCount;


        const provinceData: any = data_map.reduce((acc: any, item: any) => {
          if (!acc[item.name]) {
            acc[item.name] = {
              name: item.name,
              value: 0,
            };
          }
          acc[item.name].value += item.value;
          return acc;
        }, {});

        Object.assign(provinceDataArray, Object.values(provinceData));

        console.log("provinceDataArray__" + JSON.stringify(provinceDataArray))
      }
    })
  } else {
    await infoLob(props.lobId).then((res) => {
      if (res.code === 200) {
        // // TODO 获取对应部门的员工的信息
        // getRelativeUser(res.lob.deptId).then((res) => {
        //   if (res.code === 200) {
        //   }
        // })
        getDeptTree(res.lob.deptId).then((res) => {
          if (res.code === 200) {
            var cityMemberCount = getCityMemberCount(res.tree);
            console.log("cityMemberCount___" + JSON.stringify(cityMemberCount))

            Object.assign(data_map, cityMemberCount)
            option_map.series[0].data = cityMemberCount;
          }
        })
      }
    })
  }
}


function getData() {
  //用户总人数
  if (props.lobId == "-1") {
    let itemForm = [
      {
        field: 'status',
        type: 'in',
        value: [1, 2]
      }
    ]
    getSampleUser(itemForm).then((res) => {
      if (res.code == 200) {
        numberCardValue_1.value = res.list.length;
      }
    })
  } else {
    getUserByLob(props.lobId).then((res) => {
      if (res.code == 200) {
        numberCardValue_1.value = res.list.length;
      }
    })
  }

  //上一工作日打卡人数
  overviewLastWorkDayAttendance({lobId:props.lobId, deptId:null}).then(res => {
    if (res.code === 200) {
      numberCardValue_3.value = res.overview;
    }
  })

  //技能分布
  getUserListBySkill(props.lobId).then(res => {
    if (res.code == 200) {
      options_skills_human.series[0].data = res.list.map((item: any) => ({
        value: item.userCount ? item.userCount : 0,
        name: item.groupName,
        userList: item.userList
      }))
    }
  })

}


onMounted(() => {
  getData();
})

watch(() => props.lobId, () => {
  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
      if (props.lobId != '-2') {
        getMyData()
      }
    }
  })
}, {
  immediate: true
})

</script>

<style scoped lang="scss">

.container-project {
  //min-height: 85%;
  width: 100%;
  height: 100%;
  background-color: rgba(247, 247, 247, 0.32);

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    //padding: 20px;
    display: flex;
    flex-direction: column;
    //background-color: #ffffff;

    /* 父容器，用于包含 ECharts 和弹窗 */
    .chart-container {
      position: relative; /* 确保内部绝对定位的元素（弹窗）能够相对该容器定位 */
      width: 100%; /* 使容器宽度填充父容器 */
      height: 530px; /* 确保容器高度合适 */
      margin-top: 30px;
      display: flex;
      justify-content: center;
    }

    /* 弹窗的样式 */
    .tooltip-popup {
      position: absolute; /* 绝对定位，使其浮动在容器内 */
      top: 50px; /* 距离容器顶部 10px */
      width: 200px;
      right: 10px; /* 距离容器右侧 10px */
      background-color: rgba(255, 255, 255, 0.8); /* 弹窗背景色，带透明度 */
      padding: 10px; /* 弹窗内边距 */
      border-radius: 6px; /* 边框圆角 */
      box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2); /* 阴影效果，使弹窗突出 */
      z-index: 2000; /* 确保弹窗在最上层 */
      max-width: 200px; /* 最大宽度限制 */
      display: flex;
      flex-direction: column; /* 弹窗内容垂直排列 */
      justify-content: center;
      align-items: flex-start;
    }

    /* 弹窗内容样式 */
    .tooltip-content {
      font-size: 14px; /* 字体大小 */
      color: #333; /* 字体颜色 */
      margin-bottom: 10px; /* 内容与按钮之间的间距 */
    }

    /* 按钮样式 */
    //.tooltip-content button {
    //  //background-color: #4CAF50; /* 按钮背景色 */
    //  color: white; /* 按钮文本颜色 */
    //  border: none; /* 去除按钮边框 */
    //  padding: 5px 10px; /* 按钮内边距 */
    //  border-radius: 5px; /* 按钮圆角 */
    //  cursor: pointer; /* 鼠标悬浮时显示指针 */
    //  font-size: 12px; /* 按钮文本字体大小 */
    //  transition: background-color 0.3s ease; /* 按钮背景色过渡 */
    //}

    //.tooltip-content button:hover {
    //  background-color: #45a049; /* 按钮悬停时的背景色 */
    //}

  }
}
</style>