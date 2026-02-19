<template>
  <el-descriptions
      :column="6"
      :size="props.size ?? 'small'"
      border
      style="width: 100%;"
  >
    <template #title>
      <el-row style="width: 100%; height: 100%; align-items: center;">
        <span style="font-size: 18px; font-weight: bolder">合同信息</span>
      </el-row>
    </template>
    <template #extra>
      <el-row style="width: 100%; height: 100%; align-items: center;">
        <el-tooltip content="点击编辑" v-if="props.show">
          <el-icon v-if="!edit" size="20" :color="'#3c8ee4'" @click="toEdit">
            <Edit/>
          </el-icon>
        </el-tooltip>
        <el-row v-if="edit" style="width: 100%; height: 100%; align-items: center;">
          <el-tooltip content="退出编辑">
            <el-image :src="assets['ic_cancel']" @click="cancel" style="width: 20px; height: 20px"></el-image>
          </el-tooltip>
          <el-tooltip content="提交修改">
            <el-image :src="assets['ic_submit']" @click="submit" style="width: 20px; height: 20px; margin-left: 10px"></el-image>
          </el-tooltip>
        </el-row>
      </el-row>
    </template>
    <el-descriptions-item :span="6" label="合同">
      <el-input v-if="edit" v-model="form.contractName"></el-input>
      <span v-else>{{ props.contract.contractName }}</span>
    </el-descriptions-item>
    <el-descriptions-item :span="6" label="业务线">
      <el-tag type="primary">
        {{ props.contract.lob.lobName }}
      </el-tag>
    </el-descriptions-item>

    <el-descriptions-item v-if="edit" :span="6" label="销售">
      <el-select style="width: 250px" :size="props.size ?? 'small'" clearable filterable placeholder="请选择销售负责人"
                 v-model="form.manager">
        <el-option
            v-for="item in userOptions"
            :key="item.userId"
            :label="`${item.realName}(${item.username})`"
            :value="item.userId"
        >
        </el-option>
      </el-select>
    </el-descriptions-item>

    <el-descriptions-item v-if="!edit" :span="3" label="销售工号">{{
        props.contract.manager.username
      }}
    </el-descriptions-item>
    <el-descriptions-item v-if="!edit" :span="3" label="销售姓名">{{
        props.contract.manager.realName
      }}
    </el-descriptions-item>
    <el-descriptions-item :span="3" label="业主方">{{ props.contract.supervisor }}</el-descriptions-item>
    <el-descriptions-item :span="3" label="客户">{{
        props.contract.customer.customerName
      }}
    </el-descriptions-item>
    <el-descriptions-item :span="2" label="合同金额(元)">
      <el-input-number :size="props.size ?? 'small'" v-if="edit" v-model="form.amount"
                       :controls="false" :min="0"
                       style="width: 100%"
      >
        <template #suffix>
          ￥
        </template>
      </el-input-number>
      <el-tag :size="props.size ?? 'small'" v-else>{{ props.contract.amount }}</el-tag>
    </el-descriptions-item>
    <el-descriptions-item :span="2" label="合同收入(元)">
      <el-input-number :size="props.size ?? 'small'" v-if="edit" v-model="form.income"
                       :controls="false" :min="0"
                       style="width: 100%"
      >
        <template #suffix>
          ￥
        </template>
      </el-input-number>
      <el-tag :size="props.size ?? 'small'" v-else>{{ props.contract.income }}</el-tag>
    </el-descriptions-item>
    <el-descriptions-item :span="2" label="赢率">
      <el-input-number :size="props.size ?? 'small'" v-if="edit" v-model="form.rate"
                       :controls="false" :min="0"
      >
        <template #suffix>
          %
        </template>
      </el-input-number>
      <el-tag :size="props.size ?? 'small'" v-else>{{ props.contract.rate }} %</el-tag>
    </el-descriptions-item>
    <el-descriptions-item v-if="edit" :span="6" label="产品类型">
      <el-select v-if="edit" style="width: 250px" clearable filterable placeholder="请选择产品类别"
                 v-model="form.category">
        <el-option
            v-for="item in categoryOptionList"
            :key="item.categoryId"
            :label="item.categoryName"
            :value="item.categoryId"
        >
        </el-option>
      </el-select>
    </el-descriptions-item>
    <el-descriptions-item v-else :span="2" label="产品类型">
      <span>{{ props.contract.category?.categoryName }}</span>
    </el-descriptions-item>
    <el-descriptions-item v-if="edit" :span="6" label="解决方案">
      <el-input v-model="form.program" type="textarea" style="width: 100%; height: 50px" clearable filterable placeholder="请选择产品类别">
      </el-input>
    </el-descriptions-item>
    <el-descriptions-item v-else :span="4" label="解决方案">
      {{ props.contract.program }}
    </el-descriptions-item>
    <el-descriptions-item :span="2" label="合同状态">
      <el-tag v-if="props.contract.status === 1" type="warning">
        未签署
      </el-tag>
      <el-tag v-if="props.contract.status === 2" type="success">
        已签署
      </el-tag>
      <el-tag v-if="props.contract.status === -1" type="danger">
        废弃
      </el-tag>
    </el-descriptions-item>
    <el-descriptions-item :span="4" label="合同备注">
      {{ props.contract.brief }}
    </el-descriptions-item>
  </el-descriptions>
</template>

<script setup lang="ts">

import {Edit} from "@element-plus/icons-vue";
import {reactive, ref} from "vue";
import {assets} from "@/utils/Constants";
import {getSampleUser} from "@/api/UserApi";
import {getSampleCategory} from "@/api/BusinessCategory";
import {ElMessage, ElMessageBox} from "element-plus";
import {updateContracts} from "@/api/BusinessContractApi";

const emit = defineEmits(["update"])

const props = defineProps<{
  contract: any;
  size?: string;
  show?:boolean;
}>()

const form = reactive<{
  contractId: string;
  contractName: string;
  lobId: string;
  manager: string;
  supervisor: string;
  customer: string;
  amount: number;
  income: number;
  rate: number;
  category: string;
  program: string;
  brief: string;
}>({
  contractId: '',
  contractName: '',
  lobId: '',
  manager: '',
  supervisor: '',
  customer: '',
  amount: 0,
  income: 0,
  rate: 0,
  category: '',
  program: '',
  brief: ''
})

const edit = ref<boolean>(false)

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const categoryOptionList = ref<any[]>([])

const toEdit = () => {
  form.contractId = props.contract.contractId
  form.contractName = props.contract.contractName
  form.lobId = props.contract.lob?.lobId
  form.manager = props.contract.manager?.userId
  form.supervisor = props.contract.supervisor
  form.customer = props.contract.customer?.customerId
  form.amount = props.contract.amount
  form.income = props.contract.income
  form.rate = props.contract.rate
  form.category = props.contract.category?.categoryId
  form.program = props.contract.program
  form.brief = props.contract.brief
  initData()
  edit.value = true
}

const cancel = () => {
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    edit.value = false
  })
}

const submit = () => {
  updateContracts(form).then(res => {
    if (res.code == 200) {
      ElMessage.success("修改成功")
      emit('update')
      edit.value = false
    }
  })
}

function initData() {
  getSampleUser([]).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });

  getSampleCategory({}).then((res: any) => {
    if (res.code === 200) {
      categoryOptionList.value = res.list;
    }
  })
}


</script>