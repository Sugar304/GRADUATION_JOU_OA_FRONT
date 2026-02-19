<template>
  <el-col class="content">
    <el-card>
      <el-form
          ref="formRef"
          :model="props.form"
          :rules="createRules"
          label-width="150px"
          v-loading="loading"
          style="display: flex; flex-wrap: wrap; justify-content: space-around ;  "
      >
        <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 80%;">
          <el-card
              style=" width: 100%;"
          >
            <el-row style="width: 100%; justify-content: space-between;">
              <span>权限信息</span>
              <div v-if="!isEdit">
                <el-button
                    type="primary"
                    plain
                    @click="editEnable()"
                >点击编辑
                </el-button>
              </div>
              <div v-else>
                <el-button
                    type="warning"
                    plain
                    @click="exitEdit()"
                >退出编辑
                </el-button>
                <el-button
                    v-if="isEdit"
                    type="success"
                    plain
                    @click="submit()"
                >提交修改
                </el-button>
              </div>
            </el-row>
          </el-card>
        </div>
      </el-form>
    </el-card>

    <el-card style="margin-top: 20px">
      <el-card style="margin-top: 2%; width: 80%; margin-left: 10%">
        <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ; flex-direction: column">
          <el-form-item
              label="权限编号"
              prop="permissionSerial"
              style="display: flex;justify-content: space-between ; width: 50%;"
          >
            <el-input
                v-model="form.permissionSerial"
                style="width: 350px"
                :disabled="!enable"
            ></el-input>
          </el-form-item>

          <el-form-item
              label="权限名称"
              prop="permissionName"
              style="display: flex;justify-content: space-between ; width: 50%;"
          >
            <el-input
                v-model="form.permissionName"
                style="width: 350px"
                :disabled="!enable"
            ></el-input>
          </el-form-item>

          <el-form-item
              label="URL映射"
              prop="url"
              style="display: flex;justify-content: space-between ; width: 50%;"
          >
            <el-input
                v-model="form.url"
                style="width: 350px"
                :disabled="!enable"
            ></el-input>
          </el-form-item>

          <el-form-item
              label="权限备注"
              prop="brief"
              style="display: flex;justify-content: space-between ; width: 50%;"
          >
            <el-input
                v-model="form.brief"
                style="width: 350px"
                :disabled="!enable"
            ></el-input>
          </el-form-item>

          <el-form-item
              label="是否启用"
              prop="status"
              style="display: flex;justify-content: space-between ; width: 50%;"
          >
            <el-checkbox
                v-model="form.status"
                style="width: 350px"
                :label="form.status ? '启用' : '禁用'"
                :disabled="!enable"
            ></el-checkbox>
          </el-form-item>
        </el-row>
      </el-card>
    </el-card>


  </el-col>
</template>

<script setup lang="ts">

import {onMounted, ref} from "vue";
import {ElMessage, ElMessageBox, type FormInstance, type FormRules} from "element-plus";
import PermissionEntity from "@/model/entity/PermissionEntity";
import {updatePermission} from "@/api/SysPermissionApi";

const props = defineProps<{
  form: PermissionEntity;
}>();
const formRef = ref<FormInstance | null>(null);


const createRules: FormRules<string> = {
}
const loading = ref(false);
const isEdit = ref<boolean>(false);
const enable = ref<boolean>(false);

const emit = defineEmits(['getData'])

function editEnable() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  isEdit.value = !isEdit.value;
  enable.value = !enable.value;
}

function exitEdit() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = !isEdit.value;
    enable.value = !enable.value;
    emit('getData')
  })
}

async function submit() {
  const valid = await formRef.value?.validate();
  if (valid) {
    updatePermission(props.form).then((res) => {
      if (res.code == 200) {
        ElMessage.success({
          message: "修改项目成功",
        });
        isEdit.value = !isEdit.value;
        enable.value = !enable.value;
      }
    })
  }

}
onMounted(() => {

})
</script>

<style scoped lang="scss">
</style>