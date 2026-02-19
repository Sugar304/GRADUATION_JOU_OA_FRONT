<template>
  <el-row style="width: 100%" justify="center" align="middle">
    <el-row type="flex" justify="center" align="middle">
      <el-col>
<!--        <el-input style="width: 300px">-->
<!--          <template #append>-->
<!--            <el-button :icon="Search"/>-->
<!--          </template>-->
<!--        </el-input>-->
      </el-col>
    </el-row>
  </el-row>
  <div v-for="item in  testData">
    <el-row style="width: 100%;margin-bottom: 20px" align="middle">
      <el-icon>
        <Expand/>
      </el-icon>
      <el-text style="margin-left: 10px">{{ item.type }}</el-text>
    </el-row>
    <el-row style="width: 100%" justify="start" :gutter="24">
      <div v-if="item.list.length==0" style="display: flex;justify-content: center;flex-direction: row;width: 100%;">
        <el-empty description="暂无内容" />
      </div>
      <WikiOption v-for="item2 in item.list" :data="item2"/>
    </el-row>
  </div>
</template>
<script setup lang="ts">
import {Expand} from "@element-plus/icons-vue";
import WikiOption from "@/views/wiki/components/WikiOption.vue";

const props = defineProps<{
  activeTab: string,
}>()

const testData = [
  {
    type: "常用推荐",
    list: [{
      name: "禅道",
      url: "http://webapp.hoperun.com:8101/zentao/doc-mySpace-mine.html",
      faviconUrl: "http://webapp.hoperun.com:8101/zentao/favicon.ico",
      description: "开发管理平台"
    },{
      name: "邮箱",
      url: "https://mail.263.net/#lang=cn",
      faviconUrl: "https://mail.263.net/custom_login/images/favicon.ico?v=10207",
      description: "润和邮箱"
    }]
  },
  {
    type: "代码管理",
    list: [{
      name: "OpenGrok",
      url: "http://10.20.72.111:8080/source/",
      faviconUrl: "",
      description: "代码管理平台"
    }, {
      name: "Gerrit",
      url: "http://10.20.23.240:8080/login/%2Fsettings%2F%23SSHKeys",
      faviconUrl: "",
      description: "代码仓库"
    }]
  },
  {
    type: "在线工具",
    list: []
  }
]
</script>