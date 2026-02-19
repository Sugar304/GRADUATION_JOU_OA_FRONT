<!--项目管理-->
<!--25/7/22项目管理-成本显示 更改成本显示（被除数curen改为invest）-->
<!--25/7/23项目管理- 2576进入项目详情之后返回， 无法回到查看的页面(增加keep-alive，onactive对高度赋值)-->
<template>
  <el-col id="container-project" class="container-project">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project' }">
          <div style="font-weight: bolder; color: #41b883">项目管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content">
      <!-- 搜索筛选 -->
      <el-form
          :inline="true"
          style="display: flex; justify-content: space-between; align-items: start; flex-direction: row"
          @submit.native.prevent
      >
        <el-row style="align-items: center; flex: 1; margin-bottom: 10px;">
          <div style="width: 100%; display: flex; flex-direction: column;">
            <div style="display: flex; width: 100%">
              <el-form-item style="flex-shrink: 0;">
                <el-button
                    type="primary"
                    plain
                    :class="{'group-button-sec': true, 'active': selectedLob.length === 0 }"
                    style="border: none; min-width: 50px;"
                    @click="handleDataLob([])"
                >全部
                </el-button>
              </el-form-item>
              <!-- LOB Filter Buttons -->
              <div style="width: 0; flex-grow: 1">
                <div style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 100%;"
                     @wheel.prevent="handleLobWheel">

                  <el-form-item v-for="item in lobOptions"
                                :key="item.lobId"
                                style="flex-shrink: 0;">
                    <el-tooltip
                        :content="item.lobName"
                        placement="top"
                        :show-after="200"
                    >
                      <el-button
                          type="primary"
                          plain
                          :class="{'group-button-sec': true, 'active': selectedLob.includes(item.lobId) }"
                          style="border: none; min-width: 50px; padding: 0 10px;"
                          @click="handleDataLob([item.lobId])"
                      >
                        {{ item.lobName }}
                      </el-button>
                    </el-tooltip>
                  </el-form-item>
                </div>
              </div>
            </div>
            <div style="width: 100%; display: flex;">
              <el-form-item>
                <el-button
                    type="primary"
                    plain
                    :class="{'group-button-sec': true,  'active': selectedStatus === undefined }"
                    style="border: none;"
                    @click="handleDataStatus()"
                >全部
                </el-button>
              </el-form-item>
              <div style="width: 0; flex-grow: 1">
                <div style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 100%;"
                     @wheel.prevent="handleStatusWheel">
                  <el-form-item v-for="item in statusOptions">
                    <el-button
                        type="primary"
                        plain
                        :class="{'group-button-sec': true, 'active': selectedStatus === item.value }"
                        style="border: none;"
                        @click="handleDataStatus(item.value)"
                    >{{ item.status }}
                    </el-button>
                  </el-form-item>
                </div>
              </div>
            </div>
          </div>

          <!-- Status Filter Buttons -->
        </el-row>

        <el-row v-if="!showArchive && !showDelete" style="justify-content: end; align-items: center; width: 750px">
          <el-select
              v-model="searchDeptId"
              multiple
              placeholder="请选择交付主体"
              clearable
              :collapse-tags="true"
              :collapse-tags-tooltip="true"
              @change="handleDeptIdChange"
              style="width: 150px; margin-right: 10px; max-width: 100%"
          >
            <el-option
                v-for="item in deptOptions"
                :key="item.deptId"
                :label="item.deptName"
                :value="item.deptId"
            >
            </el-option>
          </el-select>
          <el-input
              v-model="searchProject"
              placeholder="输入项目/运管项目名"
              clearable
              style="width: 270px; margin-right: 10px; max-width: 20%"
              @clear="clearSearch"
              @keyup.enter="getData()"
          ></el-input>
          <el-tree-select
              v-model="searchManagers"
              class="fixed-select"
              placeholder="请选择经理"
              :data="managerTreeOptions"
              multiple
              filterable
              clearable
              show-checkbox
              :render-after-expand="false"
              :default-expand-all="true"
              :check-strictly="true"
              :check-on-click-node="true"
              :collapse-tags="true"
              :collapse-tags-tooltip="true"
              :teleported="true"
              popper-class="custom-tree-select-dropdown"
              style="width: 170px; margin-right: 10px; max-width: 100%"
          >
            <template v-slot="data">
              <div style="font-size: 13px">
                {{ data.data.label }}
              </div>
            </template>
          </el-tree-select>

          <el-button
              type="primary"
              icon="Search"
              @click="getData()"
              style="width: 10%"
          >搜索
          </el-button>

          <el-button
              type="primary"
              icon="Plus"
              @click="toAdd"
          >新建项目
          </el-button>

        </el-row>

        <el-row
            style="justify-content: end; align-items: center; min-width: 550px;"
            v-if="showArchive || showDelete">
          <el-button @click="cancelSelect" style="margin-right: 10px">取消</el-button>
          <el-button v-if="showArchive" type="primary" style="width: 18%; margin-right: 10px" @click="batchArchive">
            确认归档
          </el-button>
          <el-button v-if="showDelete" type="danger" style="width: 18%; margin-right: 10px"
                     @click="batchDelete">确认删除
          </el-button>
        </el-row>

        <el-row style="justify-content: center; align-items: center; ">
          <el-menu
              mode="horizontal"
              :ellipsis="true"
              :collapse="true"
              @select="handleCommend"
              active-text-color="#000000"
              style="--el-menu-horizontal-height: 0; border-bottom: 0 !important;"
          >
            <el-menu-item index="1">归档</el-menu-item>
            <!--            <el-menu-item index="2">删除</el-menu-item>-->
            <el-sub-menu index="3">
              <template #title>
                导入
              </template>
              <el-menu-item index="3-1">
                批量导入项目成本比例
              </el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="4">
              <template #title>
                导出
              </template>
              <el-menu-item index="4-1">
                批量导出项目列表
              </el-menu-item>
            </el-sub-menu>
          </el-menu>

          <el-icon @click="toggleOperations" style="font-size: 25px;color: #8f8f8f; margin-right: 40px">
            <Delete/>
          </el-icon>
        </el-row>

      </el-form>
      <!--列表-->
      <div class="contentTable" ref="scrollRef">
        <el-table
            ref="projectTable"
            :data="transformedData"
            highlight-current-row
            fit
            v-loading="loading"
            :border=true
            size="small"
            element-loading-text="拼命加载中"
            table-layout="fixed"
            @selection-change="handleSelectionChange"
            style="width: 100%; flex: 1"
            :stripe=false
            :span-method="tableSpanMethod"
            :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}"
            :row-class-name="tableRowClassName"
            :scrollbar-always-on="true" :cell-border="true"
        >
          <el-table-column class-name="column-select" width="30" v-if="showArchive || showDelete" type="selection"
                           :selectable="selectable"/>
          <el-table-column
              label="项目名称"
              align="center"
              min-width="150"
              prop="projectName"
          >
            <template v-slot:default="scope" style="height: 100%">
              <!--            <el-tooltip v-if="scope.row.divisions[0].archive" content="归档">-->
              <el-row :gutter="2" @click="toProjectDetail(scope.row)">
                <el-col :span="4">
                  <el-image :src="assets.ic_archived" style="width: 90%;"
                            v-if="scope.row.divisions[0].archive"></el-image>
                </el-col>
                <el-col :span="20" align="left">
                  <el-text
                      class="project-name-text"
                      :class="{ 'archive-project': scope.row.divisions[0].archive }"
                      style="display: inline-block; vertical-align: middle; word-wrap: break-word;"
                  >
                    {{ scope.row.projectName }}
                  </el-text>
                </el-col>
              </el-row>
              <!--            </el-tooltip>-->
            </template>
          </el-table-column>
          <el-table-column
              label="业务线(交付部门)"
              align="center"
              min-width="70"
          >
            <template #header>
              <div style="text-align: center;">
                <div>业务线</div>
                <div>（交付主体）</div>
              </div>
            </template>
            <template v-slot:default="scope">
              <div>{{ scope.row.lob?.lobName || '' }}</div>
              <div v-if="scope.row.divisions[0].dept">({{ scope.row.divisions[0]?.dept?.deptName }})</div>
            </template>
          </el-table-column>
          <el-table-column
              label="项目经理"
              align="center"
              min-width="60"
              prop="divisions[0].divisionManager.realName"
          >
          </el-table-column>

          <el-table-column
              label="客户"
              align="center"
              min-width="120"
              prop="divisions[0].customer.customerName"
          >
          </el-table-column>

          <el-table-column
              align="center"
              min-width="90"
          >
            <template #header>
              <div style="text-align: center;">
                <div>芯片平台</div>
                <div>（OH版本）</div>
              </div>
            </template>
            <template v-slot:default="scope">
              <div style="display: flex; flex-direction: column; align-items: center;">
              <span v-if="scope.row.divisions?.[0]?.platform">
              {{ tranString(scope.row.divisions[0].platform) ? tranString(scope.row.divisions[0].platform) : '' }}
              </span>
                <!--              <div-->
                <!--                  style="width: 80px; height: 2px; background: linear-gradient(to right, transparent, #409EFF, transparent); margin: 4px 0;"></div>-->
                <span v-if="scope.row.divisions?.[0]?.oh" style="width: 100%; color: #64748b; ">
              ({{ (scope.row.divisions[0].oh) ? (scope.row.divisions[0].oh) : '' }})
              </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
              prop="division.contractStatus"
              label="合同状态"
              align="center"
              width="68"
          >
            <template #default="scope">
            <span :class="{ 'special-status': [0, 4].includes(scope.row.divisions[0].contractStatus) }"
                  style="display: inline-block; padding: 2px 6px;">
              {{ getContractStatusLabel(scope.row.divisions[0].contractStatus) }}
            </span>
            </template>
          </el-table-column>
          <el-table-column
              label="项目状态"
              align="center"
              width="68"
          >
            <template v-slot:default="scope">
              <div>{{ formatProjectStatus(scope.row.divisions[0].divisionStatus) }}</div>
            </template>
          </el-table-column>
<!--TODO-->
          <el-table-column label="项目周期" align="center" min-width="90">
            <template #default="scope">
              <div style="display: flex; flex-direction: column; align-items: center;">
              <span v-if="scope.row.divisions?.[0]?.startTime">
              {{ CommonUtil.formatUTCDateString(scope.row.divisions?.[0]?.startTime).slice(0, -9) }}
              </span>
                <div
                    style="width: 80px; height: 2px; background: linear-gradient(to right, transparent, #409EFF, transparent); margin: 4px 0;"></div>
                <span v-if="scope.row.divisions?.[0]?.endTime">
              {{ CommonUtil.formatUTCDateString(scope.row.divisions?.[0]?.endTime).slice(0, -9) }}
              </span>
                <el-image v-else :src="assets.ic_infinitely" style="width: 20px; color: red"></el-image>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              label="整体状态"
              align="center"
              width="71"
          >
            <template v-slot:default="scope">
              <el-tag
                  :style="{backgroundColor: scope.row.divisions[0].summary.backgroundColor, color: scope.row.divisions[0].summary.color}"
                  style="border-width: 0">
                {{ getExposureText(scope.row.divisions[0].exposure) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column
              label="立项工作量"
              align="center"
              min-width="60"
          >
            <template v-slot:default="scope">
              <div>{{ parseFloat(scope.row.divisions[0].totalWorkLoad).toFixed(2) }}</div>
            </template>
          </el-table-column>

          <el-table-column
              label="项目进度"
              align="center"
              width="230"
          >
            <template v-slot:default="scope">
              <el-row>
                <el-text style="width: 25%">交付：</el-text>
                <el-progress
                    :percentage="scope.row.divisions[0].delivery ? Number(parseFloat(scope.row.divisions[0].delivery).toFixed(2)) : 0"
                    style="width: 75%"
                    :stroke-width="20"
                    :text-inside="true"
                ></el-progress>
              </el-row>
              <el-row>
                <el-text style="width: 25%">成本：</el-text>
                <el-progress
                    :percentage="calculatePercentage(scope.row.divisions[0])"
                    style="width: 75%"
                    :stroke-width="20"
                    :text-inside="true"
                    :color="setColor(scope.row)"
                ></el-progress>
              </el-row>
              <el-row>
                <el-text style="width: 25%">回款：</el-text>
                <el-progress
                    :percentage="scope.row.divisions[0].paymentProgress ? Number(parseFloat(scope.row.divisions[0].paymentProgress).toFixed(2)) : 0"
                    style="width: 75%"
                    :stroke-width="20"
                    :text-inside="true"
                ></el-progress>
              </el-row>
            </template>
          </el-table-column>

          <el-table-column
              label="一句话进展"
              align="center"
              min-width="300"
          >
            <template v-slot:default="scope">
              <div style="width: 100%; height: 100%; display: flex;flex-direction: column; align-items: start">
                <el-row style="width: 100%; align-items: center" justify="space-between">
                  <el-text size="small" style="font-weight: bolder">
                    {{
                      scope.row.divisions[0].summary && scope.row.divisions[0].summary.createdTime ? CommonUtil.transferUTCDate(scope.row.divisions[0].summary.createdTime).toLocaleDateString() : ''
                    }}
                  </el-text>
                  <el-icon v-if="scope.row.divisions[0].summary?.exposure"
                           :color="scope.row.divisions[0].summary.color">
                    <InfoFilled/>
                  </el-icon>
                </el-row>
                <div v-if="scope.row.divisions[0].summary?.exposure"
                     style="width: 100%; display: flex; flex-direction: column; align-items: center; margin-bottom: 6px;">
                  <div
                      style="display: flex; flex-direction: column; width: 100%; padding: 8px 10px; border-radius: 20px"
                      :style="{backgroundColor: scope.row.divisions[0].summary.backgroundColor, color: scope.row.divisions[0].summary.color}">
                    <el-row>
                    <span style="font-size: 12px; font-weight: bolder;"
                          :style="{backgroundColor: scope.row.divisions[0].summary.backgroundColor, color: scope.row.divisions[0].summary.color}">
                      风险类型:
                    </span>
                      <el-row>
                        <el-tag v-for="item in getExposureTypes(scope.row.divisions[0].summary?.exposureType)"
                                style="border-width: 0; margin-left: 4px">
                          {{ item }}
                        </el-tag>
                      </el-row>
                    </el-row>

                    <el-row>
                  <span style="font-size: 12px; font-weight: bolder;"
                        :style="{backgroundColor: scope.row.divisions[0].summary.backgroundColor, color: scope.row.divisions[0].summary.color}">
                    风险说明:
                  </span>
                      <span
                          style="font-size: 12px; font-style: italic; text-align: start; white-space: pre-wrap; margin-left: 8px"
                      >
                    {{ scope.row.divisions[0].summary?.exposureStatement }}
                  </span>
                    </el-row>
                  </div>
                </div>
                <div v-if="scope.row.divisions[0].summary?.solution" style="width: 100%;padding: 8px 10px; text-align: start;
                border-radius: 20px;background-color: #D9F7DD; color:#67C23A;margin-bottom: 10px; white-space: pre-line;">
                  <div style="font-weight: bold">解决措施:</div>
                  <el-text
                      style="font-size: 13px; width: 100%; color:#67C23A;">
                    {{ scope.row.divisions[0].summary ? scope.row.divisions[0].summary.solution : '' }}
                  </el-text>
                </div>
                <el-text
                    style="font-size: 13px; white-space: pre-line; text-align: start; width: 100%; padding-left: 10px; padding-right: 10px; border-radius: 20px; background-color: #ebeef5">
                  {{ scope.row.divisions[0].summary ? scope.row.divisions[0].summary.summary : '' }}
                </el-text>
              </div>
            </template>
          </el-table-column>

          <el-table-column
              v-if="showOperations"
              align="center"
              prop="operation"
              label="操作"
              min-width="60"
              fixed="right"
          >
            <template v-slot:default="scope">
              <el-row style="display: flex; flex-direction: column; align-items: center; gap: 5px; width: 100%;">
                <el-button
                    size="small"
                    @click="deleteById(scope.row.divisions[0].divisionId)"
                    style="width: 40px; margin-left: 0; margin-right: 0"
                >删除
                </el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </div>


      <!-- 分页组件 -->
      <el-row style="width: 100%; display: flex; justify-content: end">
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
      </el-row>

    </div>
    <el-dialog
        v-if="container_project"
        v-model="dialogVisible"
        width="70%"
        :append-to="container_project"
        destroy-on-close
        :close-on-click-modal="false"
        @close="closeDialog()"
    >
      <template v-slot:header>
        <el-row style="justify-content: start; align-items: center">
          <span>项目成本比例导入</span>
          <el-upload
              ref="uploadRef"
              :file-list="files"
              :auto-upload="false"
              class="upload"
              :before-upload="beforeUpload"
              :on-change="handleChange"
              :on-exceed="handleExceed"
              :on-remove="handleRemove"
              :limit="1"
          >
            <el-button type="primary" size="small" style="margin-left: 10px">上传项目成本数据</el-button>
          </el-upload>
        </el-row>
      </template>
      <div style="width: 100%; height: 500px; display: flex; flex-direction: column">

        <el-card style="width: 100%; height: 60px; padding: 10px">
          <el-form>
            <el-row style="justify-content: space-between">
              <el-row>
                <el-form-item label="数据总数">
                  {{ tableData.length }}
                </el-form-item>
                <el-form-item label="ERROR" style="margin-left: 20px">
              <span style="color: #ff3f3f">
                {{ sum_error }}
              </span>
                </el-form-item>
              </el-row>
              <el-row>
                <el-form-item>
                  <el-button size="small" type="warning" @click="importProjectCost">
                    提交
                  </el-button>
                </el-form-item>
              </el-row>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="width: 100%; height: 0; flex: 1; margin-top: 5px">
          <el-table v-if="tableData.length"
                    ref="tableRef"
                    :data="tableData"
                    :row-class-name="getTableRowClass"
                    style="width: 100%; height: 100%">
            <el-table-column type="selection"/>
            <el-table-column prop="projectId" label="项目ID" :filters="filterOptions" :filter-method="filterData"/>
            <el-table-column prop="projectSerial" label="项目编号"/>
            <el-table-column prop="projectName" label="项目名称"/>
            <el-table-column prop="ratio" label="项目成本比例">
              <template v-slot:default="scope">
                {{ scope.row.ratio * 100 }} %
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </el-dialog>
  </el-col>
</template>


<script setup lang="ts">
import {computed, nextTick, onActivated, onMounted, reactive, ref} from "vue";
import {onBeforeRouteLeave, useRoute, useRouter} from "vue-router";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {
  batchArchiveProject,
  deleteDivision,
  exportProject,
  getAllLob,
  getDeptOpts,
  importDelivery,
  listManager,
  listProjects,
  updateListManager,
  updateProject,
  getProjectDepts
} from "@/api/ProjectApi";
import {ArrowRight, InfoFilled} from "@element-plus/icons-vue";
import {
  ElMessage,
  ElMessageBox,
  ElTable,
  genFileId,
  type TableColumnCtx,
  type UploadFile,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import CommonUtil from "@/utils/CommonUtil";
import {buildTable_Project, exportExcel, parseToArray} from "@/utils/ExcelUtil";
import {assets} from "@/utils/Constants";
import TableConstants from "@/model/constants/TableConstants";
import {getRoleId} from "@/api/RoleUserApi";

interface IProject {
  projectId: string;
  projectSerial: string;
  projectName: string;
  lob: {
    lobId: string;
    lobSerial: string;
    lobName: string;
    lobDirection: any; // 使用 any 来简化示例，但建议使用更具体的类型
  };
  // dept:{
  //   deptId:number;
  //   deptName:string;
  // };
  divisionNum: number;
  divisions: IDivision[];
}

interface IDivision {
  divisionType: string;
  createTime: string;
  divisionName: string;
  divisionManager: {
    realName: string;
    userId: number;
    username: string;
  };

  startTime: string;
  updateTime: string;
  endTime: string;
  archive: boolean;
  osProgram: string | null;
  paymentProgress: number,
  oh: string | null;
  divisionId: string;
  platform: string[] | null;
  divisionStatus: number;
  customer: {
    customerId: string;
    customerName: string;
  };
  dept: {
    deptId: number;
    deptName: string;
  };
}

class CostRatio {
  projectId: string = '';
  projectSerial: string = '';
  projectName: string = '';
  ratio: number = 0
}

const searchManagers = ref<string[]>([]); // 多选经理

const $router = useRouter();

const $route = useRoute();

const container_project = ref<HTMLElement | null>(null)

const tableRef = ref<InstanceType<typeof ElTable>>()

const loading = ref(false);

const dialogVisible = ref(false)

const dialogMode = ref<string | null>(null)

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
})

const statusOptions = reactive([
  {value: 2, status: "评估中"},
  {value: 3, status: "已评估"},
  {value: 4, status: "待启动"},
  {value: 5, status: "执行"},
  {value: 8, status: "预研中"},
  {value: 6, status: "暂停"},
  {value: 9, status: "维保"},
  {value: 7, status: "完成"},
  {value: -1, status: "废弃"},
  {value: 1, status: "未立项"},
]);
const lobOptions = ref<
    {
      lobId: string;
      lobSerial: string;
      lobName: string;
      deptId: string;
      lobDirection: string;
    }[]
>([]);

const options_exposure_type = [
  {label: '人力资源风险', value: 1},
  {label: '技术风险', value: 2},
  {label: '进度风险', value: 3},
  {label: '成本风险', value: 4},
  {label: '范围风险', value: 5},
  {label: '质量风险', value: 6},
  {label: '沟通风险', value: 7},
  {label: '外部风险', value: 8}
]

const exposureOptions = ref<
    { id: number; value: string, color_bg: string, color_font: string }[]
>([
  {id: 0, value: "正常", color_bg: 'rgba(240, 249, 235)', color_font: 'rgba(103, 194, 58)'},
  {id: 1, value: "低风险", color_bg: 'rgba(253, 246, 236)', color_font: 'rgba(231, 166, 68)'},
  {id: 2, value: "中风险", color_bg: 'rgb(255,235,219)', color_font: 'rgba(251,139,27)'},
  {id: 3, value: "高风险", color_bg: 'rgba(254, 240, 240)', color_font: 'rgba(245, 108, 108)'},
])

const filterOptions = ref<any[]>([
  {
    text: 'NORMAL',
    value: 'NORMAL'
  },
  {
    text: 'WARNING',
    value: 'WARNING'
  },
  {
    text: 'ERROR',
    value: 'ERROR'
  }
])

const managerOptions = ref<{
  userId: string; username: string; realName: string
}[]
>([]);

const pageSizes = ref([10, 20, 30, 40, 50, 100]);

const searchDeptId = ref<string>("");

const searchProject = ref<string>("");

const searchManager = ref<string>("");

const status = ref<number>(0);

const lob = ref<string>('');

const transformedData = ref<IProject[]>([])

const selectedLob = ref<string[]>([]); // 从 string[] 改为 string | undefined

const selectedStatus = ref<any>(undefined); // 用于跟踪选中的状态

const uploadRef = ref<UploadInstance>()

const files = ref<UploadFile[]>([])

const tableData = ref<any[]>([])

const showArchive = ref<boolean>(false)

const showDelete = ref<boolean>(false)

const permission = ref<boolean>(false)

const selectProjectIds = ref<string[]>([]);

const selectProjectStatus = ref<string[]>([]);

const projectTable = ref<any>()

const selectedDepartment = ref<number | undefined>(undefined);

const deptOptions = ref<{
  deptId: string;
  deptName: string;
}[]>([]);
const searchDeptName = ref<string>("");
const handleDepartmentFilter = (value?: number) => {
  selectedDepartment.value = value;
  getData();
};

const sum_error = computed(() => {
  let num: number = 0
  tableData.value.forEach(item => {
    if (isNumber(item.ratio)) {
      num++
    }
  })
  return num
})

const calculatePercentage = (division: any) => {
  const {invest, totalWorkLoad} = division;
  if (typeof totalWorkLoad === 'number' && totalWorkLoad > 0) {
    return Number(((invest / totalWorkLoad) * 100).toFixed(2));
  }
  return 0;
};

const tableSpanMethod = ({row, column, rowIndex, columnIndex}: any) => {
  if (showArchive.value == true || showDelete.value == true) {
    // 从第二列开始合并（索引从1开始）
    if ((columnIndex === 1 || columnIndex === 2 || columnIndex === 3)) {
      // 这里从第二列开始合并（列索引 >= 1）
      if (rowIndex >= 1 && transformedData.value[rowIndex - 1] && transformedData.value[rowIndex - 1].projectId === row.projectId) {
        return {
          rowspan: 0,
          colspan: 0,
        };
      } else {
        let rowspan = 1; // 默认值为 1
        for (let i = rowIndex + 1; i < transformedData.value.length; i++) {
          const nextRow = transformedData.value[i];
          if (nextRow && nextRow.projectId === row.projectId) {
            rowspan++; // 如果找到相同的 projectId，增加 rowspan 值
          } else {
            break; // 如果不相同，结束循环
          }
        }
        return {
          rowspan: rowspan,
          colspan: 1,
        };
      }
    }
    // 对于第一列不合并，默认返回
    return {
      rowspan: 1,
      colspan: 1,
    };
  } else if (showArchive.value == false && showDelete.value == false) {
    if ((columnIndex === 0 || columnIndex === 1 || columnIndex === 2)) {
      // 检查是否是前三列
      if (rowIndex >= 1 && transformedData.value[rowIndex - 1] && transformedData.value[rowIndex - 1].projectId == row.projectId) {
        return {
          rowspan: 0,
          colspan: 0
        }
      } else {
        let rowspan = 1; // 默认值为1
        for (let i = rowIndex + 1; i < transformedData.value.length; i++) {
          const nextRow = transformedData.value[i];
          if (nextRow && nextRow.projectId === row.projectId) {
            rowspan++; // 如果找到相同的 key，增加 rowspan 值
          } else {
            break; // 如果不相同，结束循环
          }
        }
        return {
          rowspan: rowspan,
          colspan: 1
        }
      }
    }
    // 对于其他列，不合并
    return {
      rowspan: 1,
      colspan: 1
    };
  }
};

interface TreeOption {
  label: any;
  value: any;
  children: any[]; // 这里应该是 any[] 而不是 never[]
}

const managerTreeOptions = ref<TreeOption[]>([]); // 使用正确的类型定义

// 确保 showOperations 是响应式的
const showOperations = ref(false);

// 修改 toggleOperations 函数，添加打印以便调试
const toggleOperations = () => {
  showOperations.value = !showOperations.value;
};

// 在 initData 函数中加载数据
function initData() {
  // 加载部门数据
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  });
  getProjectDepts().then((res) => {
    if (res.code === 200) {
      deptOptions.value = res.list;
      console.log(deptOptions.value)
    }
  });

  let rememberData = Storage.get(Constants.STORAGE_PROJECT_REMINDER);
  if (rememberData) {
    console.log("=====================", rememberData)
    lob.value = rememberData.lob;
    selectedLob.value = rememberData.selectedLob;
    status.value = rememberData.status;
    selectedStatus.value = rememberData.selectedStatus;
    form.limit = rememberData.form.limit;
    form.page = rememberData.form.page;
    searchProject.value = rememberData.searchProject;
    searchDeptId.value = rememberData.searchDeptId || '';
    managerTreeOptions.value = rememberData.managerTreeOptions;
    managerOptions.value = rememberData.managerOptions;
    // searchDeptName.value = rememberData.searchDeptName || ''
    //scrollRef.value.scrollTop=rememberData.height
  }

  handleDeptIdChange(searchDeptId.value)
  if (rememberData) {
    searchManagers.value = rememberData.searchManagers || [];
  }

// console.log(managerTreeOptions.value)


  // 加载经理数据
  if ($route.query.lob && $route.query.status) {
    let routeLob = $route.query.lob as string;
    let routeStatus = $route.query.status;
    if (Number(routeLob) != -1) {
      lob.value = routeLob;
      selectedLob.value = [routeLob]
    } else {
      lob.value = '';
      selectedLob.value = []
    }

    status.value = Number(routeStatus);
    selectedStatus.value = Number(routeStatus);
  }

  const userStr = localStorage.getItem('STORAGE_USER')
  const userId = userStr ? JSON.parse(userStr).userId : null;

  getRoleId(userId).then((res) => {
    const roleIdList = res.roleIdList
    for (const roleId of roleIdList) {
      if (roleId == '0' || roleId == '7') {
        permission.value = true
        break
      }
    }
  })
}

// 将扁平数据转换为树形数据
function transformToTree(data: any[]) {
  // 假设没有层级关系，直接返回树形结构
  return data.map((item) => ({
    label: item.realName,
    value: item.realName,
    children: [], // 没有子级数据
  }));
}


function tranString(value: any): string {
  return value?.join(', ');
}

// 定义一个方法，根据 exposure 值返回对应的文本
function getExposureText(exposure: number) {
  // 使用 find 方法查找匹配的对象
  const exposureOption = exposureOptions.value.find(option => option.id === exposure);
  // 返回匹配对象的 value 属性，如果没有找到则返回空字符串
  return exposureOption ? exposureOption.value : '';
}

function getExposureStyle(exposure: number) {
  let res = {
    backgroundColor: '#ffffff',
    color: '#ffffff'
  }
  for (let e of exposureOptions.value) {
    if (e.id === exposure) {
      res.backgroundColor = e.color_bg
      res.color = e.color_font
    }
  }
  return res
}

function getExposureTypes(exposureType: number[]) {
  return exposureType.map(val => options_exposure_type.find((v: {
    label: string,
    value: number
  }) => v.value === val)?.label)
}

function clearSearch() {
  searchManager.value = "";
  form.extra = [];
}


function deleteById(divisionId: string) {
  ElMessageBox.confirm('确认删除该项目?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    deleteDivision(divisionId).then((res) => {
      if (res.code == 200) {
        const resultStatus = res.resultStatus;
        if (resultStatus == undefined) {
          getData()
          ElMessage.warning({
            message: "删除项目成功",
          });
        } else if (resultStatus == 202) {  // 删除失败时
          ElMessageBox.confirm('项目正在进行中，是否将项目状态改为废弃？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            // 调用更新项目状态的接口
            updateProject({
              projectId: '',  // 这里可能需要从 row 数据中获取
              projectSerial: '',
              projectName: '',
              lobId: '',
              division: {
                divisionId: divisionId,
                divisionStatus: -1,
                divisionName: '',
                divisionManager: '',
                customerId: '',
                tmpId: '',
                projectType: '',
                archive: false,
                platform: [],
                osProgram: '',
                totalWorkLoad: 0,
                currentWorkLoad: 0,
                delivery: 0,
                nre: 0,
                exposure: 0,
                brief: ''
              }
            }).then((updateRes) => {
              if (updateRes.code === 200) {
                ElMessage.success({
                  message: "项目已设置为废弃状态",
                  duration: 2000
                });
                getData();  // 刷新数据
              } else {
                ElMessage.error({
                  message: updateRes.msg || "设置废弃状态失败",
                  duration: 2000
                });
              }
            }).catch((error) => {
              ElMessage.error({
                message: "设置废弃状态失败",
                duration: 2000
              });
            });
          }).catch(() => {
            // 用户取消废弃操作
            ElMessage.info({
              message: "已取消操作",
              duration: 2000
            });
          });
        } else if (resultStatus == 201) {
          ElMessage.warning({
            message: "项目详情中存在项目数据，无法直接删除项目",
            duration: 2000
          })
        }
      } else {
        ElMessage.error({
          message: res.msg || "删除项目失败",
        });
      }
    }).catch((error) => {
      ElMessage.error({
        message: "删除项目失败",
      });
    });
  })
}

function getStatusColor(status: number) {
  // 假设不同的 projectStatus 对应不同的颜色
  const colorMap: Record<number, string> = {
    //0: '#20B2AA',
    2: "black",
    7: "green",
    8: "red",
    // 更多状态和颜色...
  };
  return colorMap[status] || "black"; // 如果状态不匹配，使用默认颜色
}

function setColor(row: any) {
  if (calculatePercentage(row.divisions[0]) != null && row.divisions[0].delivery != null) {
    let costPercentage: number = Number(calculatePercentage(row.divisions[0]));
    let deliverPercentage: number = Number(row.divisions[0].delivery);
    if (costPercentage > deliverPercentage) {
      let disparity = (costPercentage - deliverPercentage) / deliverPercentage;
      if ((disparity * 100) > 10) {
        return "#f5237e";
      } else {
        return "orange"
      }
    } else {
      return "#409EFF";
    }
  } else {
    return "#409EFF";
  }
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();

  //scrollRef.value.scrollTop=0
  //Storage.set("Height",0)
  //console.log("-----------------scrollRef.value.scrollTop-----换页后高度",scrollRef.value.scrollTop);
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function formatProjectStatus(projectStatus: number) {
  switch (projectStatus) {
    case 1:
      return "未立项";
    case 2:
      return "评估中";
    case 3:
      return "已评估";
    case 4:
      return "待启动";
    case 5:
      return "执行";
    case 6:
      return "暂停";
    case 7:
      return "完成";
    case 8:
      return "预研中";
    case 9:
      return "维保";
    case -1:
      return "废弃";
    case 10:
      return "借调";
    default:
      return projectStatus;
  }
}

function handleDataStatus(param?: number) {
  status.value = param as number;
  selectedStatus.value = param; // 更新选中的状态index
  getData();
}

function selectable(row: IProject, index: number) {
  // 确保 divisions 数组存在且有元素
  if (row.divisions && row.divisions.length > 0) {
    return row.divisions[0].archive == null;
  }
  return false; // 如果 divisions 为空或不存在，返回不可选择
}

function handleSelectionChange(value: IProject[]) {
  selectProjectIds.value = value.flatMap((item: IProject) =>
      item.divisions.map((division: IDivision) => division.divisionId)
  );
  selectProjectStatus.value = value.flatMap((item: IProject) =>
      item.divisions.map((division: any) => division.divisionStatus)
  );
}


const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
  }
  return isFile && isLt100M;
};

const handleExceed: UploadProps['onExceed'] = (files) => {
  tableData.value = []
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

const handleRemove: UploadProps['onRemove'] = (file, uploadFiles) => {
  tableData.value = []
}

const handleChange = async (file: UploadFile, fileList: any) => {
  if (!file.raw) {
    return
  }
  tableData.value = parseToArray<CostRatio>(await file.raw.arrayBuffer(), CostRatio, 1) || []
};

const isNumber = (value: any) => {
  return !value || isNaN(value) || (value == 'Infinity')
}

const getTableRowClass = ({row, rowIndex}: {
  row: any
  rowIndex: number
}) => {
  if (isNumber(row.ratio)) {
    return 'row-error'
  }
}

const filterData = (
    value: string,
    row: any,
    column: TableColumnCtx<any>
) => {
  switch (value) {
    case 'NORMAL':
      return !isNumber(row.ratio)
    case 'WARNING':
      return false
    case 'ERROR':
      return isNumber(row.ratio)
  }
}

function cancelSelect() {
  showArchive.value = false;
  showDelete.value = false;

  projectTable.value?.clearSelection()
}

function batchArchive() {
  if (!permission.value) {
    ElMessage.warning('您的权限不足!')
    return
  }

  for (const item of selectProjectStatus.value) {
    if (!(item == '-1' || item == '7')) {
      ElMessage.warning('选择的项目未完成/废弃!')
      return
    }
  }

  if (selectProjectIds.value.length == 0) {
    ElMessage.warning('请先选择要归档的项目')
  } else {
    ElMessageBox.confirm('确认归档项目?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      batchArchiveProject(selectProjectIds.value).then((res) => {
        if (res.code === 200) {
          ElMessage.success({
            message: "项目已设置为归档",
            duration: 2000
          });
          getData();  // 刷新数据
        } else {
          ElMessage.error({
            message: res.msg || "设置项目归档失败",
            duration: 2000
          });
        }
        cancelSelect();
      })
    }).catch(() => {
      // 用户取消废弃操作
      ElMessage.info({
        message: "已取消操作",
        duration: 2000
      });
      cancelSelect();
    });
  }

}

function batchDelete() {
  ElMessageBox.confirm('确认删除项目?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {


  }).catch(() => {
    // 用户取消废弃操作
    ElMessage.info({
      message: "已取消操作",
      duration: 2000
    });
    cancelSelect();
  });
}


function handleCommend(key: string) {
  switch (key) {
    case '1': // 归档项目
      showArchive.value = !showArchive.value;
      showDelete.value = false;
      break
    case '2': // 删除项目
      showArchive.value = false;
      showDelete.value = !showDelete.value;
      break
    case '3-1': // 导入
      dialogVisible.value = true
      showArchive.value = false;
      showDelete.value = false;
      break
    case '4-1': // 导出
      showArchive.value = false;
      showDelete.value = false;
      exportProjectList();
      break
  }
  projectTable.value?.clearSelection()
}

function closeDialog() {
  uploadRef.value!.clearFiles();
  tableData.value = []
}

function importProjectCost() {
  CommonUtil.load(true)
  if (tableRef.value) {
    const data: any[] = tableRef.value.getSelectionRows()
    if (!data.length) {
      ElMessage.warning("请选择导入数据")
      CommonUtil.load(false)
      return
    }
    const params = data.map(item => ({
      id: item.projectId,
      delivery: item.ratio * 100
    }))
    importDelivery(params).then((res) => {
      if (res.code === 200) {
        ElMessage.success(`导入成功`)
      }
      dialogVisible.value = false
      getData()
      CommonUtil.load(false)
    })
  } else {
    ElMessage.warning("请导入EXCEL数据")
    CommonUtil.load(false)
  }
}


function exportProjectList() {
  exportProject(form).then((res) => {
    if (res.code == 200) {
      console.log(res.list.list)
      let data = buildTable_Project(
          TableConstants.TABLE_HEADER_PERFORMANCE,
          res.list.list
      );
      exportExcel(
          TableConstants.TABLE_NAME_PROJECT_LIST,
          [{
            sheet: TableConstants.TABLE_NAME_PROJECT_LIST,
            tableData: data.tableData,
            tableWidth: data.tableWidth,
            headerWidth: TableConstants.TABLE_HEADER_PERFORMANCE.length,
            merges: data.merges,
            headerColor: [{
              color: "409EFF",
              scope: [[0, 0], [0, 18]]
            }],
          }]
      )
    }

  })
}

const handleDeptIdChange = (deptIds: any) => {
  searchManagers.value = []
  if (deptIds.length > 0) {
    updateListManager({deptIds: deptIds, managers: managerOptions.value}).then((res: any) => {
      console.log(res.list)
      managerOptions.value = res.list;
      // 转换为树形数据
      managerTreeOptions.value = transformToTree(managerOptions.value);
    })
  } else {
    // 加载经理数据
    listManager({}).then((res) => {
      if (res.code == 200) {
        managerOptions.value = res.list;
        // 转换为树形数据
        managerTreeOptions.value = transformToTree(managerOptions.value);
      }
    });
  }
}

function getData() {
  loading.value = true;
  form.extra = [];
  form.extra.push({
    type: "notequal",
    field: "divisionStatus",
    value: 10,
  });

  // 部门名称搜索
  if (searchDeptId.value.length > 0) {
    form.extra.push({
      type: "in",
      field: "deptId",
      value: searchDeptId.value,
    });
  }
  // 项目名称搜索
  if (searchProject.value) {
    form.extra.push({
      type: "or",
      value: [
        {
          type: "like",
          field: "projectName",
          value: searchProject.value,
        },
        {
          type: "like",
          field: "tmpName",
          value: searchProject.value,
        },
      ],
    });
  }
  // 多选经理搜索
  if (searchManagers.value.length > 0) {
    form.extra.push({
      type: "in",
      field: "divisionManagerName",
      value: searchManagers.value,
    });
  }
  // 其他筛选条件
  if (status.value) {
    form.extra = form.extra.filter((item) => item.field !== "divisionStatus");
    if ((status.value > 1 && status.value <= 9) || status.value === -1) {
      form.extra.push(
          {
            type: "equal",
            field: "divisionStatus",
            value: status.value,
          });
    } else if (status.value === 1) {
      form.extra.push(
          {
            type: "equal",
            field: "statuslix",
            value: 0,
          });
    }
  } else {
    form.extra.push(
        {
          type: "notequal",
          field: "divisionStatus",
          value: -1,
        });
  }
  if (selectedLob.value?.length) {
    form.extra = form.extra.filter(item => item.field !== 'lobId');
    form.extra.push({
      type: "in",
      field: "lobId",
      value: selectedLob.value
    });
  }
  // 提交查询
  listProjects(form).then((res) => {
    if (res.code === 200) {
      try {
        console.log(res.page)
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.totalPage = res.page.totalPage;
        pageInfo.currPage = res.page.currPage;
        pageInfo.list = res.page.list;
        // console.log()
        transformedData.value = pageInfo.list.flatMap((project) =>
            project.divisions?.map((division: any) => {
              let style: any = {}
              if (division.summary && division.summary.exposure) {
                style = getExposureStyle(division.summary.exposureLevel)
              }
              return {
                ...project,
                divisionNum: 1,
                divisions: [{
                  ...division,
                  summary: {
                    ...division.summary,
                    backgroundColor: style.backgroundColor,
                    color: style.color
                  }
                }],
              }
            })
        );

        console.log(transformedData.value)
        // console.log("b_____" + JSON.stringify(res.page.list));
        // console.log("transformedData__" + JSON.stringify(transformedData.value));
        console.log('======')


        nextTick(() => {
              if (scrollRef.value) {
                //scrollRef.value.scrollTop = scrollHeight.value;
                const a: number = Storage.get(Constants.STORAGE_PROJECT_REMINDER)?.height
                scrollRef.value.scrollTop = a
              }

          loading.value = false;
            }
        )
      } catch (err: any) {
        loading.value = false;
      }
    }
  });
}




const toAdd = () => {
  $router.push("/home/project/add");
};

function toProjectDetail(row) {
  console.log(row)
  // $router.push({
  //   path: `/home/project/detail/${transformedData.value[row].divisions[0].divisionId}`, // 传递的是divisionId
  // });
  if(row.divisions[0].divisionStatus !==10){
    $router.push({
      path: `/home/project/detail/${row.divisions[0].divisionId}`, // 传递的是divisionId
    });
  }else{
    $router.push({
      path: `/home/attendance/transferdetail/${row.divisions[0].divisionId}`, // 传递的是divisionId
    });
  }

}

function toLobDetail(row: number) {
  //$router.push(`/home/mine/detail/${pageInfo.list[row].projectManager.userId}`);
}

function toDeptDetail(row: number) {
  //$router.push(`/home/mine/detail/${pageInfo.list[row].projectManager.userId}`);
}

function toUserDetail(row: number) {
  //$router.push(`/home/mine/detail/${pageInfo.list[row].projectManager.userId}`);
}

// 添加计算属性获取剩余的选项
const remainingLobs = computed(() => {
  const cityHmIndex = lobOptions.value.findIndex(x => x.lobName === '城市鸿蒙');
  return cityHmIndex >= 0 ? lobOptions.value.slice(cityHmIndex + 1) : [];
});

// // 添加计算属性获取选中的 lob 名称
// const selectedLobName = computed(() => {
//   const selected = lobOptions.value.find(item => item.lobId === selectedLob.value);
//   return selected?.lobName;
// });

// 转换 lobOptions 为树形结构数据
const lobTreeOptions = computed(() => {
  return [{
    label: '全部',
    value: undefined,
    children: lobOptions.value.map(item => ({
      label: item.lobName,
      value: item.lobId,
      children: []
    }))
  }];
});


//滚动样式
let scrollRef = ref<any | null>()
let scrollHeight = ref(0)  //记录页面离开时高度
// onActivated(() => {
//   console.log("scrollRef.value:", scrollRef.value); // 检查是否为 null
//   if (!scrollRef.value) {
//     console.error("scrollRef 未绑定到 DOM 元素！");
//     return;
//   }
//   ;
//
//
// })


onMounted(() => {
  console.log("---------onMounted-------------高度", scrollRef.value.scrollTop);

  initData()
  getData()
  nextTick(() => {
    container_project.value = document.getElementById('container-project');
  });
});


const deptName = ref<string>()
onBeforeRouteLeave((to, from, next) => {
  console.log("=================", managerTreeOptions.value)
  console.log(managerOptions.value)
  // console.log(searchDeptId.value)
  // console.log(searchDeptName.value)
  // deptName.value = deptOptions.value.find(
  //     item => item.deptId === searchDeptId.value
  // )?.deptName || '';
  // console.log(deptName.value)
  console.log("----------onBeforeRouteLeave------------高度", scrollRef.value.scrollTop);
  scrollHeight.value = scrollRef.value.scrollTop;

  Storage.set(Constants.STORAGE_PROJECT_REMINDER, {
    lob: lob.value,
    selectedLob: selectedLob.value,
    status: status.value,
    selectedStatus: selectedStatus.value,
    form: form,
    searchManagers: searchManagers.value,
    searchProject: searchProject.value,
    searchDeptId: searchDeptId.value,
    managerOptions: managerOptions.value,
    managerTreeOptions: managerTreeOptions.value,
    height:scrollRef.value.scrollTop
    // searchDeptName: deptName.value
  })


  next()
})

function handleDataLob(value: string[]) {
  selectedLob.value = value;
  getData();
}

// 添加滚轮处理函数
const handleLobWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
};

const handleStatusWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
};

// 添加合同状态格式化函数
const getContractStatusLabel = (status: number) => {
  switch (status) {
    case 0:
      return '不涉及';
    case 1:
      return '已签';
    case 2:
      return '未签';
    case 3:
      return 'POC';
    default:
      return '未知';
  }
};

// 修改行样式处理函数，添加console.log便于调试
const tableRowClassName = ({row}: { row: any }) => {
  const contractStatus = row.divisions?.[0]?.contractStatus;
  const divisionStatus = row.divisions?.[0]?.divisionStatus;
  if (divisionStatus === -1) {
    return 'status-discard-row';
  }
  if (divisionStatus === 7) {
    return 'status-down-row';
  }
  return '';
};


</script>

<style scoped lang="scss">
//滚动样式
.contentTable {
  overflow-y: auto;
  height: 100vh;
}

.container-project {
  //min-height: 85%;
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .group-button {
    width: 70px;
    height: 28px;
    margin-right: 8px;
  }


  .group-button-sec {
    height: 25px;
    margin-right: 8px;
  }

  .active {
    background-color: #409eff; /* 选中按钮的背景颜色 */
    color: #fff; /* 选中按钮的文字颜色 */
    /* 其他样式 */
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    //padding: 20px;
    display: flex;
    flex-direction: column;

    .el-form {
      margin-left: 1%;

      .el-form-item {
        --el-form-label-font-size: 15px;
        margin-right: 10px;
        justify-items: center;
      }
    }

    .menu-tools {
      :deep(.el-sub-menu__title) {
        border-bottom: none !important;
      }
    }

    :deep(.el-menu--horizontal>.el-sub-menu.is-active .el-sub-menu__title) {
      border-bottom: none; /* 去掉选中的下划线 */
      color: black; /* 或设置为透明色 */
    }

    :deep(.el-sub-menu.is-active .el-sub-menu__title) {
      border-bottom: none; /* 去掉选中的下划线 */
      color: black; /* 或设置为透明色 */
    }

    .el-table {
      :deep(.el-progress-bar__inner) {
        text-align: start;
      }
    }

    .pagination-container {
      width: 50%;
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: row;
      justify-content: end;
    }
  }

  /* 自定义滚动条样式 */
  div::-webkit-scrollbar {
    height: 6px; /* 水平滚动条的高度 */
  }

  div::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }

  div::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }

  div::-webkit-scrollbar-thumb:hover {
    background: #555;
  }

  /* LOB Filter Buttons 容器样式 */
  .el-row {
    .el-form-item {
      margin-bottom: 0;
    }
  }

  /* 隐藏滚动条但保持滚动功能 */
  div[style*="overflow-x: hidden"] {
    /* 隐藏滚动条 - Chrome, Safari, Opera */
    &::-webkit-scrollbar {
      display: none;
    }

    /* 隐藏滚动条 - Firefox */
    scrollbar-width: none;

    /* 隐藏滚动条 - IE, Edge */
    -ms-overflow-style: none;

    /* 确保按钮不会被压缩 */
    .el-form-item {
      flex: 0 0 auto;
      margin-right: 8px;
    }
  }
}

.el-dialog {

  .upload {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    :deep(.el-upload-list) {
      width: 200px;
      margin-top: 0;
      margin-left: 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .el-upload-list__item {
        margin: 0;
      }
    }
  }

  .el-card {
    :deep(.el-card__body) {
      width: 100%;
      height: 100%;
      padding: 5px;
    }
  }

  .el-table {
    :deep(.row-error) {
      --el-table-tr-bg-color: #ff8b8b;
      color: #ff0707;
    }
  }

}

/* 设置斑马线行的背景色 */
//:deep( .el-table tr) {
//    background-color: #b8d0eb;
//}

/* 添加下拉菜单激活样式 */
:deep(.el-dropdown-menu__item.active) {
  color: var(--el-color-primary);
  background-color: var(--el-color-primary-light-9);
}

:deep(.custom-tree-select-dropdown) {
  .el-tree {
    padding: 4px 0;
  }

  .el-tree-node {
    white-space: nowrap;

    &__content {
      height: 32px;
      line-height: 32px;
      padding-right: 8px;
      display: flex;
      align-items: center;
    }

    .el-checkbox {
      height: 32px;
      display: flex;
      align-items: center;
      margin-right: 8px;
      padding: 0;

      &__input {
        height: 14px;
        width: 14px;
        line-height: 1;
        cursor: pointer;

        .el-checkbox__inner {
          cursor: pointer;
          position: relative;

          &::after {
            content: '';
            position: absolute;
            top: -10px;
            left: -10px;
            right: -10px;
            bottom: -10px;
          }
        }
      }
    }

    &__content {
      cursor: pointer;

      .el-checkbox {
        width: 100%;
        cursor: pointer;
      }
    }
  }

  .el-tree-node__children {
    .el-tree-node__content {
      padding-left: 26px;
    }
  }

  .el-tree-node__label {
    font-size: 13px;
    line-height: 32px;
  }
}

.project-name-text {
  color: #606266 !important; // 统一使用黑色
  position: relative; /* 确保子元素可以相对于它定位 */
  height: 100%;

  &:hover {
    text-decoration: underline !important;
    opacity: 0.8;
  }

  transition: all 0.3s ease;
}

.project-name-text.archive-project {
  color: #e6ba02 !important;
}

.special-status {
  background-color: #ECF5FF; /* 淡蓝色背景 */
  padding: 2px 6px;
  border-radius: 4px;
  display: inline-block;
  width: 100%;
}

:deep(.column-select) {
  transition: width 0.5s ease-in-out;
}

:deep(.status-discard-row) {
  background-color: rgba(144, 144, 144, 0.22) !important;
}

:deep(.status-down-row) {
  background-color: rgb(228, 244, 223) !important;
}

:deep(.special-status-row:hover) {
  background-color: rgba(64, 158, 255, 0.15) !important;
}
</style>
