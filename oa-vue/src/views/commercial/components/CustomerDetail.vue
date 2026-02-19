<template>

  <el-descriptions
      v-loading="loading"
      :title="`客户信息 -- ${form.customerName}`"
      :column="10"
      :direction="'horizontal'"
      border
      style="width: 100%; height: 100%"
  >
    <template #extra>
      <el-row v-if="isEdit">
        <el-button type="warning" @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit" style="margin-left: 10px">提交</el-button>
      </el-row>
      <el-button v-else type="primary" @click="() => {isEdit = true;}">修改</el-button>
    </template>

    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <User/>
          </el-icon>
          客户名称
        </div>
      </template>
      <el-form-item prop="customerName">
        <el-input v-model="form.customerName" v-if="isEdit" style="width: 250px;line-height: 20px">
        </el-input>
        <span v-else>{{ customer.customerName }}</span>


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
        <el-input v-model="form.contacts" v-if="isEdit" style="width: 250px;line-height: 20px">
        </el-input>
        <span v-else>{{ customer.contacts }}</span>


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
      <el-select v-model="form.lob" v-if="isEdit" style="width: 250px;line-height: 20px">
        <el-option v-for="item in lobDataList" :key="item.lobId" :value="item.lobId" :label="item.lobName">
        </el-option>
      </el-select>
      <span v-else>{{ customer.lob.lobName }}</span>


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
      <el-select v-model="form.sale" style="width: 250px;line-height: 20px" v-if="isEdit" filterable>
        <el-option v-for="item in userOptions" :key="item.userId" :value="item.userId" :label="item.realName">
        </el-option>
      </el-select>
      <span v-else>{{ customer.sale.realName }}</span>

    </el-descriptions-item>


    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <office-building/>
          </el-icon>
          客户方联系人职位
        </div>
      </template>
      <el-form-item prop="position">
        <el-input v-model="form.position" v-if="isEdit" style="width: 250px;line-height: 20px">
        </el-input>
        <span v-else>{{ customer.position }}</span>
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
        <el-input v-model="form.contactInformation" v-if="isEdit" style="width: 250px;line-height: 20px">
        </el-input>
        <span v-else>{{ customer.contactInformation }}</span>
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
        <el-input v-model="form.brief" v-if="isEdit" style="width: 250px;line-height: 20px" type="textarea">
        </el-input>
        <span v-else>{{ customer.brief }}</span>
      </el-form-item>
    </el-descriptions-item>

    <el-descriptions-item :span="5">
      <template #label>
        <div class="cell-item">
          <el-icon :style="iconStyle">
            <User/>
          </el-icon>
          创建人
        </div>
      </template>
      <span>{{ customer.createdUser?.realName || '-' }}</span>
    </el-descriptions-item>
  </el-descriptions>


</template>

<script setup lang="ts">

import {Avatar, Help, Male, Message, OfficeBuilding, Phone, User} from "@element-plus/icons-vue";
import {computed, reactive, ref, watch} from "vue";
import {getSampleUser, infoUser, updateUser} from "@/api/UserApi";
import {infoCustomer, updateCustomer} from "@/api/CustomerApi";
import CommonUtil from "@/utils/CommonUtil";
import {ElMessage} from "element-plus";
import {listLob} from "@/api/LobApi";

const props = defineProps<{
  customerId: string | null;
}>()

const emit = defineEmits(['refresh'])

const iconStyle = computed(() => {
  const marginMap = {
    large: '8px',
    default: '6px',
    small: '4px',
  }
  return {
    marginRight: '28px',
  }
})

const loading = ref<boolean>(false)

const isEdit = ref<boolean>(false)

const customer = reactive<{
  customerName: string,
  contacts: string,
  lob: {
    lobId: string,
    lobName: string,
    lobSerial: string,
    lobDirection: string,
  },
  sale: {
    userId: string,
    username: string,
    realName: string
  },
  position: string,
  contactInformation: string,
  brief: string
}>({
  customerName: '',
  contacts: '',
  lob: {
    lobId: '',
    lobName: '',
    lobSerial: '',
    lobDirection: '',
  },
  sale: {
    userId: '',
    username: '',
    realName: ''
  },
  position: '',
  contactInformation: '',
  brief: ''
})

const form = reactive<{
  customerName: string,
  contacts: string,
  lob: string,
  sale: string,
  position: string,
  contactInformation: string,
  brief: string
}>({
  customerName: '',
  contacts: '',
  lob: '',
  sale: '',
  position: '',
  contactInformation: '',
  brief: ''
})


const lobDataList = ref<any[]>([])

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const cancel = () => {
  let info:any = JSON.parse(JSON.stringify(customer)) ;
  info.lob = customer.lob.lobId;
  info.sale = customer.sale.userId;
  Object.assign(form, info)
  isEdit.value = false
}


const submit = () => {
  CommonUtil.load(true)

  updateCustomer(form).then(res => {
    if (res.code === 200) {
      ElMessage.success('修改成功')
      emit('refresh')
    }
    isEdit.value = false
    CommonUtil.load(false)
    getData()
  })
}

function initData(){
  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
    }
  })

  let userFilter=[
    {
      type: 'or',
      value: [{
        field: 'status',
        type: 'in',
        value: [1,2]
      }, {
        field: "userId",
        type: 'equal',
        value: form.sale
      }],
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

function getData() {
  loading.value = true
  infoCustomer(props.customerId).then((res) => {
    if (res.code === 200) {
      //Object.assign(customer, res.customer)

      for (let key in res.customer) {
        if (res.customer[key] !== null) {
          customer[key] = res.customer[key];
        }
      }

      let info:any = JSON.parse(JSON.stringify(res.customer));
      info.lob = res.customer?.lob?.lobId;
      info.sale = res.customer?.sale?.userId;
      info.createdUser = null;
      Object.assign(form, info)
    }
    loading.value = false
  })
}

watch(() => props.customerId, () => {
  initData()
  getData()
}, {
  immediate: true
})

</script>


<style scoped lang="scss">
.cell-item {
  display: flex;
  align-items: center;
}
</style>