<template>
  <div class="container">
      <el-form label-position="right" label-width="120px" style="width: 100%">
        <el-row style="width: 100%">
          <el-form-item label="商机/项目名称:">
            <el-tag>{{ props.business.opportName }}</el-tag>
          </el-form-item>
          <el-form-item label="业务线:">
            <el-tag>{{ props.business.lob.lobName }}</el-tag>
          </el-form-item>
          <el-form-item label="销售负责人:">
            <el-tag>{{ props.business.manager.realName }}</el-tag>
          </el-form-item>
          <el-form-item label="业主方:">
            <el-tag>{{ props.business.supervisor }}</el-tag>
          </el-form-item>
          <el-form-item label="客户名称:">
            <el-tag>{{ props.business.customer.customerName }}</el-tag>
          </el-form-item>
        </el-row>
      </el-form>
      <el-row style="width: 100%; height: 0; flex: 1">
        <el-col :span="12" style="height: 100%">
          <el-row style="margin-bottom: 20px" align="middle">
            <el-tag type="success" style="margin-right: 20px">当前时间</el-tag>
            <span>{{ CommonUtil.formatWithDate(date) }}</span>
            <!--            <el-date-picker placeholder=""/>-->
          </el-row>
          <el-input type="textarea" v-model="progressMessage" rows="10" style="width: 100%;"
                    placeholder="请填写项目进展内容"/>
          <el-row style="width: 100%; margin-top: 20px" justify="start">
            <el-button type="success" size="default" @click="submit">创建</el-button>
          </el-row>
        </el-col>
        <el-col :span="12" style="height: 100%; display: flex; flex-direction: column">
          <el-row style="width: 100%; padding-left: 40px">
            <el-tag type="success">历史进展</el-tag>
            <el-date-picker
                type="month"
                v-model="selectMonth"
                style="width: 200px;height: 25px;margin-left: 20px"
                placeholder="请选择筛选月份"
                @change="handleMonthChange"
            />
          </el-row>
          <div v-if="progressList.length == 0">
            <el-empty description="暂无历史信息"/>
          </div>
          <el-scrollbar style="margin-top: 20px; width: 100%; height: 0; flex: 1" v-else>
            <el-timeline style="max-width: 500px">
              <el-timeline-item v-for="item in progressList"
                                :timestamp="CommonUtil.transferUTCDate(item.createdTime).toLocaleDateString()"
                                placement="top">
                <el-card>
                  <p>{{ item.progress }}</p>
                </el-card>
              </el-timeline-item>
            </el-timeline>
          </el-scrollbar>
        </el-col>
      </el-row>
  </div>
</template>

<script setup lang="ts">

import {onMounted, reactive, ref} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import CommonUtil from "@/utils/CommonUtil";
import {getProgressList, saveProjectProgress} from "@/api/BusinessOpportApi";


const props = defineProps<{
  business: any;
}>();

const form = reactive<{
  extra: any[];
}>({
  extra: []
});


const emit = defineEmits(['close', 'getData'])

const date = new Date()

const selectMonth = ref<any>(null)

const progressMessage = ref<string>("")

const progressList = ref<any[]>([])

function close() {
  ElMessageBox.confirm('是否取消添加?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
  })
}

function handleMonthChange(value: any) {
  getData()
}


function submit() {
  if (progressMessage.value === '') {
    ElMessage.warning("进展内容不能为空！")
  } else {
    let temp_data = {
      "businessId": props.business.opportId,
      "progress": progressMessage.value,
      "year": date.getFullYear(),
      "month": date.getMonth() + 1
    }
    saveProjectProgress(temp_data).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("创建成功！")
        progressMessage.value = ''
        getData()
      }
    })
  }
}


function getData() {
  form.extra = []
  form.extra.push({
    type: "equal",
    field: "businessId",
    value: props.business.opportId
  })
  if (selectMonth.value !== null && selectMonth.value !== '') {
    let temp_date = new Date(selectMonth.value)
    form.extra.push({
      type: "equal",
      field: "year",
      value: temp_date.getFullYear()
    })
    form.extra.push({
      type: "equal",
      field: "month",
      value: temp_date.getMonth() + 1
    })
  }

  getProgressList(form).then((res: any) => {
    if (res.code == 200) {
      progressList.value = res.list;
    }
  })
}

onMounted(() => {
  getData()
})

</script>

<style scoped lang="scss">

.container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}
</style>