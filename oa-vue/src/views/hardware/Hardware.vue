<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/hardware' }">
          <div style="font-weight: bolder; color: #41b883">资产管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>


    <div>
        111
    </div>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from '@element-plus/icons-vue'

</script>

<style scoped lang="scss">

</style>