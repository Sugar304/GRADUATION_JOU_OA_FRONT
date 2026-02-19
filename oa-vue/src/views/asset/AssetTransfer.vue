<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset' }">
          资产管理
        </el-breadcrumb-item>
        <el-breadcrumb-item v-if="type == 5 && (assetStatus == 2 || assetStatus == 3)"
                            :to="{ path: `/home/asset/detail/${assetIdGet}` }">
          <div style="font-weight: bolder">资产详情</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset/detail' }">
          <div style="font-weight: bolder; color: #41b883">资产借调</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <el-card style="width: 100%">
        <el-row style="width: 100%" justify="space-between">
          <el-form>
            <el-row>
              <el-form-item>
                <el-text>资产名称：{{ assetData.assetName }}</el-text>
              </el-form-item>
              <el-form-item v-if="assetData.assetType" style="margin-left: 20px">
                <el-text>资产编号：{{ assetData.assetSerial + convertNumberToString(assetData.serialBNumber) }}</el-text>
              </el-form-item>
              <el-form-item style="margin-left: 20px">
                <el-text>挂账人：{{ manager }}</el-text>
              </el-form-item>
              <el-form-item style="margin-left: 20px; display: flex; flex-direction: row">
                <el-text>OPERATION：</el-text>
                <el-select v-model="type" style="width: 100px">
                  <el-option v-for="item in (typeOption[currentIndex-1])" :label="item.label" :value="item.value"
                             :disabled="type == 5 && (assetStatus == 2 || assetStatus == 3)"></el-option>
                </el-select>
              </el-form-item>
            </el-row>

          </el-form>
          <el-row>
            <el-button type="success" size="default" @click="submit">提交</el-button>
          </el-row>
        </el-row>
      </el-card>
      <CustomTitle color="#000000" title="信息填写"/>
      <el-card style="width: 100%;margin-top:10px">
        <el-form :model="form" label-width="100px" label-position="right" :rules="formRules" ref="formRef">
          <el-row style="width: 100%;justify-content: center;">
            <el-row style="width: 90%">
              <el-col :span="12">
                <el-form-item label="发件人" prop="createdUser">
                  <el-select
                      v-model="form.createdUser"
                      placeholder="请选择用户"
                      style="width: 300px"
                      clearable
                      filterable
                  >
                    <el-option
                        v-for="item in userOptions"
                        :key="item.userId"
                        :label="`${item.realName}(${item.username})`"
                        :value="item.userId"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收件人" prop="transferUser">
                  <el-select
                      v-model="form.transferUser"
                      placeholder="请选择用户"
                      style="width: 300px"
                      clearable
                      filterable
                  >
                    <el-option
                        v-for="item in userOptions"
                        :key="item.userId"
                        :label="`${item.realName}(${item.username})`"
                        :value="item.userId"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%">
              <el-col :span="12">
                <el-form-item label="资产数量" prop="quantity">
                  <el-input style="width:300px" type="number" v-model="form.quantity"
                            :disabled="assetData.assetType != 0"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="快递单号">
                  <el-input style="width:300px" v-model="form.courier"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="type === 1 || type === 2 || type == 5" style="width: 90%">
              <el-col :span="12">
                <el-form-item label="目的地" prop="destination">
                  <el-select
                      v-model="form.destination"
                      placeholder="请选择地域"
                      style="width: 300px"
                      clearable
                      allow-create
                      filterable
                  >
                    <el-option
                        v-for="item in regionalArray"
                        :key="item"
                        :label="item"
                        :value="item"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="目的开发间" prop="developRoom">
                  <el-input style="width:300px" v-model="form.developRoom"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%">
              <el-col :span="12">
                <el-form-item label="发件人电话" prop="senderContact">
                  <el-input style="width:300px" v-model="form.senderContact"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收件人电话" prop="recipientContact">
                  <el-input style="width:300px" v-model="form.recipientContact"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%">
              <el-col :span="24">
                <el-form-item v-if="type === 1 || type === 2" label="备注" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === 3" label="转出备注" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" placeholder="请输入注册转出地址与其他信息"
                            v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === 4" label="维修备注" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" placeholder="请输入维修厂商与维修原因"
                            v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === 5" label="回收备注" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" placeholder="请输入维修厂商与维修原因"
                            v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === -1" label="废弃原因" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === 6" label="客户信息" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" placeholder="请输入客户地址与其他信息"
                            v-model="form.brief"></el-input>
                </el-form-item>
                <el-form-item v-if="type === 7" label="退库备注" :prop="customerProp">
                  <el-input style="width: 500px" type="textarea" placeholder="请输入退库备注"
                            v-model="form.brief"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-row>
        </el-form>
      </el-card>
    </el-col>

  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {onMounted, reactive, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {infoAsset, getRegions, updateAsset} from "@/api/AssetApi";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {getSampleUser} from "@/api/UserApi";
import {type ElForm, ElMessage} from "element-plus";
import {confirmTransfer, saveTransfer} from "@/api/TransferApi"
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";

interface transferData {
  transferId: string;
  assetId: string;
  assetName: string;
  transferUser: string | null;
  quantity: number;
  destination: string;
  developRoom: string;
  courier: string;
  createdUser: string;
  createdTime: Date;
  brief: string;
  senderContact: string;
  recipientContact: string
}
const currentIndex = ref<number>(0)
const $router = useRouter();
const route = useRoute();
const type = ref<number>(1)
const assetIdGet = ref<string>("")
const assetData = ref<any>({})
const manager = ref<string>("")
const assetStatus = ref<number>(0)
const currentTransferId = ref<string>("")
const customerProp = ref<string>("")
const regionalArray = ref(["南京", "西安", "武汉"]);

const form = reactive<transferData>({
  transferId: "",
  assetId: "",
  assetName: "",
  transferUser: "",
  quantity: 1,
  destination: "",
  developRoom: "",
  courier: "",
  createdUser: "",
  createdTime: new Date(),
  brief: "",
  senderContact: "",
  recipientContact: ""
})
const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([{userId: "customer", username: "公司客户", realName: "客户"},
  {userId: "other", username: "请在备注说明", realName: "其他"}]);



const typeOption = ref<any[]>([
  [ // type = 1
    { label: '借调', value: 1 },
  ],
  [ // type = 2
    { label: '转移', value: 2 },
  ],
  [ // type = 3
    { label: '转出', value: 3 },
    { label: '退还客户', value: 6 },
    { label: '退库', value: 7 },
  ],
  [ // type = 4
    { label: '维修', value: 4 },
    { label: '报废', value: -1 }
]
  // {
  //   label: '借调',
  //   value: 1
  // },
  // {
  //   label: '转移',
  //   value: 2
  // },
  // {
  //   label: '转出',
  //   value: 3
  // },
  // {
  //   label: '维修',
  //   value: 4
  // },
  // {
  //   label: '回收',
  //   value: 5
  // },
  // {
  //   label:'报废',
  //   value: 6
  // },
  // {
  //   label: '废弃',
  //   value: -1
  // }
])


const formRules = ref({
  createdUser: [
    {required: true, message: '发件人不能为空', trigger: 'blur'}
  ],
  transferUser: [
    {required: true, message: '收件人不能为空', trigger: 'blur'}
  ],
  destination: [
    {required: true, message: '借调地区不能为空', trigger: 'blur'}
  ],
  brief: [
    {required: true, message: '收件人为客户时，备注必填', trigger: 'blur'}
  ]
});
const formRef = ref<InstanceType<typeof ElForm>>();

function getUserOptions() {
  let userFilter = [
    {

      field: 'status',
      type: 'in',
      value: [1, 2]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = [...userOptions.value, ...res.list];
    }
  });
}




function getRegionalList() {
  getRegions().then((res: any) => {
    if (res.code == 200) {
      regionalArray.value = [...new Set([...regionalArray.value, ...res.list])];
    }
  });
}

function convertNumberToString(num: number) {
  if (num === 0) {
    return '';
  } else if (num >= 0 && num < 10) {
    return '-00' + num;
  } else if (num >= 10 && num < 100) {
    return '-0' + num;
  } else {
    return '-' + num;
  }
}

function getData() {
  infoAsset($router.currentRoute.value.params.assetsId as string).then(
      (res) => {
        if (res.code == 200) {
          assetData.value = res.asset
          manager.value = res.asset.manager.realName;
          assetStatus.value = res.asset.status;
          form.quantity = Number(res.asset.quantity) ? Number(res.asset.quantity) : 0;
          form.assetId = res.asset.assetId;
          form.assetName = res.asset.assetName;
          let user = storage.get(Constants.STORAGE_USER);
          form.createdUser = user.userId
        }
      }
  );
}

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      if (form.transferUser == 'customer' || form.transferUser == 'other') {
        form.transferUser = null
      }
      saveTransfer({
        ...form,
        transferType: type.value
      }).then((res) => {
        if (res.code == 200) {
          //回收操作更新上一条transfer状态
          if (type.value == 5) {
            confirmTransfer(currentTransferId.value).then((res) => {
              if (res.code == 200) {
                ElMessage.success({
                  message: "创建成功！"
                })
                $router.push({path: "/home/asset"});
              }
            })
          } else {
            ElMessage.success({
              message: "创建成功！"
            })
            $router.push({path: "/home/asset"});
          }
        }
      })
    }
  });
}

onMounted(() => {
  type.value = Number(route.query.type ?? 1);
  currentIndex.value = type.value;
  assetIdGet.value = String(route.query.assetId ?? '');
  currentTransferId.value = String(route.query.currentTransferId ?? '');
  getData()
  getUserOptions()
  getRegionalList()
})

watch(() => form.transferUser, (newValue: string | null) => {
  if (form.transferUser == '0') {
    customerProp.value = 'brief';
  } else {
    customerProp.value = '';
  }
}, {
  immediate: true
})



</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 95%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: 80%;
    padding: 12px;
  }
}
</style>