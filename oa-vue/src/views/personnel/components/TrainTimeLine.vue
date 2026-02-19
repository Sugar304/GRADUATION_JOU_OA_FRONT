<template>
  <ul class="timeline-wrapper" @scroll="scrollEvent">
    <li class="timeline-item" v-for="item in data" :key="item.id">
      <div class="timeline-box">
        <div class="out-circle">
          <div class="in-circle"></div>
          <div class="timeline-date">
            <el-popover placement="bottom" trigger="hover" width="20" title="简介">
              <template #default>
                <p>{{ item.content }}</p>
              </template>
              <template #reference>
                <el-button :style="`background-color: ${getBgColor(item.status)}; font-size: 15px`" type="primary">
                  <div style="display: flex; flex-direction: column; justify-content: start">
                    <span>
                      {{ item.title }}
                    </span>
                    <span style="font-size: 12px; font-weight: bold">
                      {{ item.date.toLocaleDateString() }}
                    </span>
                  </div>
                </el-button>
                <!--                <el-button v-else circle style="width: 64px; height: 64px; background-color: #ff9d4b; font-size: 16px">{{ item.date.toLocaleDateString() }}</el-button>-->
              </template>
            </el-popover>
          </div>
        </div>
        <div
            class="long-line"
            v-show="item.isShow"
            :style="`min-width:${item.children ? (item.children.length + 1) * 100 + 100 : 200}px`">
          <div
              v-for="(subItem, index) in item.children"
              :key="subItem.name"
              class="sub-item-box"
          >
            <el-tag type="info" style="font-size: 10px; font-style: italic;">{{ subItem.name }}</el-tag>
            <!-- 根据奇数偶数来判断向上展示还是向下展示 -->
            <div :class="`sub-line-box ${index % 2 === 0 ? 'top-line-box' : 'bottom-line-box'}`"
                 v-show="subItem.content">
              <div :class="`children-line-box ${index % 2 === 0 ? 'top-line' : 'bottom-line' }`"></div>
              <div :class="`children-box ${index % 2 === 0 ? 'top-children-box' : 'bottom-children-box'}`">
                {{ subItem.content }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import {defineProps, defineEmits} from "vue";

interface ChildItem {
  name: string;
  content: string;
}

export interface TimelineItem {
  id: number;
  date: Date;
  title: string;
  content: string;
  isShow: boolean;
  children: ChildItem[];
  status: number
}

const props = defineProps<{ data?: TimelineItem[] }>();
const emits = defineEmits(["scrollEvent", "handleBottomClick"]);

const scrollEvent = (e: Event) => {
  emits("scrollEvent", e);
};

const handleBottomClick = () => {
  emits("handleBottomClick");
};

const getBgColor = (val: number) => {
  switch (val) {
    case 1000:
      return "rgba(15,162,123,0.51)";
    case 1001:
      return "#02aff3";
    case 1002:
      return "#a3a8a7";
  }
}
</script>

<style scoped lang="scss">
.timeline-wrapper::-webkit-scrollbar {
  width: 4px;
  height: 12px;
}

.timeline-wrapper::-webkit-scrollbar-thumb {
  border-radius: 10px;
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.3);
  opacity: 0.2;
  background-color: #dadada;

}

.timeline-wrapper::-webkit-scrollbar-track {
  border-radius: 10px;
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.3);


}

ul.timeline-wrapper {
  // DS-Digital该字体样式为自定义
  font-family: DS-Digital;
  list-style: none;
  margin: 0;
  padding: 200px 20px;
  white-space: nowrap;
  overflow-x: scroll;

}

/* 时间线 */
.timeline-item {
  position: relative;
  display: inline-block;
}

.timeline-item .timeline-box {
  text-align: center;
  display: flex;
  align-items: center;
}

.timeline-item .timeline-box .out-circle {
  width: 12px;
  height: 12px;
  background: #39c1e0;
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.timeline-item .timeline-box .out-circle .in-circle {
  width: 8px;
  height: 8px;
  margin: 0 auto;
  background: rgba(14, 116, 218, 1);
  border-radius: 50%;
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.1);
}

.timeline-item .timeline-box .out-circle .timeline-date {
  color: #333;
  margin-top: 55px;
}

.timeline-item .timeline-box .out-circle .timeline-date .father-text {
  font-weight: 900;
  font-size: 16px;
  margin-left: -15px;
}

.long-line {
  height: 2px;
  background: rgba(14, 116, 218, 0.2);
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: revert;
  justify-content: space-around;
}

.long-line .sub-item-box {
  margin-top: -25px;
  position: relative;
}

.long-line .sub-item-box .sub-line-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.long-line .sub-item-box .sub-line-box .children-line-box {
  width: 0px;
  border-left: 1px solid rgba(14, 116, 218, 0.3);
}

.long-line .sub-item-box .sub-line-box .children-box {
  font-size: 12px;
  flex-wrap: wrap;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid rgba(14, 116, 218, 0.3);
  white-space: break-spaces;
  text-align: start;
  padding: 5px;
}

.long-line .top-line-box {
  margin-top: -100%;
  height: 60px;
}

.long-line .bottom-line-box {
  margin-top: 5px;
  height: 150px;
}

.long-line .top-line {
  height: 65px;
}

.long-line .bottom-line {
  height: 120px;
}

.long-line .top-children-box {
  margin-top: -90px;
  background-color: #e2e2e2;
  border-radius: 5px;
}

.long-line .bottom-children-box {
  background-color: #e2e2e2;
  border-radius: 5px;
}

.timeline-content {
  box-sizing: border-box;
  margin-left: 20px;
  height: 106px;
  padding: 0 0 0 20px;
  text-align: left;
  margin-bottom: 30px;
}

.timeline-content .timeline-title {
  font-size: 14px;
  word-break: break-all;
  margin-bottom: 16px;
  color: #333;
  font-weight: 500;
  /*display: inline;*/
}

.timeline-content .timeline-desc {
  font-size: 14px;
  color: #999999;
}

.timeline-item:last-of-type .timeline-content {
  margin-bottom: 0;
}

</style>