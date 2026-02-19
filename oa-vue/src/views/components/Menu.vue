<template>
  <el-menu router
           unique-opened
           class="el-menu-vertical"
           text-color="#fff" active-text-color="#ffd04b">
    <h1 class="title-head">OA管理系统</h1>
    <el-row class="title-head-fixed"></el-row>
    <div v-for="(menu, index) in data" :key="index">
      <el-sub-menu v-if="menu.children && menu.children.length" :title="menu.name" :index="`${menu.menuId}`" :id="`menu_${index}`">
        <template #title>
          <img :src="menu.icon" class="icon-menu"/>
          <span class="title-menu">{{ menu.name }}</span>
        </template>
        <el-menu-item v-for="(child, index) in menu.children" :key="`${child.menuId}`" :title="child.name" :index="child.url"
                      style="background-color: #2c3e50">
          <!--          <component :is="child.icon" class="icon-menu"></component>-->
          <span class="title-menu">{{ child.name }}</span>
        </el-menu-item>
      </el-sub-menu>
      <el-menu-item v-else :index="menu.url" :key="`${menu.menuId}`" :title="menu.name">
        <img :src="menu.icon" class="icon-menu"/>
        <span class="title-menu">{{ menu.name }}</span>
      </el-menu-item>
    </div>
  </el-menu>
</template>

<script setup lang="ts">
import {defineAsyncComponent, onMounted, ref, watch} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {
  Briefcase,
  Cellphone,
  Checked,
  Collection,
  Cpu,
  Files,
  Goods, Monitor,
  Setting,
  Stamp,
  User
} from "@element-plus/icons-vue";
import {assets} from "@/utils/Constants";

const $router = useRouter()
const $route = useRoute()
const data = [
  {
    menuId: 1,
    icon: assets.ic_menu_project,
    name: "项目模块",
    children: [
      {
        menuId: 14,
        name: "项目总览",
        url: "/home/project/overview"
      },
      {
        menuId: 11,
        name: "项目管理",
        url: "/home/project"
      },
      {
        menuId: 12,
        icon: Briefcase,
        name: "项目评估",
        url: "/home/evaluation",
      },
      {
        menuId: 13,
        icon: Checked,
        name: "日报管理",
        children: null,
        url: "/home/attendance",
      },
    ],
  },
  {
    menuId: 2,
    icon: assets.ic_menu_user,
    name: "用户模块",
    children: [
      {
        menuId: 20,
        name: "用户总览",
        url: "/home/userOverview"
      },
      {
        menuId: 21,
        name: '用户管理',
        url: "/home/user"
      },
      {
        menuId: 22,
        name: '部门管理',
        url: "/home/dept"
      },
      {
        menuId: 23,
        name: '月度绩效',
        url: "/home/performance"
      },
      {
        menuId: 24,
        name: '人力资源',
        url: "/home/humanResource"
      }
    ]
  },
  {
    menuId: 4,
    icon: assets.ic_menu_permission,
    name: "权限管理",
    children: null,
    url: "/home/authority",
  },
  {
    menuId: 6,
    icon: assets.ic_menu_assets,
    name: "资产管理",
    children: null,
    url: "/home/asset",
  },
  {
    menuId: 7,
    icon: assets.ic_menu_product,
    name: "产品介绍",
    children: null,
    url: "/home/product"
  },
  {
    menuId: 8,
    icon: assets.ic_menu_transport,
    name: "运管模块",
    children: [
      {
        menuId: 81,
        name: '人力信息',
        url: '/home/transport'
      },
      {
        menuId: 82,
        name: '运管项目',
        url: "/home/tmp"
      }
    ]
  },
  {
    menuId: 9,
    icon: assets.ic_menu_business,
    name: "商务模块",
    children: [
      {
        menuId: 901,
        name: '客户管理',
        url: '/home/commercial/customer'
      },
      {
        menuId: 902,
        name: 'PPL',
        url: '/home/commercial/business'
      }
    ]
  },
  {
    menuId: 10,
    icon: assets.ic_menu_personnel,
    name: "人事模块",
    children: [
      {
        menuId: 101,
        name: '人员培训',
        url: '/home/personnel/training'
      }
    ]
  },
  {
    menuId: 11,
    icon: assets.ic_menu_wiki,
    name: "wiki",
    children: null,
    url: "/home/wiki",
  },
  {
    menuId: 0,
    icon: assets.ic_menu_setting,
    name: "Setting",
    children: null,
    url: "/home/setting",
  }
]

// 监听路由变化
</script>

<style scoped lang="scss">

.el-menu-vertical {
  min-height: 100%;
  //background-color: #6d405a;
  //↑↑↑↑↑测试服↑↑↑↑↑
  background-color: #39414e;
  //↑↑↑↑↑正式服↑↑↑↑
  .title-head {
    width: 180px;
    height: 80px;
    position: fixed;
    top: 0;
    line-height: 40px;
    color: #9d9d9d;
    font-size: 20px;
    font-weight: bold !important;
    text-align: center;
    padding-top: 20px;
    padding-bottom: 20px;
    background-color: #39414e;
    z-index: 100;
  }

  .title-head-fixed {
    width: 200px;
    height: 80px;
    z-index: 100;
  }

  .icon-menu {
    width: 18px;
    height: 18px;
  }

  .title-menu {
    margin-left: 5px;
  }

  :deep(.el-sub-menu__title:hover) {
    background-color: #293446; /* 修改悬停背景色 */
    color: #44fbf1; /* 修改悬停文字颜色 */
  }

  .el-menu-item:hover {
    background-color: #293446; /* 修改悬停背景色 */
    color: #44fbf1; /* 修改悬停文字颜色 */
  }
}
</style>