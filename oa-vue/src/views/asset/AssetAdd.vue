<!--资产管理-添加资产-->
<!--25/7/18资产管理-添加资产 更改挂账人选择框显示用户的顺序（*并在AssetApi里加了一个api）-->

<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset' }">
          资产管理
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset/detail' }">
          <div style="font-weight: bolder; color: #41b883">添加资产</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <CustomTitle title="资产信息"/>
      <el-card style="width: 100%;">
        <div
            style="display: flex; flex-direction: column; width: 100%; height: 100%; align-items: center;">
          <el-form :model="form" class="form-inline" label-width="100" label-position="right" :rules="formRules"
                   ref="formRef">
            <el-form-item label="资产编号" prop="assetSerial" style="width: 50%">
              <el-input
                  v-model="form.serialBNumber"
                  placeholder="请输入资产编号"
                  clearable
                  :disabled="loading"
                  style="width: 60%; min-width: 100px"
              >
                <template #prepend>
                  <el-select v-model="form.assetSerial" placeholder="请输入资产编号"
                             clearable
                             allow-create
                             filterable
                             style="width: 160px; background-color: #ffffff;"
                             @change="handleChange" @clear="handleClear">
                    <el-option
                        v-for="item in serialArray"
                        :key="item"
                        :label="item"
                        :value="item"
                    >
                    </el-option>
                  </el-select>
                </template>
              </el-input>
            </el-form-item>
            <el-row style="width: 100%">
              <el-form-item label="资产名称" prop="assetName" style="width: 50%">
                <el-input
                    v-model="form.assetName"
                    placeholder="请输入资产名称"
                    clearable
                    style="width: 60%; min-width: 100px"
                />
              </el-form-item>
              <el-form-item label="SN" prop="snCode" style="width: 50%">
                <el-input
                    v-model="form.snCode"
                    placeholder="请输入SN"
                    clearable
                    style="width: 60%; min-width: 100px"
                />
              </el-form-item>
            </el-row>
            <el-row style="width: 100%;">
              <el-form-item label="资产类型" prop="assetType" style="width: 50%">
                <el-select v-model="form.assetType" placeholder="请选择资产类型" clearable
                           filterable @change="typeChange"
                           style="width: 60%; min-width: 100px"
                >
                  <el-option v-for="item in typeData" :key="item.name" :value="item.value"
                             :label="item.name"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="资产数量" prop="quantity" style="width: 50%">
                <el-input
                    v-model="form.quantity"
                    placeholder="请输入资产数量"
                    type="number"
                    clearable
                    :disabled="form.assetType != 0"
                    style="width: 60%; min-width: 100px"
                />
              </el-form-item>
            </el-row>

            <el-row style="width: 100%;">
              <el-form-item label="挂账人" prop="manager" style="width: 50%">
                <el-select
                    v-model="form.manager"
                    placeholder="请选择用户"
                    clearable
                    filterable
                    style="width: 60%; min-width: 100px"
                >
                  <el-option
                      v-for="item in userOfBuyOptions"
                      :key="item.userId"
                      :label="`${item.realName}(${item.username})`"
                      :value="item.userId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="使用人" prop="partner" style="width: 50%">
                <el-select
                    v-model="form.partner"
                    placeholder="请选择用户"
                    clearable
                    filterable
                    style="width: 60%; min-width: 100px"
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
            </el-row>
            <el-row style="width: 100%;">
              <el-form-item label="所属地域" prop="regional" style="width: 50%">
                <el-select
                    v-model="form.regional"
                    placeholder="请选择地域"
                    clearable
                    allow-create
                    filterable
                    style="width: 60%; min-width: 100px"
                    @change="handleRegion()"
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
              <el-form-item label="开发间" prop="developRoom" style="width: 50%;">
                <el-input
                    v-model="form.developRoom"
                    placeholder="请输入开发间编号"
                    clearable
                    style="width: 60%; min-width: 100px"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="所属项目" prop="project" style="width: 50%">
                <el-select
                    v-model="form.projectId"
                    placeholder="请选择项目"
                    clearable
                    filterable
                    style="width: 60%; min-width: 100px"

                >
                  <el-option
                      v-for="(item,index) in projectsArray"
                      :key="item"
                      :label="item.projectName"
                      :value="item.projectId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="资产归属" prop="external" style="width: 50%">
                <el-checkbox-button v-model="form.external" :true-value="1" :false-value="0">
                  <template v-slot:default>
                    <el-tag v-if="form.external" type="warning">外部借入资产</el-tag>
                    <el-tag v-else type="primary">本地自有资产</el-tag>
                  </template>
                </el-checkbox-button>
              </el-form-item>
            </el-row>

            <el-form-item label="资产来源" prop="assetResource" style="width: 50%">
              <el-input
                  v-model="form.assetResource"
                  placeholder="请输入资产来源"
                  clearable
                  style="width: 100%; min-width: 100px"
              />
            </el-form-item>
            <el-form-item label="备注" prop="brief" style="width: 50%;">
              <el-input
                  v-model="form.brief"
                  type="textarea"
                  placeholder="请输入备注"
                  clearable
                  style="width: 100%; min-width: 100px"
              />
            </el-form-item>

            <el-row style="width: 100%">
              <el-form-item style="width: 50%;">
                <el-button type="warning" @click="cancel">取消</el-button>
              </el-form-item>

              <el-form-item style="width: 50%;">
                <el-button type="success" @click="submit">提交</el-button>
              </el-form-item>
            </el-row>
          </el-form>
        </div>
      </el-card>
    </el-col>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight, Search} from "@element-plus/icons-vue";
import {onMounted, reactive, ref} from "vue";
import {
  getSerialNumber,
  getRegions,
  saveAsset,
  getSerials,
  getSampleOrderUser,
   getAssetProjects
} from "@/api/AssetApi";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {useRouter} from "vue-router";
import {getSampleUser} from "@/api/UserApi";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {getSampleProject} from "@/api/ProjectApi";

const form = reactive<any>({
  assetId: "",
  assetName: "",
  assetResource: "无",
  assetType: 1,
  assetSerial: "",
  serialBNumber: 0,
  snCode: "",
  quantity: 1,
  partner: '',
  manager: '',
  regional: "",
  developRoom: "",
  external: 0,
  createdTime: new Date(),
  updatedTime: new Date(),
  brief: "",
  projectId:''
});
const $router = useRouter();
const typeData = [{name: "其他物料", value: 0}, {name: "开发板", value: 1}, {name: "平板", value: 2}, {
  name: "手机",
  value: 3
}, {name: "显示屏", value: 4}, {name: "外设", value: 5}, {name: "笔记本电脑", value: 6}, {name: "服务器", value: 7}]
const regionalArray = ref(["南京", "西安", "武汉"]);
const projectsArray = ref([])
const loading = ref<boolean>(true)
const serialArray = ref<any[]>([]);
const validateQuantity = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('资产数量必须是数字'));
  } else if (numberValue <= 0) {
    return callback(new Error('资产数量必须大于0'));
  } else {
    return callback();
  }
};
const formRules = ref({
  assetName: [
    {required: true, message: '资产名称不能为空', trigger: 'blur'}
  ],
  quantity: [
    {required: true, message: '资产数量不能为空', trigger: 'blur'},
    {validator: validateQuantity, trigger: 'blur'}
  ],
  manager: [
    {required: true, message: '挂账人不能为空', trigger: 'blur'}
  ],
  // partner: [
  //   {required: true, message: '使用人不能为空', trigger: 'blur'}
  // ],
  assetType: [
    {required: true, message: '资产类型不能为空', trigger: 'blur'}
  ],
  regional: [
    {required: true, message: '所属地域不能为空', trigger: 'blur'}
  ],
  assetSerial: [
    {required: true, message: '资产编号不能为空', trigger: 'blur'}
  ]
});
const formRef = ref<InstanceType<typeof ElForm>>();
const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);
const userOfBuyOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);
const isShow = ref('0')
function typeChange(value: any) {
  form.quantity = 1;
  // if (value == 0) {
  //   form.assetSerial = null;
  // } else {
  //   form.assetSerial = ""
  // }
}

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
      userOptions.value = res.list;

      console.log(userOptions.value)
    }
  });
}
function getuserOfBuyOptions() {
  // let userFilter = [
  //   {
  //
  //     field: 'status',
  //     type: 'in',
  //     value: [1, 2]
  //   }
  // ]
  getSampleOrderUser().then((res) => {
    if (res.code === 200) {
      userOfBuyOptions.value = res.list;
    }
  });
}


function handleChange(value: string) {
  if (value != undefined) {
    getSerialNumber(value).then((res) => {
      if (res.code === 200) {
        loading.value = false
        if (res.serialNumber == null) {
          form.serialBNumber = 0;
        } else {
          form.serialBNumber = res.serialNumber + 1;
        }

      }
    })
  }
}

function handleRegion(){
  if (form.regional == "南京"){
    form.developRoom = 'B栋西803'
  } else {
    form.developRoom = ''
  }
}
function handleProject(){

}
function handleClear() {
  form.assetSerial = ''
  form.serialBNumber = 0
  loading.value = true
}

function getRegionalList() {
  getRegions().then((res: any) => {
    if (res.code == 200) {
      regionalArray.value = [...new Set([...regionalArray.value, ...res.list])];
    }
  });
}
function getProjectsList(){
  getAssetProjects(isShow.value).then((res: any) =>{
    if(res.code == 200) {
      console.log('litt')
      console.log(res.list)
      projectsArray.value = res.list
      console.log(projectsArray.value)
    }
  })
}

function getSerialList() {
  getSerials().then((res: any) => {
    if (res.code == 200) {
      serialArray.value = [...new Set([...serialArray.value, ...res.list])];
    }
  });
}

function cancel() {
  ElMessageBox.confirm('退出将丢失已填写数据', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确认',
    type: 'warning'
  }).then(() => {
    $router.back()
  })
}

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      saveAsset(form).then(res => {
        if (res.code === 200) {
          ElMessage.success({
            message: "创建成功"
          })
          $router.push({path: "/home/asset"});
        }
      })
    } else {
      console.error('验证失败');
    }
  });
}

onMounted(() => {
  getUserOptions()
  getuserOfBuyOptions()
  getRegionalList()
  getSerialList()
  getProjectsList()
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
    padding: 12px;

    .form-inline {
      width: 80%;
      min-width: 800px;

      .el-input {
        --el-input-width: 220px;
      }

      .el-select {
        --el-select-width: 220px;
      }

      .el-checkbox-button {
        :deep(.el-checkbox-button__inner) {
          padding: 0;
        }
      }
    }
  }
}
</style>