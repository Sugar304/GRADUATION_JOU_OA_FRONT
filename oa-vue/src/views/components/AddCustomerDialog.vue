<!--商务模块-客户管理-新增客户-->
<!--25/7/18商务模块-客户管理-新增客户 修复"添加用户"再次打开页面表格不清空的问题-->
<template>
  <el-dialog v-model="dialogVisible" width="60%" :destroy-on-close="true" :show-close="false"
             style="border-radius: 10px;">
    <el-form :model="customerForm" :rules="customerFormRules" ref="AddCustomerFormRef">
      <el-descriptions
          v-loading="loading"
          :column="10"
          :direction="'horizontal'"
          border
          style="width: 100%; height: 100%"
      >
        <template #extra>
          <el-row>
            <el-button type="warning" @click="closeDialog">取消</el-button>
            <el-button type="primary" @click="submitCustomer" style="margin-left: 10px">创建</el-button>
          </el-row>
        </template>
        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <User/>
              </el-icon>
              <span style="color: red;">* </span>客户名称
            </div>
          </template>
          <el-form-item prop="customerName">
            <el-input v-model="customerForm.customerName" style="width: 250px;line-height: 20px">
            </el-input>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Avatar/>
              </el-icon>
              客户方联系人
            </div>
          </template>
          <el-form-item prop="contacts">
            <el-input v-model="customerForm.contacts" style="width: 250px;line-height: 20px">
            </el-input>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Help/>
              </el-icon>
              业务线
            </div>
          </template>
          <el-select v-model="customerForm.lob" style="width: 250px;line-height: 20px">
            <el-option v-for="item in lobDataList" :key="item.lobId" :value="item.lobId" :label="item.lobName">
            </el-option>
          </el-select>
        </el-descriptions-item>

        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Avatar/>
              </el-icon>
              销售负责人
            </div>
          </template>
          <el-select v-model="customerForm.sale" filterable style="width: 250px;line-height: 20px">
            <el-option v-for="item in userOptions" :key="item.userId" :value="item.userId" :label="item.realName">
            </el-option>
          </el-select>
        </el-descriptions-item>

        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <OfficeBuilding/>
              </el-icon>
              客户方联系人职位
            </div>
          </template>
          <el-form-item prop="position">
            <el-input v-model="customerForm.position" style="width: 250px;line-height: 20px">
            </el-input>
          </el-form-item>
        </el-descriptions-item>

        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Phone/>
              </el-icon>
              客户方联系方式
            </div>
          </template>
          <el-form-item prop="contactInformation">
            <el-input v-model="customerForm.contactInformation" style="width: 250px;line-height: 20px">
            </el-input>
          </el-form-item>
        </el-descriptions-item>

        <el-descriptions-item :span="5">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Help/>
              </el-icon>
              备注
            </div>
          </template>
          <el-form-item prop="brief">
            <el-input v-model="customerForm.brief" style="width: 250px;line-height: 20px" type="textarea">
            </el-input>
          </el-form-item>
        </el-descriptions-item>
      </el-descriptions>
    </el-form>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import { saveCustomer } from '@/api/CustomerApi'
import { User, Avatar, Help, OfficeBuilding, Phone } from '@element-plus/icons-vue'
import storage from '@/utils/Storage'
import Constants from '@/model/constants/Constants'
import { getSampleUser } from '@/api/UserApi'
import { listLob } from '@/api/LobApi'

interface CustomerForm {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  'success': [customer: CustomerForm]
}>()

const dialogVisible = computed<boolean>({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const loading = ref(false)
const AddCustomerFormRef = ref<FormInstance>()

const customerForm = reactive({
  customerName: '',
  contacts: '',
  lob: '',
  sale: storage.get(Constants.STORAGE_USER).userId,
  position: '',
  contactInformation: '',
  brief: ''
})

const customerFormRules = {
  customerName: [
    { required: true, message: '客户名称不能为空！', trigger: 'blur' }
  ],
  sale: [
    { required: true, message: '销售负责人不能为空！', trigger: 'blur' }
  ]
}

const iconStyle = computed(() => ({
  marginRight: '28px'
}))

const lobDataList = ref<any[]>([])
const userOptions = ref<{
  userId: string
  username: string
  realName: string
}[]>([])

// 初始化数据
function initData() {
  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list
    }
  })

  let userFilter = [{
    field: 'status',
    type: 'in',
    value: [1, 2]
  }]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list
    }
  })
}

onMounted(() => {
  initData()
})

const closeDialog = () => {
  dialogVisible.value = false
}

const submitCustomer = () => {
  AddCustomerFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true
      saveCustomer(customerForm).then(res => {
        if (res.code == 200) {
          ElMessage.success("创建客户成功！")
          emit('success', customerForm)
          closeDialog()

          Object.assign(customerForm,{
            customerName: '',
            contacts: '',
            lob: '',
            sale: storage.get(Constants.STORAGE_USER).userId,
            position: '',
            contactInformation: '',
            brief: ''
          })
          // customerForm.customerName=''
          // customerForm.contacts=''
          // customerForm.lob=''
          // customerForm.sale=''
          // customerForm.position=''
          // customerForm.contactInformation=''
          // customerForm.brief=''
          // customerForm={
          //   customerName: '',
          //   contacts: '',
          //   lob: '',
          //   sale: storage.get(Constants.STORAGE_USER).userId,
          //   position: '',
          //   contactInformation: '',
          //   brief: ''
          // }
        }
      }).finally(() => {
        loading.value = false
      })
    }
  })
}
</script>

<style scoped>
.cell-item {
  display: flex;
  align-items: center;
}
</style> 