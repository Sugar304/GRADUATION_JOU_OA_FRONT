<!--日报管理-借调信息-->
<template>
  <div class="content">
    <div class="contentForm">
      <el-form
          :inline="true"
          :model="form"
          class="action-bar"
          style="height: 32px; display: flex; justify-content: space-between; margin-top: 12px"
      >
        <el-row>
          <el-form-item>
            <el-select
                v-model="searchLobId"
                multiple
                placeholder="请选择业务线"
                clearable
                :collapse-tags="true"
                :collapse-tags-tooltip="true"

                style="width: 150px; margin-right: 10px; max-width: 100%"
            >
              <el-option
                  v-for="item in lobOptions"
                  :key="item.lobId"
                  :label="item.lobName"
                  :value="item.lobId"
              >
              </el-option>
            </el-select>
            <el-input
                v-model="searchProject"
                placeholder="请输入项目名称"
                clearable
                style="width: 150px; margin-right: 10px; max-width: 100%;"
                @clear="clearSearch"
            ></el-input>
            <el-tree-select
                v-model="searchManagers"
                class="fixed-select"
                placeholder="请选择项目经理"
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
          </el-form-item>
          <el-form-item>
            <el-button
                type="primary"
                @click="getData()"
                style="width: 80px; height: 32px"
            >
              <el-icon>
                <Search/>
              </el-icon>
              <span style="font-size: 13px; margin-left: 4px">搜索</span>
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button
                type="primary"
                @click="showAddDialog()"
                style="width: 80px; height: 32px"
            >
              <el-icon>
                <Plus/>
              </el-icon>
              <span style="font-size: 13px; margin-left: 4px">项目</span>
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button
            type="warning"
            style="width: 80px; height: 32px"
            @click="TransferProjectsExported"
            >
              <el-icon><Download /></el-icon>
              <span style="font-size: 13px; margin-left: 4px">导出</span>
            </el-button>
          </el-form-item>
          <el-form-item>
<!--          <el-icon @click="toggleOperations" style="font-size: 25px;color: #8f8f8f; margin-right: 40px">-->
<!--            <Delete/>-->
<!--          </el-icon>-->
          </el-form-item>
        </el-row>
      </el-form>
    </div>

<!--          {{transformedData}}-->

    <div class="contentTable" ref="scrollRef">
      <el-table
          ref="transferInfoListTable"
          :data="transformedData"
          :height="tableHeight"
          highlight-current-row
          table-layout="fixed"
          fit
          v-loading="loading"
          :border=true
          element-loading-text="拼命加载中"
          @selection-change="handleSelectionChange"
          style="width: 100%; flex: 1"
          :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '15px', fontWeight: 'bolder'}"
      >

        <el-table-column
            label="业务线"
            align="center"
            prop="lob.lobName"
        >
          <template v-slot:default="scope">
            <div>{{ scope.row.lob?.lobName || '' }}</div>
          </template>
        </el-table-column>
        <el-table-column
            label="项目名称"
            align="center"
            prop="projectName"
        >
          <template v-slot:default="scope" style="height: 100%">

            <div
                class="project-name-link"
                @click="toTransferProjectDetail(scope.row)"
            >
              {{ scope.row.projectName }}
            </div>

          </template>
        </el-table-column>

        <el-table-column
            prop="divisions[0].divisionManager.realName"
            label="项目经理"
            align="center"
        >
        </el-table-column>
<!--        <el-table-column label="项目运管系统" align="center" min-width="90">-->
<!--          <template v-slot:default="scope">-->
<!--            {{scope.row.divisions.tmpId}}-->
<!--          </template>-->

<!--        </el-table-column>-->


        <el-table-column label="借调人数" align="center" min-width="90">
          <template v-slot:default="scope">
            {{scope.row.totalMember}} 人
          </template>
        </el-table-column>

        <el-table-column
            prop="divisions[0].projectMonthInvest"
            label="本月工作量"
            align="center"
        >
        </el-table-column>

        <el-table-column
            prop="divisions[0].projectTotalInvest"
            label="项目总工作量"
            align="center"
        >
        </el-table-column>


<!--        <el-table-column-->
<!--          label="借调部门"-->
<!--          align="center"-->
<!--          prop="divisions[0].dept.deptName"-->
<!--      >-->
<!--        <template v-slot:default="scope">-->
<!--          <div>{{ scope.row.divisions[0]?.dept?.deptName || '' }}</div>-->
<!--        </template>-->
<!--      </el-table-column>-->
        <el-table-column
            prop=""
            label="详情编辑"
            align="center"
        >
          <template v-slot:default="scope">
            <el-button
                @click="showProjectTransferDetails(scope.row)"
                type="primary"

            >编辑</el-button>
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
                  @click="deleteTransferProject(scope.row.divisions[0].divisionId)"
                  type="danger"
              >删除
              </el-button>
            </el-row>
          </template>
        </el-table-column>
      </el-table>
    </div>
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

    <el-dialog
        title="借调项目信息"
        v-model="dialogVisible"
        width="600px"
        custom-class="custom-dialog"
    >
      <el-form
          ref="projectFormRef"
          :model="projectForm"
          :rules="projectFormRules"
          label-position="right"
          label-width="120px"
          class="custom-form"
      >
        <el-form-item
            label="项目名称"
            prop="projectName"
        >
          <el-input
              v-model="projectForm.projectName"
              placeholder="请输入项目名称"
          ></el-input>
        </el-form-item>


        <el-form-item label="项目运管系统" prop="division.tmpId">
          <el-select
              v-model="projectForm.division.tmpId"
              placeholder="请选择项目运管系统"
              filterable
              @change="onProjectChange"
          >
            <el-option
                v-for="item in transportManagementOptions"
                :key="item.tmpId"
                :label="item.tmpName"
                :value="item.tmpId"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item
            label="项目经理"
            prop="division.divisionManager"
        >
          <el-select
              v-model="projectForm.division.divisionManager"
              placeholder="请选择项目经理"
              style="width: 350px"
              filterable
              clearable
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

        <el-form-item
            label="成本业务线"
            prop="lobId"
        >
          <el-select
              v-model="projectForm.lobId"
              placeholder="请选择业务线"
              style="width: 350px"
              filterable
              clearable
          >
            <el-option
                v-for="item in lobOptions"
                :key="item.lobId"
                :label="item.lobName"
                :value="item.lobId"
            >
            </el-option>
          </el-select>
        </el-form-item>
<!--        <el-form-item-->
<!--            label="借调部门"-->
<!--            prop="division.deptId"-->
<!--        >-->
<!--          <el-select-->
<!--              v-model="projectForm.division.deptId"-->
<!--              placeholder="请选择借调部门"-->
<!--              style="width: 350px"-->
<!--              filterable-->
<!--              clearable-->

<!--          >-->
<!--            <el-option-->
<!--                v-for="item in deptOptions"-->
<!--                :key="item.deptId"-->
<!--                :label="item.deptName"-->
<!--                :value="item.deptId"-->
<!--            >-->
<!--            </el-option>-->
<!--          </el-select>-->
<!--        </el-form-item>-->
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </el-dialog>


    <el-dialog
        v-model="detailDialogVisible"
        style="display: flex; flex-direction: column;justify-content: center; align-items: center; width: 30%"
        :destroy-on-close=true
        custom-class="addDialog"
        title="详情编辑"
    >
      <el-row
          style="
    padding-left: 10px;
    padding-bottom: 10px;
    width: 100%;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  ">
  <span style="font-weight: bold; min-width: 80px; text-align: center; color: black">{{
      projectInfoForm.projectName
    }}
  </span>

        <div style="display: flex; gap: 8px; padding-right: 20px">
          <el-button
              v-if="!isEditing"
              @click="startEditing"
          >
            <el-icon>
              <Edit/>
            </el-icon>
            编辑
          </el-button>
          <el-button
              type="warning"
              v-if="isEditing"
              plain
              @click="cancelEdit"
          ><el-icon>
            <Close/>
          </el-icon>
            退出编辑
          </el-button>
          <el-button
              v-if="isEditing"
              type="success"
              plain
              @click="submitEdit()"
          ><el-icon>
            <Check/>
          </el-icon>
            提交修改
          </el-button>
        </div>
      </el-row>


        <div
            style="display: flex; flex-direction: column; flex-wrap: wrap; justify-content: space-around; align-items: center; width: 100%; padding: 10px;">
          <el-form
              :model="projectInfoForm"
              :rules="projectInfoFormRules"
              ref="projectInfoFormRef"
              label-position="right"
              label-width="120px"
              class="custom-form"
          >
            <el-form-item
                label="项目名称"
                prop="projectName"
            >
              <el-input
                  size="large"
                  placeholder="请输入项目名称"
                  v-model="projectInfoForm.projectName"
                  @change="(value: string) => projectInfoForm.projectName = value"
                  style="width: 320px"
                  :disabled="!isEditing"
              ></el-input>
            </el-form-item>
            <el-form-item
                label="项目经理"
                prop="division.divisionManager"
            >
              <el-select
                  v-model="projectInfoForm.division.divisionManager"
                  placeholder="请选择项目经理"
                  style="width: 350px"
                  filterable
                  clearable
                  :disabled="!isEditing"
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
            <el-form-item
                label="成本业务线"
                prop="lobId"
            >
              <el-select
                  v-model="projectInfoForm.lobId"
                  placeholder="请选择成本业务线"
                  style="width: 350px"
                  filterable
                  clearable
                  :disabled="!isEditing"
              >
                <el-option
                    v-for="item in lobOptions"
                    :key="item.lobId"
                    :label="item.lobName"
                    :value="item.lobId"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item
                label="项目运管系统" prop="division.tmpId">
              <el-select
                  v-model="projectInfoForm.division.tmpId"
                  placeholder="请选择项目运管系统"
                  style="width: 350px "
                  filterable
                  :disabled="!isEditing"
              >
                <el-option
                    v-for="item in transportManagementOptions"
                    :key="item.tmpId"
                    :label="item.tmpName"
                    :value="item.tmpId"
                >
                </el-option>
              </el-select>
            </el-form-item>
<!--            <el-form-item-->
<!--                label="借调部门"-->
<!--                prop="division.deptId"-->
<!--            >-->
<!--              <el-select-->
<!--                  v-model="projectInfoForm.division.deptId"-->
<!--                  placeholder="请选择借调部门"-->
<!--                  style="width: 350px"-->
<!--                  filterable-->
<!--                  clearable-->
<!--                  :disabled="!isEditing"-->

<!--              >-->
<!--                <el-option-->
<!--                    v-for="item in deptOptions"-->
<!--                    :key="item.deptId"-->
<!--                    :label="item.deptName"-->
<!--                    :value="item.deptId"-->
<!--                >-->
<!--                </el-option>-->
<!--              </el-select>-->
<!--            </el-form-item>-->
          </el-form>
        </div>

    </el-dialog>


  </div>
</template>

<script setup lang="ts">
import {getTransferInfoList} from "@/api/AttendanceApi";
import {onMounted, reactive, ref, watch,nextTick} from "vue";
import CommonUtil from "@/utils/CommonUtil";
import {
  getAllLob,
  getProjectDepts,
  listManager,
  listProjects,
  saveMembers,
  saveProject,
  updateListManager,
  infoProject,
  updateProject,
  updateTmp,
  getDeptOpts,
  getTransferProjects,
  exportProject,
  deleteDivision, deleteTransfersByProjectId, exportTransferProjects, getTransferManagers
} from "@/api/ProjectApi";
import {ElMessage, ElMessageBox, FormInstance} from "element-plus";
import AddProjectEntity from "@/model/entity/AddProjectEntity";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {getSampleExTmProject, pageExTmProject} from "@/api/ExTmProjectApi";
import {getSampleUser} from "@/api/UserApi";
import Storage from "@/utils/Storage";
import {useRouter} from "vue-router";
import TransferProjectDetail from "@/views/attendance/components/TransferProjectDetail.vue";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import {listLob} from "@/api/LobApi";
import {buildTable_Project, buildTable_Transfer_Project, exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";

const activeTab = ref<string>('')
const props = defineProps<{
  active: string,

}>()
const isEditing = ref(false);
const $router = useRouter();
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
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});
const deptOptions = ref<{
  deptId: string;
  deptName: string;
}[]>([]);
const projectForm = reactive<AddProjectEntity>({
  projectSerial: "",
  projectName: "",
  lobId: "",
  division: {
    divisionName: "",
    divisionManager: storage.get(Constants.STORAGE_USER).userId,
    customerId: "",
    projectType: "",
    startTime: null,
    endTime: null,
    osProgram: "",
    oh: "",
    tmpId: "",
    platform: [],
    evaluateId: "",
    totalWorkLoad: 0,
    currentWorkLoad: 0,
    delivery: 0,
    nre: 0,
    divisionStatus: 10,
    exposure: 0,
    brief: "",
    contractStatus: 2,
    contractType: 0,
    sale: '',
    deptId: '',
    presetWorkLoad: 0,
    platformWorkLoad:0,
    enableConvert:false,
    presetTmp: '',
    rawInvest:0

  }
});
const projectInfoForm = reactive<ProjectInfoEntity>({
  projectSerial: "",
  projectName: "",
  lobId: "",
  division: {
    divisionName: "",
    divisionManager: storage.get(Constants.STORAGE_USER).userId,
    customerId: "",
    projectType: "",
    startTime: null,
    endTime: null,
    osProgram: "",
    oh: "",
    tmpId: "",
    platform: [],
    evaluateId: "",
    totalWorkLoad: 0,
    currentWorkLoad: 0,
    delivery: 0,
    nre: 0,
    divisionStatus: 10,
    exposure: 0,
    brief: "",
    contractStatus: 2,
    contractType: 0,
    sale: '',
    deptId: '',
    presetWorkLoad: 0,
    platformWorkLoad:0,
    enableConvert:false,
    presetTmp: '',
    rawInvest:0

  }
});
const pageInfo = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[],
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});
const selectProjectIds = ref<string[]>([]);
const divisionId = ref<string>('')
const selectProjectStatus = ref<string[]>([]);
const tableHeight = ref(400);
const userId = ref("");
const pageSizes = ref([10, 20, 30, 40, 50]);
// const transferInfoList = ref<TransferInfo[]>();
const realName = ref('')
const loading = ref(false);
const transferInfoListTable = ref([])
const dialogVisible = ref(false)
const detailDialogVisible = ref(false)
const searchProject = ref<string>("");
const searchLobId = ref<string>("");
const projectFormRef = ref<FormInstance | null>(null);
const projectInfoFormRef = ref<FormInstance | null>(null);
const projectFormRules = ref<any>({
  'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
  'division.tmpId': [{required: true, message: "请选择项目运管系统", trigger: "blur"}],
  'lobId': [{required: true, message: "请选择业务线", trigger: "blur"}],
  'division.divisionManager': [{required: true, message: "请选择项目经理", trigger: "blur"}],
  // 'division.deptId':[{required: true, message: "请选择借调部门", trigger: "blur"}],
})
const projectInfoFormRules= ref<any>({
  'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
})
const transportManagementOptions = ref<
    {
      tmpId: string;
      tmpSerial: string;
      tmpName: string;
      projectManager: string;
      realName: string;
    }[]
>([]);
const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);
const emit = defineEmits(['project-stats']);
const showOperations = ref(false)
const transformedData = ref<IProject[]>([])
// function handleSelectionChange(value: IProject[]) {
//   selectProjectIds.value = value.flatMap((item: IProject) =>
//       item.divisions.map((division: IDivision) => division.divisionId)
//   );
//   selectProjectStatus.value = value.flatMap((item: IProject) =>
//       item.divisions.map((division: any) => division.divisionStatus)
//   );
// }
function toggleOperations(){
  showOperations.value = !showOperations.value
}
function initData(){
  getDeptOpts().then((res) => {
    if (res.code === 200) {
      deptOptions.value = res.list;
    }
  });
  listLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  });
  getTransferManagers({}).then((res) => {
      if (res.code == 200) {
        managerOptions.value = res.list;
        // 转换为树形数据
        managerTreeOptions.value = transformToTree(managerOptions.value);
      }
  // handleDeptIdChange(searchDeptId.value)
})
}
function showProjectTransferDetails(row:string) {
  detailDialogVisible.value = true
  infoProject(row.divisions[0].divisionId).then((res) => {
    if (res.code == 200) {
      Object.assign(projectInfoForm, res.project);
      projectInfoForm.division.startTime = res.project.division.startTime ? CommonUtil.transferUTCDate(res.project.division.startTime) : null
      projectInfoForm.division.endTime = res.project.division.endTime ? CommonUtil.transferUTCDate(res.project.division.endTime) : null
      console.log(projectInfoForm)
      getData()
    }
  });
}

function startEditing() {

  isEditing.value = true;
}
const  submitEdit =async ()=> {
  // 调用API更新项目信息
  projectInfoFormRef.value?.validate(async(valid) => {
    if (valid) {
      const res = await updateProject(projectInfoForm)
      if (res.code === 200) {
        ElMessage.success('项目信息更新成功');
        isEditing.value = false;
        detailDialogVisible.value = false
        getData()
      } else {
        ElMessage.error('更新失败: ' + res.message);
      }

      const ress = await updateTmp({
        projectId: projectInfoForm.projectId,
        enable: 0,
        tmpId: projectInfoForm.division.tmpId,
      })
      if (ress.data.code === 200) {
        // ElMessage.success('项目信息更新成功');
        isEditing.value = false;
        detailDialogVisible.value = false
        getData()
      } else {
        ElMessage.error('更新失败: ' + res.message);
      }
    }

  })
}

function TransferProjectsExported() {
  exportTransferProjects(form).then((res) => {
    if (res.code == 200) {
      let data = buildTable_Transfer_Project(
          TableConstants.TABLE_HEADER_TRANSFER_PROJECTS,
          res.list.list
      );
      console.log(data)
      console.log(res.list.list)
      exportExcel(
          TableConstants.TABLE_NAME_TRANSFER_PROJECT_LIST,
          [{
            sheet: TableConstants.TABLE_NAME_TRANSFER_PROJECT_LIST,
            tableData:data.tableData,
            tableWidth:data.tableWidth,
            headerWidth: TableConstants.TABLE_HEADER_TRANSFER_PROJECTS.length,
            merges:data.merges,
            headerColor: [{
              color: "409EFF",
              scope: [[0, 0], [0, 4]]
            }],
          }]
      )
    }

  })
}

function cancelEdit() {
  ElMessageBox.confirm('确定要取消编辑吗？所有未保存的更改将丢失', '确认取消', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {

    isEditing.value = false;
    detailDialogVisible.value = false
  }).catch(() => {
    // 用户点击取消，不做操作
    detailDialogVisible.value = false
  });
}
function deleteTransferProject(divisionId:string){

  ElMessageBox.confirm('确认删除该项目?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    deleteDivision(divisionId).then(res=>{
      console.log(divisionId)
      console.log(res)
      getData()
    })
    deleteTransfersByProjectId(divisionId).then(res=>console.log(res))
  })
}

function onProjectChange(tmpId: string){
  projectForm.division.divisionManager = transportManagementOptions.value.find(item => item.tmpId === tmpId)?.projectManager
}
function getData() {
  loading.value = true
  form.extra = []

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

  getSampleExTmProject({}).then((res) => {
    if (res.code === 200) {
      transportManagementOptions.value = res.list;
    }
  });

  if (searchLobId.value.length > 0) {
    form.extra.push({
      type: "in",
      field: "lobId",
      value: searchLobId.value,
    });
  }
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



  getTransferProjects(form).then(res=>{
    if(res.code == 200){
      console.log(res)
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.list = res.page.list;
      transformedData.value = pageInfo.list.flatMap((project) =>
          project.divisions?.map((division: any) => {
            return {
              ...project,
              divisionNum: 1,
              divisions: [{
                ...division,
              }],
            }
          })
      );
      const statsData = {
        totalCount: res.page.totalCount
      };
      emit('project-stats', statsData);
      console.log(transformedData.value)


    }
  })

  loading.value = false
}
function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}
function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}
function showAddDialog(){
  dialogVisible.value = true

}
async function submit() {
  const valid =await projectFormRef.value?.validate()
  if(valid){
    dialogVisible.value = false;
    projectForm.division.divisionName = "default"
    saveProject(projectForm).then((res) => {
      if (res.code == 200) {
        // 获取项目ID和经理ID
        const projectId = res.project;
        const managerId = projectForm.division.divisionManager;

        // 如果指定了项目经理，就将其添加为项目成员
        if (managerId) {
          saveMembers(projectId, [managerId]).then((memberRes) => {
            if (memberRes.code === 200) {
              ElMessage.success({
                message: "新建项目成功，将在2秒后跳转详情页面",
              });
              setTimeout(() => {
                $router.push(`attendance/transferdetail/${projectId}`);
              }, 2000)
            }
          });
        } else {
          // 如果没有指定项目经理，直接显示成功消息
          ElMessage.success({
            message: "新建项目成功，将在2秒后跳转详情页面",
          });

          setTimeout(() => {
            $router.push(`attendance/transferdetail/${projectId}`);
          }, 2000)

        }
      }
    });
    getData()
  }

}
function clearSearch() {
  searchProject.value = ''
  form.extra = [];
  getData()
}
const searchManagers = ref<string[]>([]); // 多选经理
const managerOptions = ref<{
  userId: string; username: string; realName: string
}[]
>([]);
const managerTreeOptions = ref<TreeOption[]>([]); // 使用正确的类型定义
const lobOptions = ref<{
  deptId: string;
  lobId: string;
  lobSerial: string;
  lobName:string;
  lobDirection:null
}[]>([]);
interface TreeOption {
  label: any;
  value: any;
  children: any[]; // 这里应该是 any[] 而不是 never[]
}
// const handleDeptIdChange = (deptIds: any) => {
//   searchManagers.value = []
//   if (deptIds.length > 0) {
//     updateListManager({deptIds: deptIds, managers: managerOptions.value}).then((res: any) => {
//       console.log(res.list)
//       managerOptions.value = res.list;
//       // 转换为树形数据
//       managerTreeOptions.value = transformToTree(managerOptions.value);
//     })
//   } else {
//     // 加载经理数据
//     listManager({}).then((res) => {
//       if (res.code == 200) {
//         managerOptions.value = res.list;
//         // 转换为树形数据
//         managerTreeOptions.value = transformToTree(managerOptions.value);
//       }
//     });
//   }
// }
function transformToTree(data: any[]) {
  // 假设没有层级关系，直接返回树形结构
  return data.map((item) => ({
    label: item.realName,
    value: item.realName,
    children: [], // 没有子级数据
  }));
}
function toTransferProjectDetail(row:number){
  Storage.set(Constants.STORAGE_ATTENDANCE_REMINDER_TAB, 'transferListTab')
  console.log(row)
  // $router.push({
  //   path: `/home/attendance/transferdetail/${transformedData.value[row].divisions[0].divisionId}`, // 传递的是divisionId
  // });
  $router.push({
    path: `/home/attendance/transferdetail/${row.divisions[0].divisionId}`, // 传递的是divisionId
  });
}
const calculateTableHeight = () => {
  nextTick(() => {
    const windowHeight = window.innerHeight;
    tableHeight.value = windowHeight - 420;
  });
};
onMounted(() => {
  getData()
  initData()
  calculateTableHeight()

})
watch([() => props.active], () => {
  if (props.active == 'transferProjects') {
    getData()
  }
}, {
  immediate: true
})

</script>

<style scoped lang="scss">
.content {
  width: 100%;
  //height: calc(100% - 10px);
  display: flex;
  flex-direction: column;
  //overflow: hidden;
}
.contentForm {
  flex-shrink: 0; /* 防止搜索栏被压缩 */
  margin-bottom: 12px; /* 添加底部间距 */
}

.form-search {
  border-radius: 8px;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.contentTable {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ebeef5;
  min-height: 380px;
  overflow-y: auto;

}
.pagination-container {
  background: white;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.03);
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}
.custom-dialog .el-dialog__body {
  padding: 20px 30px;
}

.custom-form .el-form-item {
  margin-bottom: 22px;
}

.custom-form .el-input__inner {
  height: 38px;
  border-radius: 4px;
}

.custom-form .el-date-editor.el-input {
  width: 100%;
}

.custom-form .el-form-item__label {
  font-weight: 500;
  color: #333;
}

.dialog-footer {
  text-align: center;
  padding: 10px 0 20px;
}

.dialog-footer .el-button {
  width: 80px;
}
.project-name-link {
  color: #409EFF;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 0;
  text-align: center;
  &:hover {
    color: #337ecc;
    text-decoration: underline;
  }
}

</style>