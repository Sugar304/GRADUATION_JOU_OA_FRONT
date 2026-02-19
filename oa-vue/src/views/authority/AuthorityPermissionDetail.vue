<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/authority' }">
          <div style="font-weight: bolder; ">权限管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/authority/detail/' }">
          <div style="font-weight: bolder; color: #41b883">权限详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-container style="display: flex; flex-direction: column; flex: 1">
      <PermissionInfo :form="form" @get-data="getData"></PermissionInfo>

    </el-container>
  </el-col>
</template>
<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, reactive, ref, watch} from "vue";
import {useRouter} from "vue-router";
import {infoProject} from "@/api/ProjectApi";
import CommonUtil from "@/utils/CommonUtil";
import {infoPermission} from "@/api/SysPermissionApi";
import PermissionInfo from "@/views/authority/components/PermissionInfo.vue";
import PermissionEntity from "@/model/entity/PermissionEntity";
const $router = useRouter();
const permissionId: string = $router.currentRoute.value.params.permissionId as string

const form = reactive<PermissionEntity>({
  permissionId:"",
  permissionSerial:'',
  permissionName:'',
  url:'',
  brief: '',
  status: true
});

function getData(){
  infoPermission(permissionId).then((res) => {
    if (res.code == 200) {
      Object.assign(form, res.permission)
    }
  });
}

onMounted(() => {
  getData();
});
</script>

<style scoped lang="scss">
.container {
  //min-height: 85%;
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }
}
</style>