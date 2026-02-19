<!--资产管理-->
<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/asset' }">
          <div style="font-weight: bolder; color: #41b883">资产管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <el-row style="width:100%;display: flex; justify-content: space-between; align-items: center">
        <div style="display: flex; flex-direction: column">
          <el-button-group class="group-button-regional">
            <el-button :class="{ 'is-active': regional === item }" v-for="(item, index) in regionalArray" type="primary"
                       @click="handleSelectChange(item)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px">{{ item ?? '其他' }}
            </el-button>
          </el-button-group>
          <el-button-group class="group-button-status" style="margin-top: 12px">
            <el-button :class="{ 'is-active': status === 0 }"
                       @click="handleStatus(0)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              全部
            </el-button>
            <el-button v-if="regional != '全部'"
                       :class="{ 'is-active': status === 1 }"
                       @click="handleStatus(1)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              归属本地
            </el-button>
            <el-button v-if="regional != '全部'"
                       :class="{ 'is-active': status === 2 }"
                       @click="handleStatus(2)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              借调(借入)
            </el-button>
            <el-button v-if="regional != '全部'"
                       :class="{ 'is-active': status === 3 }"
                       @click="handleStatus(3)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              借调(借出)
            </el-button>
            <el-button
                :class="{ 'is-active': status === 4 }"
                @click="handleStatus(4)"
                style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              待确认
            </el-button>
            <el-button
                :class="{ 'is-active': status === 5 }"
                @click="handleStatus(5)"
                style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px; background-color: #86d7fb">
              外部资产
            </el-button>
            <el-button :class="{ 'is-active': status === 6 }"
                       type="info"
                       @click="handleStatus(6)"
                       style="width: 72px; height: 24px; margin-right: 20px; border-radius: 5px; font-size: 12px">其他
            </el-button>
          </el-button-group>
        </div>
        <el-row>
          <el-input
              v-model="search.value"
              clearable
              style="max-width: 400px"
              class="input-with-select"
          >
            <template #prepend>
              <el-select
                  v-model="search.prop"
                  multiple
                  value-key="field"
                  :multiple-limit="2"
                  placeholder="请选择搜索条件"
                  style="width: 220px"
                  @change="handleSearchChange"
              >
                <el-option label="资产编号" :value="{field: 'serial', type: 'apply_like'}"/>
                <el-option label="资产名称" :value="{field: 'assetName', type: 'like'}"/>
                <el-option label="SN码" :value="{field: 'snCode', type: 'like'}"/>
                <el-option label="挂账人" :value="{field: 'managerName', type: 'like'}"/>
                <el-option label="使用人" :value="{field: 'partnerName', type: 'like'}"/>
                <el-option label="所属项目" :value="{field: 'projectName', type: 'like'}"/>
              </el-select>
            </template>
            <template #append>
              <el-button :icon="Search" @click="getData"/>
            </template>
          </el-input>
          <el-button type="primary" size="default" icon="Plus" @click="toAdd" style="font-size: 12px; margin-left: 20px"
          >添加资产
          </el-button>
        </el-row>
      </el-row>
      <!-- 表格组件 -->
      <el-table
          :data="pageInfo.list"
          highlight-current-row
          v-loading="loading"
          :border="true"
          element-loading-text="拼命加载中"
          style="width: 100%; flex: 1; margin-top: 10px"
          :stripe="true"
          table-layout="fixed"
          :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}"
          :scrollbar-always-on="true"
          :cell-border="true"
      >
        <el-table-column
            align="center"
            prop="assetName"
            label="资产名称"
            min-width="150"
        >
          <template #default="scope">
            <el-row>
              <span>{{
                  scope.row.assetName
                }}</span>
              <el-tag v-if="scope.row.external" style="background-color: #ad8cff; color: white; margin-left: 5px">
                外部资产
              </el-tag>

            </el-row>

          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="assetSerial"
            label="资产编号"
            min-width="120"
        >
          <template #default="scope">
            <span>{{
                scope.row.assetSerial == null ? '无' : scope.row.assetSerial + convertNumberToString(scope.row.serialBNumber)
              }}</span>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="assetSerial"
            label="SN"
            min-width="120"
        >
          <template #default="scope">
            <span>{{ scope.row.snCode == null ? '无' : scope.row.snCode }}</span>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            label="资产类型"
            min-width="100"
        >
          <template #default="scope">
            <span>{{ getAssetType(scope.row.assetType) }}</span>
          </template>
        </el-table-column>
        <el-table-column
            prop="quantity"
            label="资产数量"
            sortable
            align="center"
            min-width="90"
        >
        </el-table-column>
        <el-table-column
            align="center"
            prop="manager.realName"
            label="挂账人"
            min-width="100"
        >
          <template #default="scope">
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="partner.realName"
            label="当前使用人"
            min-width="100"
        >
          <template #default="scope">
            <span>{{
                scope.row.partner.realName === null ? '无' : scope.row.partner.realName
              }}</span>
          </template>
        </el-table-column>
        <el-table-column
            align="center"
            prop="regional"
            label="所属地域"
            min-width="120"
        >
        </el-table-column>
        <!--        <el-table-column-->
        <!--            align="center"-->
        <!--            prop="belongDevelopRoom"-->
        <!--            label="所属开发间"-->
        <!--            min-width="100"-->
        <!--        >-->
        <!--        </el-table-column>-->
        <el-table-column
            align="center"
            prop="destination"
            label="当前所处地域"
            min-width="120"
        >
          <template #default="scope">
            <span>{{
                scope.row.destination == '' ? '系统外' : (scope.row.status == 1 ? '正在送往---' + scope.row.destination : scope.row.destination)
              }}</span>
          </template>
        </el-table-column>
        <!--        <el-table-column-->
        <!--            align="center"-->
        <!--            prop="developRoom"-->
        <!--            label="当前开发间"-->
        <!--            min-width="100"-->
        <!--        >-->
        <!--        </el-table-column>-->
        <el-table-column align="center" prop="brief" label="备注" min-width="150">
        </el-table-column>
        <el-table-column
            align="center"
            prop="status"
            label="状态"
            min-width="120"
        >
          <template #default="scope">
            <el-tag v-if="scope.row.status === 0" style="background-color: #7db2ff; color: white">正常</el-tag>
            <el-tag v-else-if="scope.row.status === 1" style="background-color: #ea7c01; color: white">待签收</el-tag>
            <el-tag v-else-if="scope.row.status === 2" style="background-color: #ea7c01; color: white">转出</el-tag>
            <el-tag v-else-if="scope.row.status === 3" style="background-color: #ea7c01; color: white">维修</el-tag>
            <el-tag v-else-if="scope.row.status === 4" style="background-color: #d3d3d3; color: white">报废</el-tag>
            <el-tag v-else-if="scope.row.status === 6" style="background-color: #d3d3d3; color: white">退还客户</el-tag>
            <el-tag v-else-if="scope.row.status === 7" style="background-color: #d3d3d3; color: white">退库</el-tag>
            <el-tag v-else-if="scope.row.status === -1" style="background-color: #d3d3d3; color: white">废弃</el-tag>
          </template>
        </el-table-column>
        <el-table-column align="center" label="操作" min-width="155" fixed="right">
          <template #default="scope">
            <el-row style="align-items: center">
              <el-button size="small" @click="toAssetDetail(scope.row.assetId)"
              >详情
              </el-button
              >
              <el-dropdown v-if="scope.row.status == 0"
                           @command="(command: number) => handleCommand(command, scope.row)" style="margin-left: 10px">
                <template v-slot:default>
                  <el-icon>
                    <Setting/>
                  </el-icon>
                </template>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item :command="1">借调</el-dropdown-item>
                    <el-dropdown-item :command="2">转移</el-dropdown-item>
                    <el-dropdown-item :command="3">转出</el-dropdown-item>
                    <el-dropdown-item :command="4">维修</el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>

              <el-dropdown v-if="scope.row.status != 0"
                           @command="(command: number) => handleOperation(command, scope.row)"
                           style="margin-left: 10px">
                <template v-slot:default>
                  <el-icon>
                    <warning/>
                  </el-icon>
                </template>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item :command="1"
                                      v-if="scope.row.status != 0">撤销
                    </el-dropdown-item>
                    <el-dropdown-item :command="2"
                                      v-if="scope.row.status == 1">
                      签收
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>

              <!--              <el-button v-if="scope.row.status != 0 && scope.row.transferCreatedUser == loginUser" size="small"-->
              <!--                         type="danger" @click="repeal(scope.row)" style="width: 60px">-->
              <!--                撤销-->
              <!--              </el-button>-->

              <!--              <el-button-->
              <!--                  v-if="scope.row.status == 1 && scope.row.transferCreatedUser != loginUser && scope.row.transferUser == loginUser"-->
              <!--                  size="small"-->
              <!--                  @click="confirm(scope.row)"-->
              <!--                  type="danger" style="width: 60px">-->
              <!--                确认状态-->
              <!--              </el-button>-->

            </el-row>

          </template>

        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <el-row class="pagination-container">
        <el-pagination
            :current-page="form.page"
            :page-size="form.limit"
            :page-sizes="pageSizes"
            :total="pageInfo.totalCount"
            size="small"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"
        />
      </el-row>
    </el-col>
  </el-col>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {listAsset, deleteAsset, getRegions, updateAsset} from "@/api/AssetApi";
import {confirmTransfer, repealTransfer} from '@/api/TransferApi'
import {ArrowRight, Search, Warning} from "@element-plus/icons-vue";
import {ElMessage, ElMessageBox} from "element-plus";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {getSampleUser} from "@/api/UserApi";
import {getSampleOrderUser} from "@/api/AssetApi";
import storage from "@/utils/Storage";

const $router = useRouter();
const $route = useRoute();
const loading = ref(false);
const search = reactive<{
  prop: any[],
  value: string,
  placeHolder: string
}>({
  prop: [{field: 'assetName', type: 'like'}, {field: 'serial', type: 'apply_like'}],
  value: '',
  placeHolder: '请输入资产编号'
})
const regional = ref<string>("全部")
const field = ref<string | undefined>($route.query.regional as string);
const regionalArray = ref(["全部", "南京", "西安", "武汉"]);
const status = ref<number>(0);
const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});
const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);
const pageSizes = ref([10, 20, 30, 40, 50]);

const handleSelectChange = (value: any) => {
  if (value === '全部') {
    status.value = ([1, 2, 3].includes(status.value)) ? 0 : status.value
  }
  regional.value = value
}


// 获取用户-挂账人
function getUserOptions() {
  getSampleUser([]).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
}

function getAssetType(index: number) {
  switch (index) {
    case 0:
      return '其他物料';
    case 1:
      return '开发板';
    case 2:
      return '平板';
    case 3:
      return '手机';
    case 4:
      return '显示屏';
    case 5:
      return '外设';
    case 6:
      return '笔记本电脑';
    case 7:
      return '服务器';
    default:
      return '无'
  }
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

function handleStatus(type: number) {
  status.value = type;
  getData();
}

function handleSearchChange(value: string) {
  const uniqueValues = [...new Set(value)];
  if (uniqueValues.length < value.length) {
    search.prop = uniqueValues; // 更新为唯一值
  }
}


function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function handleCommand(command: number, data: any) {
  toTransfer(data.assetId, data.manager.realName, command)
}

function handleOperation(command: number, data: any) {
  switch (command) {
    case 1:
      repeal(data);
      break;
    case 2:
      confirm(data)
      break;
    case 3:
      recycle(data)
      break;
  }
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
        getData()
      }
    })
  })
}

function dateFormatter(row: any, column: any, cellValue: any) {
  if (!cellValue) {
    return "";
  }
  const date = new Date(cellValue);
  const year = date.getFullYear();
  const month = ("0" + (date.getMonth() + 1)).slice(-2);
  const day = ("0" + date.getDate()).slice(-2);
  const hour = ("0" + date.getHours()).slice(-2);
  const minute = ("0" + date.getMinutes()).slice(-2);
  const second = ("0" + date.getSeconds()).slice(-2);
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
}

function setStorage() {
  Storage.set(Constants.STORAGE_ASSET_REMINDER, {
    regional: regional.value,
    status: status.value,
    search: search,
    form: form
  })

}

function repeal(data: any) {
  ElMessageBox.confirm('是否撤销操作?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    repealTransfer(data.transferId).then((res: any) => {
      if (res.code == 200) {
        ElMessage.success("撤销成功！")
        getData()
      }
    })
  })
}

function confirm(data: any) {
  ElMessageBox.confirm('是否确认签收该资产?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    confirmTransfer(data.transferId).then((res) => {
      if (res.code == 200) {
        ElMessage.success("确认成功！")
        getData();
      }
    })
  })
}

function recycle(data: any) {
  ElMessageBox.confirm('是否确认回收该资产?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    setStorage();
    $router.push({
      path: `/home/asset/transfer/${data.assetId}`,
      query: {type: 5, assetId: data.assetId, currentTransferId: data.transferId}
    })
  })
}


function getData() {
  form.extra = []
  getRegions().then((res: any) => {
    if (res.code == 200) {
      regionalArray.value = [
        ...new Set(
            regionalArray.value
                .concat(
                    ...res.list.filter((item:any) => item !== "")
                )
        )
      ];
    }
  });
  switch (status.value) {
    case 0:
      if (regional.value != '全部') {
        form.extra.push({
          type: 'or',
          value: [{
            field: 'regional',
            type: 'equal',
            value: regional.value
          }, {
            field: 'destination',
            type: 'equal',
            value: regional.value
          }],
        })
      }
      break;
    case 1:
      form.extra.push({
        type: "equal",
        field: "destination",
        value: regional.value
      })
      if (regional.value != '全部') {
        form.extra.push({
          type: "equal",
          field: "regional",
          value: regional.value
        });
      }
      break;
    case 2:
      if (regional.value != '全部') {
        form.extra.push({
          type: "notequal",
          field: "regional",
          value: regional.value
        });
        form.extra.push({
          type: "equal",
          field: "destination",
          value: regional.value
        });
      }
      break;
    case 3:
      if (regional.value != '全部') {
        form.extra.push({
          type: "equal",
          field: "regional",
          value: regional.value,
        })
        form.extra.push({
          type: "notequal",
          field: "destination",
          value: regional.value,
        })
      }
      break;
    case 4:
      form.extra.push({
        type: "equal",
        field: "status",
        value: 1,
      })
      if (regional.value != '全部') {
        form.extra.push({
          type: "equal",
          field: "destination",
          value: regional.value,
        })
      }
      break;
    case 5:
      form.extra.push({
        type: "equal",
        field: "external",
        value: 1,
      })
      if (regional.value != '全部') {
        form.extra.push({
          type: 'or',
          value: [{
            field: 'regional',
            type: 'equal',
            value: regional.value
          }, {
            field: 'destination',
            type: 'equal',
            value: regional.value
          }],
        })
      }
      break;
    case 6:
      form.extra.push({
        type: "notin",
        field: "status",
        value: [0, 1],
      })
      if (regional.value != '全部') {
        form.extra.push({
          type: 'or',
          value: [{
            field: 'regional',
            type: 'equal',
            value: regional.value
          }, {
            field: 'destination',
            type: 'equal',
            value: regional.value
          }],
        })
      }
      break;
  }
  if (search.prop && search.value != null && search.value.trim().length) {
    if (search.prop.length == 1) {
      form.extra.push({
        type: search.prop[0].type,
        field: search.prop[0].field,
        value: search.value
      });
    } else if (search.prop.length == 2) {
      form.extra.push({
        type: 'or',
        value: [{
          type: search.prop[0].type,
          field: search.prop[0].field,
          value: search.value
        }, {
          type: search.prop[1].type,
          field: search.prop[1].field,
          value: search.value
        }],
      })
    }
  }

  listAsset(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
    }
  });
}

function initData() {
  getUserOptions()
  const data = Storage.get(Constants.STORAGE_ASSET_REMINDER)
  if (data) {
    regional.value = data.regional;
    status.value = data.status;
    search.prop = data.search.prop;
    search.value = data.search.value;
    form.limit = data.form.limit;
    form.page = data.form.page;
  }
  Storage.set(Constants.STORAGE_ASSET_REMINDER, null)
}

function deleteAssets(assetId: any) {
  ElMessageBox.confirm("确定删除该资产?", "提示", {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(async () => {
    deleteAsset([assetId]).then((res) => {
      if (res.code == 200) {
        getData()
      }
    })
  })
}

const toAssetDetail = (assetId: any) => {
  setStorage();
  $router.push(`/home/asset/detail/${assetId}`);
};

const toAdd = () => {
  setStorage();
  $router.push("/home/asset/add");
};

const toTransfer = (assetId: any, realName: string, type: number) => {
  setStorage();
  $router.push({path: `/home/asset/transfer/${assetId}`, query: {manager: realName, type: type}})
}

watch(
    () => regional.value,
    (newValue) => {
      getData()
    },
    {deep: true}
);

onMounted(() => {
  initData();
  getData();
});
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 40px);
    padding: 12px;
    display: flex;
    flex-direction: column;

    .group-button-regional {
      .el-button {
        background-color: #ecf5ff; /* 选中按钮的背景颜色 */
        color: #40a8ff; /* 选中按钮的文字颜色 */
        border-color: #ecf5ff;
      }

      .is-active {
        background-color: #409eff; /* 设置选中状态的背景颜色 */
        color: white; /* 设置选中状态的字体颜色 */
        border-color: #409EFFFF;
      }
    }

    .group-button-status {
      .el-button {
        color: white;
      }

      .is-active {
        border-width: 2px;
        color: #ffffff;
        background-color: #409eff !important;
        border-color: #409eff;
      }
    }

    .pagination-container {
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: row;
      justify-content: end;
    }
  }
}
</style>