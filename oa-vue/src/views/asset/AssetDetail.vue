<!--资产管理-详情-->
<!--25/7/18资产管理-详情 详情页按使用率（挂账人名下资产多少）排序-->
<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset' }">
          资产管理
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset/detail' }">
          <div style="font-weight: bolder; color: #41b883">资产详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <CustomTitle style="margin-top: 40px" title="资产信息"/>
      <el-card style="width: 100%;">
        <el-row style="width: 100%; justify-content: space-between; margin-bottom: 20px">
          <el-row>
            <span style="margin-right: 20px">创建时间：{{ CommonUtil.formatDateString(`${createdTime}z`) }}</span>
          </el-row>
          <div v-if="!isEdit">
            <el-button type="primary" plain @click="editEnable()"
            >点击编辑
            </el-button
            >
          </div>
          <div v-else>
            <el-button type="warning" plain @click="exitEdit()"
            >退出编辑
            </el-button
            >
            <el-button type="success" plain @click="submit()"
            >提交修改
            </el-button
            >
          </div>
          <el-dialog
              v-model="dialogVisible"
              title="警告"
              width="500"
              :before-close="handleClose"
          >
            <span>没有编辑权限，请联系管理员！</span>
            <template #footer>
              <div class="dialog-footer">
                <!-- <el-button @click="dialogVisible = false">取消</el-button> -->
                <el-button type="primary" @click="dialogVisible = false">
                  确认
                </el-button>
              </div>
            </template>
          </el-dialog>
        </el-row>
        <el-form
            :model="form"
            :rules="formRules"
            ref="formRef"
            class="form-inline"
            label-width="100px"
            label-position="right"
        >
          <el-row style="justify-content: center; width: 100%">
            <el-row style="width: 90%;">
              <el-col :span="24">
                <el-form-item label="资产编号" prop="assetSerial">
                  <el-input
                      v-model="form.serialBNumber"
                      placeholder="请输入资产编号"
                      clearable
                      :disabled="serialLoading"
                      style="width: 250px"
                  >
                    <template #prepend>
                      <el-select v-model="form.assetSerial" placeholder="请输入资产编号"
                                 clearable
                                 allow-create
                                 filterable
                                 :disabled="!isEdit"
                                 style="width: 180px; background-color: #ffffff;"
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
              </el-col>
            </el-row>
            <el-row style="width: 90%;">
              <el-col :span="12">
                <el-form-item label="资产名称" prop="assetName">
                  <el-input
                      v-model="form.assetName"
                      placeholder="请输入资产名称"
                      clearable
                      :disabled="!isEdit"
                      style="width: 250px"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="SN码" prop="snCode">
                  <el-input
                      v-model="form.snCode"
                      placeholder="请输入SN"
                      clearable
                      :disabled="!isEdit"
                      style="width: 250px"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%;">
              <el-col :span="12">
                <el-form-item label="资产类型" prop="assetType">
                  <el-select v-model="form.assetType" placeholder="请选择资产类型" style="width: 250px" clearable
                             filterable @change="typeChange" :disabled="!isEdit">
                    <el-option v-for="item in typeData" :key="item.name" :value="item.value"
                               :label="item.name"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="资产数量" prop="quantity">
                  <el-input
                      v-model="form.quantity"
                      placeholder="请输入资产数量"
                      type="number"
                      clearable
                      :disabled="form.assetType == 1 ? true :!isEdit"
                      style="width: 250px"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%">
              <el-col :span="12">
                <el-form-item label="挂账人" prop="manager">
                  <el-select
                      v-model="form.manager"
                      placeholder="请选择用户"
                      style="width: 250px"
                      clearable
                      filterable
                      :disabled="!isEdit"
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
              </el-col>
              <el-col :span="12">
                <el-form-item label="使用人" prop="partner">
                  <el-select
                      v-model="form.partner"
                      placeholder="当前无使用人，请选择用户"
                      style="width: 250px"
                      clearable
                      filterable
                      :disabled="!isEdit"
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
                <el-form-item label="所属地域" prop="regional">
                  <el-select
                      v-model="form.regional"
                      placeholder="请选择所属地域"
                      style="width: 250px"
                      clearable
                      allow-create
                      filterable
                      :disabled="!isEdit"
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
                <el-form-item label="开发间" prop="developmentRoom">
                  <el-input
                      v-model="form.developRoom"
                      placeholder="请输入开发间名称"
                      clearable
                      :disabled="!isEdit"
                      style="width: 250px"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row style="width: 90%">
              <el-col :span="12">
              <el-form-item label="所属项目" prop="project">
                <el-select
                    v-model="form.projectId"
                    placeholder="请选择项目"
                    clearable
                    filterable
                    style="width: 250px"
                    :disabled="!isEdit"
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
              </el-col>
              <el-col :span="12">
                <el-form-item label="资产归属" prop="external" style="width: 50%">
                  <el-checkbox-button v-model="form.external" :disabled="!isEdit" :true-value="1" :false-value="0">
                    <template v-slot:default>
                      <el-tag v-if="form.external" type="warning">外部借入资产</el-tag>
                      <el-tag v-else type="primary">本地自有资产</el-tag>
                    </template>
                  </el-checkbox-button>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="资产状态" prop="status" style="width: 50%">
                  <el-select v-model="form.status"  :disabled="true" :true-value="1" :false-value="0">
                    <el-option v-for="item in AssetsStatusOptions"
                               :key="item.code"
                               :label="item.label"
                               :value="item.code"
                               :disabled="item.code == 1"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row style="width: 90%">
              <el-form-item label="备注" prop="brief">
                <el-input
                    v-model="form.brief"
                    placeholder="请输入备注"
                    type="textarea"
                    clearable
                    :disabled="!isEdit"
                    style="width: 600px"
                />
              </el-form-item>
            </el-row>
          </el-row>
        </el-form>
      </el-card>

      <CustomTitle color="#000000" title="借调记录"/>
      <el-card v-infinite-scroll="load" infinite-scroll-immediate=false :infinite-scroll-disabled="disabled"
               style="width: 100%;height:400px;margin-top:15px;overflow: auto">
        <el-timeline v-if="secondmentInfo.length !=0" style="max-width: 600px;max-height:400px">
          <el-timeline-item v-for="(item) in secondmentInfo"
                            :timestamp=" CommonUtil.formatDateString(`${item.createdTime}z`)" placement="top">
            <el-card v-if="item.transferType == 0">
              <el-row style="display: flex;gap :10px">
                <el-col :span="20">
                  <el-row>
                    <div>操作类型：</div>
                    <el-tag>{{ typeToString(Number(item.transferType)) }}</el-tag>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>收件人：</div>
                    <div>{{ item.transferUser.realName }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>资产数量：</div>
                    <div>{{ item.quantity }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>所属地区：</div>
                    <div>{{ item.destination }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <el-tag type="success" style="margin-right: 10px">资产来源</el-tag>
                    <div>{{ item.brief }}</div>
                  </el-row>
                </el-col>
              </el-row>
            </el-card>
            <el-card v-else>
              <el-row style="display: flex;gap :10px">
                <el-col :span="20">
                  <el-row>
                    <div>操作类型：</div>
                    <el-tag>{{ typeToString(Number(item.transferType)) }}</el-tag>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>寄件人：</div>
                    <div>{{ item.createdUser.realName }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>收件人：</div>
                    <div>{{ item.transferUser.realName == null ? '客户' : item.transferUser.realName }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>借调资产数量：</div>
                    <div>{{ item.quantity == "" ? 'N/A' : item.quantity }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>借调地点：</div>
                    <div>{{ item.destination == "" ? 'N/A' : item.destination }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>寄件人电话：</div>
                    <div>{{ item.senderContact == "" ? 'N/A' : item.senderContact }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>收件人电话：</div>
                    <div>{{ item.recipientContact == "" ? 'N/A' : item.recipientContact }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>快递单号：</div>
                    <div>{{ item.courier == "" ? 'N/A' : item.courier }}</div>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-row>
                    <div>当前状态：</div>
                    <el-tag v-if="item.status == 2" type="success">已完成</el-tag>
                    <el-tag v-if="item.status == 1 && item.transferType == 2" type="warning">待签收</el-tag>
                    <el-tag v-if="item.status == 1 && (item.transferType == 4 )"
                            type="warning">待维修
                    </el-tag>
                    <el-tag v-if="item.status == 1 && item.transferType == 3"
                            type="warning">已转出
                    </el-tag>
                    <el-tag v-if="item.status == 3" type="danger">已撤销</el-tag>
                    <el-button
                        v-if="item.status == 1 && item.transferType == 2 && item.transferUser.userId == loginUser"
                        type="success" size="small"
                        style="margin-left: 20px"
                        @click="updateTransfer(item.transferId)">签收
                    </el-button>
<!--                    <el-button v-if="item.status == 1 && (item.transferType == 3 ||item.transferType == 4 )"-->
<!--                               type="success" size="small" style="margin-left: 20px"-->
<!--                               @click="recycle(item.transferId)">报废-->
<!--                    </el-button>-->
                  </el-row>
                </el-col>
                <el-col :span="20">
                  <el-row>
                    <div>备注：</div>
                    <el-input type="textarea" disabled :placeholder="item.brief"></el-input>
                  </el-row>
                </el-col>
              </el-row>
            </el-card>
          </el-timeline-item>
          <p v-if="loading">Loading...</p>
          <el-row v-if="noMore" style="width: 100%;justify-content: center;align-items: center">
            <el-text>暂无更多信息</el-text>
          </el-row>
        </el-timeline>
        <el-row v-else style="width:100%;height:300px;justify-content: center">
          <el-empty description="暂无借调信息"/>
        </el-row>
      </el-card>


    </el-col>
  </el-col>
</template>

<script setup lang="ts">
import {ArrowRight} from "@element-plus/icons-vue";
import {computed, onMounted, reactive, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {
  getSerialNumber,
  infoAsset,
  getRegions,
  getSerials,
  updateAsset,
  getSampleOrderUser,
  getAssetProjects
} from "@/api/AssetApi";
import {type ElForm, ElMessage, ElMessageBox} from "element-plus";
import {getSampleUser} from "@/api/UserApi";
import {getTransferList, confirmTransfer} from "@/api/TransferApi"
import CommonUtil from "@/utils/CommonUtil";
import CustomTitle from "@/views/components/CustomTitle.vue";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import storage from "@/utils/Storage";
import {AssetsStatusOptions} from "@/model/constants/OptionsConstants";
import {getSampleProject} from "@/api/ProjectApi";

interface AssetItem {
  assetId: string;
  assetName: string;
  assetType: number;
  status: number;
  assetSerial: string;
  serialBNumber: number;
  snCode: string;
  quantity: number;
  partner: string;
  manager: string;
  regional: string;
  developRoom: string;
  external: number;
    brief: string;
    projectId: string;
    projectName:string
}

const $router = useRouter();
const $route = useRoute();
const isEdit = ref<boolean>(false);
const dialogVisible = ref<boolean>(false);
const loginUser = storage.get(Constants.STORAGE_USER).userId;
const createdTime = ref<string>("")
const updatedTime = ref<string>("")
const totalTransfer = ref<number>(0)
const typeData = [{name: "其他物料", value: 0}, {name: "开发板", value: 1}, {name: "平板", value: 2}, {
  name: "手机",
  value: 3
}, {name: "显示屏", value: 4}, {name: "外设", value: 5}]
const serialArray = ref<any>([]);
const transferType = [{"code": -1, "message": "废弃"}, {"code": 0, "message": "来源"}, {
  "code": 1,
  "message": "借调"
}, {"code": 2, "message": "转移"}, {"code": 3, "message": "转出"}, {"code": 4, "message": "维修"}, {
  "code": 5,
  "message": "回收"
}]
const assetId = ref<string>($router.currentRoute.value.params.assetsId as string)
const regionalArray = ref(["南京", "西安", "武汉"]);
const projectsArray = ref()
const loading = ref(false);
const serialLoading = ref<boolean>(false)
const noMore = ref(false);
let totalPage = ref(0);
const disabled = computed(() => loading.value || noMore.value);
const recycleVisible = ref<boolean>(false);
const form = reactive<AssetItem>({
  assetId: $router.currentRoute.value.params.assetsId as string,
  assetName: "",
  assetType: 0,
  status: 0,
  assetSerial: "",
  serialBNumber: 0,
  snCode: "",
  quantity: 1,
  partner: '',
  manager: '',
  regional: "",
  developRoom: "",
  external: 0,
  brief: "",
  projectName:'',
  projectId:''
});

// const updateForm =

const pageForm = reactive<{
  page: number;
  limit: number;
  extra: any[]
}>({
  page: 1,
  limit: 10,
  extra: []
});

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
    {required: true, message: '资产名称不能为空', trigger: "blur"},
  ],
  assetSerial: [
    {required: true, message: '资产编号不能为空', trigger: 'blur'}
  ],
  quantity: [
    {required: true, message: '资产数量不能为空', trigger: 'blur'},
    {validator: validateQuantity, trigger: 'blur'}
  ],
  manager: [
    {required: true, message: '挂账人不能为空', trigger: 'blur'}
  ],

})

const formRef = ref<InstanceType<typeof ElForm>>();

const secondmentInfo = ref<any[]>([])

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


const handleClose = (done: () => void) => {
  ElMessageBox.confirm("Are you sure to close this dialog?")
      .then(() => {
        done();
      })
      .catch(() => {
        // catch error
      });
};
const isShow = ref('1')
const load = () => {
  pageForm.page++;
  getTransferList(pageForm).then((res) => {
    if (res.code == 200) {
      secondmentInfo.value = [...secondmentInfo.value, ...res.page.list];
      pageForm.page = res.page.currPage
      totalPage.value = res.page.totalPage;
      if (pageForm.page == totalPage.value) {
        noMore.value = true;
      }
    }
  })
}

const toTransfer = (assetId: any, realName: string, type: number) => {
  $router.push({path: `/home/asset/transfer/${assetId}`, query: {manager: realName, type: type}})
}

function typeToString(type: number) {
  switch (type) {
    case -1:
      return "废弃";
    case 0:
      return "来源";
    case 1:
      return "借调";
    case 2:
      return "转移";
    case 3:
      return "转出";
    case 4:
      return "维修";
    case 5:
      return "回收";
    case 6:
      return "退还客户";
    case 7:
      return "退库";
  }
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


function handleClear() {
  form.assetSerial = ''
  form.serialBNumber = 0
  serialLoading.value = true
}

function typeChange(value: any) {
  form.quantity = 1;
  if (value == 0) {
    form.assetSerial = "无";
    getSerialNumber("无").then((res) => {
      if (res.code === 200) {
        form.serialBNumber = res.serialNumber + 1;
      }
    })
  }
}

function editEnable() {
  isEdit.value = !isEdit.value;
  serialLoading.value = false
}

function exitEdit() {
  getData();
  isEdit.value = !isEdit.value;
  serialLoading.value = true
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

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      updateAsset(form).then(res => {
        if (res.code === 200) {
          getData();
          getTransfer();
          ElMessage.success({
            message: "修改项目信息成功！"
          })
          serialLoading.value = true
          isEdit.value = !isEdit.value;
        }
      })
    } else {
      console.error('格式错误');
    }
  });

}

function updateTransfer(transferId: string) {
  ElMessageBox.confirm('是否确认签收该资产?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    confirmTransfer(transferId).then((res) => {
      if (res.code == 200) {
        ElMessage.success("确认成功！")
        getTransfer();
        getData();
      }
    })
  })
}

function recycle(currentTransferId: string) {
  ElMessageBox.confirm('是否确认该资产报废?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    $router.push({
      path: `/home/asset/transfer/${assetId.value}`,
      query: {type: -1, assetId: assetId.value, currentTransferId: currentTransferId}
    })
  })
}

function getData() {
  infoAsset(assetId.value).then(
      (res) => {
        if (res.code == 200) {
          console.log(res.asset)
          form.assetName = res.asset.assetName;
          form.assetType = res.asset.assetType;
          form.assetSerial = res.asset.assetSerial;
          form.serialBNumber = res.asset.serialBNumber;
          form.snCode = res.asset.snCode;
          form.quantity = res.asset.quantity;
          form.partner = res.asset.partner.userId;
          form.manager = res.asset.manager.userId;
          form.regional = res.asset.regional;
          form.developRoom = res.asset.developRoom;
          form.external = res.asset.external;
          form.brief = res.asset.brief;
          form.status = res.asset.status
          form.projectName = res.asset.projectName;
          form.projectId = res.asset.projectId;
          createdTime.value = res.asset.createdTime;
          updatedTime.value = res.asset.updatedTime;
        }
      }
  );
}

function getTransfer() {
  pageForm.extra.push({
    type: 'equal',
    field: 'assetId',
    value: assetId.value
  })
  getTransferList(pageForm).then((res) => {
    totalTransfer.value = res.page.totalCount
    secondmentInfo.value = res.page.list
    pageForm.page = res.page.currPage
    totalPage.value = res.page.totalPage;
    if (pageForm.page == totalPage.value) {
      noMore.value = true;
    }
    if (res.page.list[0].status == 1 && form.status == 1) {
      ElMessage.warning("该资产正在等待签收！")
    }
  })
}

onMounted(() => {
  getSerialList()
  getRegionalList()
  getData()
  getUserOptions()
  getProjectsList()
  getuserOfBuyOptions()
  getTransfer()
});

watch(() => $route.path, () => {
  assetId.value = $route.query.assetId as string
  pageForm.extra = []
  getTransfer();
  getData();
  getUserOptions()
  getuserOfBuyOptions()

})

</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 95%;

  .content-fixed {
    width: 100%;
    position: fixed;
    height: 50px;
    padding: 12px;
    display: flex;
    z-index: 100;
    justify-content: space-between;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .content {
    width: 100%;
    height: 80%;
    padding: 12px;

    .pagination-container {
      // position: fixed;
      bottom: 0;
      left: 0;
      right: 0; /* 确保它覆盖整个宽度 */
      background-color: #ffffff;
      z-index: 999;
      padding: 10px 0;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
    }

    .form-inline {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: space-between;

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

    .card-view {
      display: flex;
      flex-direction: column;
      align-content: space-around;
      gap: 10px;
    }
  }
}
</style>