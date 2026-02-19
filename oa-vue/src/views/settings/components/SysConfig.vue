<template>
  <el-card>

    <el-table
        :data="configs"
        v-loading="loading"
        :border="true"
        element-loading-text="拼命加载中"
        :stripe="true"
        table-layout="fixed"
        :scrollbar-always-on="true"
        :cell-border="true"
        style="height: 300px"
    >
      <el-table-column
          prop="configKey"
          label="配置名称"
          align="center"
          min-width="40"
      >
        <template #default="scope">
          <el-text v-if="scope.row.configKey == 'ATTENDANCE_USER_EXCLUDE'">不打卡提醒</el-text>
          <el-text v-if="scope.row.configKey == 'HUMAN_RESOURCE_URL'"> 人力资源</el-text>
          <el-text v-else-if="scope.row.configKey == 'VERSION'">版本</el-text>
        </template>
      </el-table-column>

      <el-table-column
          prop="configValue"
          label="具体配置"
          align="center"
          min-width="80"
      >
        <template #default="scope">
          <el-input
              v-if="scope.row.configKey == Constants.APP_VERSION"
              v-model=" scope.row.configValue"
              :disabled="!editArray[scope.$index]"
              type="number"
          ></el-input>
          <el-input
              v-else-if="scope.row.configKey == Constants.CONFIG_HUMAN_RESOURCE_URL"
              v-model=" scope.row.configValue"
              :disabled="!editArray[scope.$index]"
          ></el-input>

          <div
              v-else-if="scope.row.configKey === Constants.CONFIG_ATTENDANCE_USER_EXCLUDE"
              style="display: flex; flex-wrap: wrap; gap: 5px"
          >
            <el-tag
                v-for="val in scope.row.configValue"
                :key="val"
                type="primary"
            >
              {{ userOptions.find(item => item.userId === val)?.realName }}
            </el-tag>
          </div>
        </template>
      </el-table-column>

      <el-table-column
          align="center"
          prop="opeation"
          label="操作"
          width="200"
          fixed="right"
      >
        <template #default="scope">
          <div v-if="!editArray[scope.$index]">
            <el-button type="primary" plain @click="editConfigValue(scope.$index)"
            >编辑
            </el-button
            >
          </div>
          <div v-else>
            <!-- 非 CONFIG_ATTENDANCE_USER_EXCLUDE -->
            <template v-if="scope.row.configKey !== Constants.CONFIG_ATTENDANCE_USER_EXCLUDE">
              <el-button type="warning" plain @click="exitEdit(scope.$index)">
                退出
              </el-button>
              <el-button type="success" plain @click="update(scope.$index)">
                提交
              </el-button>
            </template>

            <!-- 只对 CONFIG_HUMAN_RESOURCE_URL -->
            <template v-else-if="scope.row.configKey === Constants.CONFIG_HUMAN_RESOURCE_URL">
              <el-button type="warning" plain @click="exitEdit(scope.$index)">
                退出
              </el-button>
              <el-button type="success" plain @click="update(scope.$index)">
                提交
              </el-button>
            </template>
          </div>

        </template>
      </el-table-column>

    </el-table>
    <el-dialog
      v-model="showDialog"
      destroy-on-close
      :show-close="false"
      :close-on-click-modal="false"
    >
      <CustomTitle title="系统配置设置" color=""/>
      <el-col style="display: flex; flex-direction: column; align-items: center; margin-top: 30px">
        <el-select
            multiple
            filterable
            v-model=" configs[dialogIndex].configValue "
            :reserve-keyword="false"
            style="width: 95%"
        >
          <el-option
              v-for="item in userOptions"
              :key="item.userId"
              :label="`${item.realName}(${item.username})`"
              :value="item.userId"
          >
          </el-option>
        </el-select>
        <el-row style="width: 70%; display: flex; justify-content: space-between; margin-top: 30px">
          <el-button @click="exitEdit(dialogIndex)">取消</el-button>
          <el-button @click="update(dialogIndex)">确认</el-button>
        </el-row>
      </el-col>
    </el-dialog>
  </el-card>
</template>


<script setup lang="ts">


import {onMounted, reactive, ref} from "vue";
import {listConfig, updateConfig} from "@/api/SysConfigApi";
import {getSampleUser} from "@/api/UserApi";
import {ElMessage,ElMessageBox} from "element-plus";
import CustomTitle from "@/views/components/CustomTitle.vue";
import Constants from "@/model/constants/Constants";

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const configs = ref<any[]>([]);
const editArray = ref<boolean[]>([])

const loading = ref(false);

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const showDialog = ref<boolean>(false)
const dialogIndex = ref<number>(-1);

function editConfigValue( index:number ){
  editArray.value[index] = true;
  if(configs.value[index].configKey == Constants.CONFIG_ATTENDANCE_USER_EXCLUDE){
    showDialog.value = true;
    dialogIndex.value = index;
  }

}

function exitEdit(index:number){
  editArray.value[index] = false;
  if (configs.value[index].configKey === Constants.CONFIG_ATTENDANCE_USER_EXCLUDE){
    showDialog.value = false;
  }
  initData();
}

function update(index: number){
  console.log("=========" + configs.value[index].configValue)
  const submitForm = {
    configKey: configs.value[index].configKey,
    configValue: configs.value[index].configValue
  };
  if(submitForm.configKey == Constants.CONFIG_HUMAN_RESOURCE_URL){
    const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(:\d+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?$/;
    if (!urlPattern.test(submitForm.configValue)) {
      ElMessage.error('URL 格式不正确，请检查后再提交');
      return; // 阻止提交
    }
  }
  updateConfig(submitForm).then((res) => {
    if (res.code === 200) {
      ElMessage.success("修改成功！")
      exitEdit(index);
      initData()
    } else {
      editArray.value[index] = false;
      initData()
    }
  })
}
function initData() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  })

  listConfig(form).then((res) => {
    if (res.code === 200) {
      configs.value = res.list;
      editArray.value= new Array(configs.value.length).fill(false);
    }
  })
}

onMounted(() => {
  initData()
})
</script>
<style scoped lang="scss">

</style>