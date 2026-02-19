<template>

<div clss="container">
  <el-row class="content-fixed">
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item :to="{ path: '/home' }">
        主页
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/attendance' }">
        <div style="font-weight: bolder; color: black">日报管理</div>
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/attendance/transferdetail' }">
        <div style="font-weight: bolder; color: #41b883">借调项目详情</div>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </el-row>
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


  </el-row>
  <el-card>

    <div  style="display: flex; gap:8px">
      <el-form
          :model="projectInfoForm"
          label-position="right"
          :rules="projectInfoFormRules"
          ref="projectInfoFormRef"

      >
        <el-row
            style="display: flex;flex-wrap: wrap;gap: 16px;align-items: flex-start;"
        >
          <el-form-item
            label="项目名称"
            prop="projectName"
            style="margin: 0; flex: 1; min-width: 250px"
        >
          <el-input
              size="large"
              placeholder="请输入项目名称"
              v-model="projectInfoForm.projectName"
              @change="(value: string) => projectInfoForm.projectName = value"
              style="width:100%"
              :disabled="!isEditing"
          ></el-input>
        </el-form-item>
          <el-form-item
              label="项目经理"
              prop="division.divisionManager"
              style="margin: 0; flex: 1; min-width: 250px"
          >
            <el-select
                v-model="projectInfoForm.division.divisionManager"
                placeholder="请选择项目经理"
                style="width:100%"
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
           style="margin: 0; flex: 1; min-width: 250px"
       >
         <el-select
             v-model="projectInfoForm.lobId"
             placeholder="请选择成本业务线"
             style="width:100%"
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
             label="项目运管系统"
             prop="division.tmpId"
             style="margin: 0; flex: 1; min-width: 250px"
         >
           <el-select
               v-model="projectInfoForm.division.tmpId"
               placeholder="请选择项目运管系统"
               style="width: 100%"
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
<!--          <el-form-item-->
<!--              label="借调部门"-->
<!--              prop="division.deptId"-->
<!--          >-->
<!--            <el-select-->
<!--                v-model="projectInfoForm.division.deptId"-->
<!--                placeholder="请选择借调部门"-->
<!--                style="width: 100%"-->
<!--                filterable-->
<!--                clearable-->
<!--                :disabled="!isEditing"-->

<!--            >-->
<!--              <el-option-->
<!--                  v-for="item in deptOptions"-->
<!--                  :key="item.deptId"-->
<!--                  :label="item.deptName"-->
<!--                  :value="item.deptId"-->
<!--              >-->
<!--              </el-option>-->
<!--            </el-select>-->
<!--          </el-form-item>-->
          <div style="display: flex; gap: 8px;">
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

      </el-form>
    </div>
  </el-card>
    <el-card>
      <div class="toolbar">
        <div class="toolbar-left">
          <el-input
              v-model="realName"
              placeholder="请输入用户名称"
              clearable
              style="width: 150px; max-width: 100%"
          />
          <el-button
              type="primary"
              @click="getData"
              style="width: 70px; height: 32px"
          >
            <el-icon>
              <Search/>
            </el-icon>
            <span style="font-size: 13px; margin-left: 4px">搜索</span>
          </el-button>
        </div>

        <div class="toolbar-right">
          <el-button
              type="primary"
              @click="openAddDialog"
              style="width: 100px; height: 32px"
          >
            <span style="font-size: 13px; margin-left: 4px">新增用户</span>
          </el-button>
          <el-button type="danger" v-if="!showDelete" @click="deleteClick" style="width: 100px; height: 32px">移除用户</el-button>
          <el-button type="danger" v-if="showDelete" @click="deleteConfirm" :disabled="selectedMembers.length == 0" style="width: 100px; height: 32px">
            确认移除
          </el-button>
          <el-button type="info" v-if="showDelete" @click="deleteCancel">取消</el-button>
        </div>
      </div>
      <div class="contentTable" ref="scrollRef">
        <el-table
            ref="transferUsersListTable"
            :data="transferUsersList"
            :height="tableHeight"
            highlight-current-row
            table-layout="fixed"
            fit
            @selection-change="handleSelectionChange"
            v-loading="loading"
            :border=true
            element-loading-text="拼命加载中"
            style="width: 100%; flex: 1"
            :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '15px', fontWeight: 'bolder'}"
        >
          <el-table-column
              v-if="showDelete"
              align="center"
              type="selection"
              width="50"
          >
          </el-table-column>
          <el-table-column
              label="工号"
              align="center"
              prop="username"
          >
            <template v-slot:default="scope">
              <div>{{ scope.row.username }}</div>
            </template>
          </el-table-column>

          <el-table-column
              label="用户"
              align="center"
              prop="realName"
          >
            <template v-slot:default="scope">
              <div>{{ scope.row.realName }}</div>
            </template>
          </el-table-column>
          <el-table-column
              prop="lobName"
              label="借调业务线"
              align="center"

          >
            <template v-slot:default="scope">
              <div class="ellipsis">{{ scope.row.lobName }}</div>
            </template>
          </el-table-column>
          <el-table-column
              prop="projectName"
              label="借调项目"
              align="center"

          >
            <template v-slot:default="scope">
              <div>{{ scope.row.projectName }}</div>
            </template>
          </el-table-column>
          <el-table-column
              label="借调周期"
              align="center"
              prop=""
          >
            <template #default="scope">
              <div style="display: flex; flex-direction: column; align-items: center;">
                <div class="date-label">开始日期</div>
                <span v-if="scope.row.startTime">
              {{ CommonUtil.formatUTCDateString(scope.row.startTime).slice(0, -9) }}
              </span>
                <div
                    style="width: 80px; height: 2px; background: linear-gradient(to right, transparent, #409EFF, transparent); margin: 4px 0;"></div>

                <span v-if="scope.row.endTime">
              {{ CommonUtil.formatUTCDateString(scope.row.endTime).slice(0, -9) }}
                   <div class="date-label">结束时间</div>
              </span>
              </div>

            </template>


          </el-table-column>
          <el-table-column
              prop="transferStatus"
              label="借调状态"
              align="center"

          >
            <template v-slot:default="scope">
              <!--            <div>{{ scope.row.transferStatus}}</div>-->
              <el-tag
                  :type="getStatusType(scope.row.transferStatus)"
              >
                {{ getStatusLabel(scope.row.transferStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
              prop=""
              label="详情编辑"
              align="center"

          >
            <template v-slot:default="scope">
              <el-button @click="showDescriptionsDialog(scope.row.transferId)">编辑</el-button>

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
    </el-card>


  <el-dialog
      title="借调人员信息"
      v-model="addDialogVisible"
      width="600px"
      custom-class="custom-dialog"
  >
    <el-form
        :model="formData"
        :rules="formRules"
        ref="formRef"
        label-position="right"
        label-width="120px"
        class="custom-form"
    >
      <el-form-item label="借调人员" prop="userId">
        <el-select
            v-model="formData.userId"
            placeholder="请选择借调人员"
            clearable
            filterable
            style="width: 250px"
        >
          <el-option
              v-for="item in userOptions"
              :key="item.userId"
              :label="item.realName + item.username"
              :value="item.userId"
          >
          </el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="借调开始时间" prop="startTime">
        <el-date-picker
            v-model="formData.startTime"
            type="date"
            placeholder="选择开始日期和时间"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
        ></el-date-picker>
      </el-form-item>

      <el-form-item label="借调结束时间" prop="endTime">
        <el-date-picker
            v-model="formData.endTime"
            type="date"
            placeholder="选择结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
        />
      </el-form-item>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button @click="addDialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="submitAddForm">确 定</el-button>
    </div>
  </el-dialog>


  <el-dialog
      v-model="descriptionsVisible"
      width="60%" :destroy-on-close="true" :show-close="false"
      style="border-radius: 10px;"
  >
    <el-descriptions
        v-loading="detailLoading"
        :title="`用户信息 -- ${transferInfo?.realName || '加载中...'}`"
        :column="10"
        :direction="'horizontal'"
        border
        style="width: 100%; height: 100%"
    >
      <template #extra>
        <el-row v-if="isEdit">
          <el-button type="warning" @click="cancelDetailForm">取消</el-button>
          <el-button type="primary" @click="submitDetailForm" style="margin-left: 10px">提交</el-button>
        </el-row>
        <el-button v-else type="primary" @click="() => {isEdit = true;}">编辑</el-button>
      </template>
      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <User/>
            </el-icon>
            工号
          </div>
        </template>

        <span>{{ transferInfo.username }}</span>
      </el-descriptions-item>

      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Avatar/>
            </el-icon>
            用户
          </div>
        </template>

        <span >{{ transferInfo.realName }}</span>
      </el-descriptions-item>

      <el-descriptions-item :span="10">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Help/>
            </el-icon>
            借调状态
          </div>
        </template>
        <el-select
            v-if="isEdit"
            v-model="transferInfo.transferStatus"
            filterable
            clearable
            :collapse-tags="true"
            :fit-input-width="true"
            :check-on-click-node="true"
            style="max-width: 400px"
        >
          <el-option
              v-for="tab in statusTabs"
              :key="tab.key"
              :value="tab.key"
              :label="tab.label"
          >
          </el-option>
        </el-select>
        <span v-else>
    <el-tag
        :type="getStatusType(transferInfo.transferStatus)"
        size="medium"
    >
      {{ getStatusLabel(transferInfo.transferStatus) }}
    </el-tag>
  </span>
      </el-descriptions-item>
      <el-descriptions-item :span="5">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Avatar/>
            </el-icon>
            借调时间
          </div>
        </template>


        <el-form-item label="借调开始时间" required v-if="isEdit">
          <el-date-picker
              v-model="transferInfo.startTime"
              type="date"
              placeholder="选择开始日期和时间"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
          ></el-date-picker>
        </el-form-item>

        <el-form-item label="借调结束时间" required v-if="isEdit">
          <el-date-picker
              v-model="transferInfo.endTime"
              type="date"
              placeholder="选择结束日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <span v-else>
            <div style="display: flex;align-items: center;gap: 8px">
      <div class="date-label">开始日期</div>
      <span class="date-value" v-if="transferInfo.startTime">{{ CommonUtil.formatUTCDateString(transferInfo.startTime).slice(0, -9) }}</span>
      <div class="date-label">结束时间</div>
      <span class="date-value" v-if="transferInfo.endTime">{{ CommonUtil.formatUTCDateString(transferInfo.endTime).slice(0, -9) }}</span>
  </div>      </span>
      </el-descriptions-item>
    </el-descriptions>
  </el-dialog>
  </div>


</template>
<script setup lang="ts">
import {onMounted, reactive, ref, watch, nextTick, computed} from "vue";
import {useRouter} from "vue-router";
import {
  deleteTransferProjectMembers, getDeptOpts,
  getProjectTransferUsers,
  getSampleProject, infoProject, saveTransferProjectMember, updateProject, updateTmp,
} from "@/api/ProjectApi";
import {getSampleUser} from "@/api/UserApi";
import {getSampleExTmProject} from "@/api/ExTmProjectApi";
import {getAllLob} from "@/api/ProjectApi";
import CommonUtil from "@/utils/CommonUtil";
import {ElMessage, ElMessageBox, FormInstance, FormRules} from "element-plus";
import {getTransferInfo, removeTransferUser, saveTransferUser, updateTransferInfo} from "@/api/AttendanceApi";
import {ArrowRight} from "@element-plus/icons-vue";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";

interface TransferInfo {
  userId: string;
  username: string;
  realName: string;
  gender: number;
  age: number;
  email: string;
  telephone: string;
  officeAddress: string;
  homeAddress: string | null;
  deptId: string;
  deptName: string | null;
  approver: any | null; // 审批人信息未明确类型
  status: number;
  gradeId: string;
  roles: any | null; // 角色信息未明确类型
  lobId: string;
  lobName: string;
  remark: string | null;
  transferId: string;
  projectId: string;
  startTime: string;  // ISO 8601日期字符串
  endTime: string;    // ISO 8601日期字符串
  projectName: string;
  transferStatus: number;
}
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
const deptOptions = ref<{
  deptId: string;
  deptName: string;
}[]>([]);
const pageSizes = ref([10, 20, 30, 40, 50]);
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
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
const formData = ref({
  transferId:'',
  userId: '',
  projectId:projectInfoForm.projectId,
  startTime: "",
  endTime: ""
})
const formRules = ref<FormRules<string>>({
  'userId': [{required: true, message: "请输入用户名称", trigger: "blur"}],
  'startTime': [{required: true, message: "请选择借调开始时间", trigger: "blur"}],
  'endTime': [{required: true, message: "请选择借调结束时间", trigger: "blur"}],
});
const projectInfoFormRules= ref<any>({
  'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
})
const formRef =  ref<FormInstance | null>(null);
const lobOptions = ref<
    {
      lobId: string;
      lobSerial: string;
      lobName: string;
      deptId: string;
      lobDirection: string;
    }[]
>([]);
const isEditing = ref(false);
const transferInfo = ref<TransferInfo>({} as TransferInfo);
const $router = useRouter();
const divisionId = ref<string>($router.currentRoute.value.params.projectId as string);
const transferUsersList = ref<TransferInfo[]>([]);
const transferUsersListTable = ref([])
const realName = ref<string>('')
const searchProject = ref<string>("");
const loading = ref(false);
const detailLoading = ref(false)
const showDelete = ref<boolean>(false)
const addDialogVisible = ref(false)
const descriptionsVisible = ref(false)
const isEdit = ref(false)
const projectInfoFormRef = ref<FormInstance | null>(null);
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
const deleteClick = () => {
  showDelete.value = true
}
const deleteCancel = () => {
  showDelete.value = false
}

function openAddDialog() {
  formData.value = {
    transferId:'',
    userId: '',
    projectId:'',
    startTime: "",
    endTime: ""
  }
  addDialogVisible.value = true

}
const submitAddForm = async()=>{
  const valid = await formRef.value?.validate()
  if(valid){
    formData.value.projectId = projectInfoForm.projectId
    const start = new Date(formData.value.startTime);
    const end = new Date(formData.value.endTime);
    if (start < end) {
      saveTransferUser(formData.value).then(res=>{
        console.log(res)
        if(res.code == 200){
          addDialogVisible.value = false
          getData()
        }

      })
    }
    else
    {
      ElMessage.error("开始时间必须早于结束时间");
      return;

    }
  }

}
function clearSearch(){

}
const currentUser = ref('')
const showDescriptionsDialog = async(transferId: string) => {
  transferInfo.value = {
    transferId:'',
    username: '',
    projectId:'',
    startTime: "",
    endTime: ""
  } as TransferInfo;
  currentUser.value = transferId;
  descriptionsVisible.value = true;
  detailLoading.value = true;
  isEdit.value = false; // 重置编辑状态
  const localId = transferId; // 用于判断请求是否仍是当前点击
  try {
    const res = await getTransferInfo(transferId);
    if (currentUser.value === localId) {
      transferInfo.value = res.userTransferView;
    }
  } finally {
    detailLoading.value = false;
  }
}
// 保存原始数据用于取消编辑时恢复
const originalForm = ref<any>(null);
const projectsArray = ref([])
const tableHeight = ref(400);
const selectedMembers = ref<any[]>([])
const statusMap = {
  1: {label: '借调中', type: 'warning'},
  0: {label: '已完成', type: 'info'},
  2: {label: '未开始', type: 'success'}
};
const statusTabs = computed(() => {
  return [
    { key: 1, label: statusMap[1].label, type: statusMap[1].type },
    { key: 0, label: statusMap[0].label, type: statusMap[0].type },
    { key: 2, label: statusMap[2].label, type: statusMap[2].type }
  ];
});

const getStatusType = (status:number) => statusMap[status]?.type || '';
const getStatusLabel = (status:number) => statusMap[status]?.label || '未知状态';

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const transportManagementOptions = ref<
    {
      tmpId: string;
      tmpSerial: string;
      tmpName: string;
    }[]
>([]);

function startEditing() {
  originalForm.value = JSON.parse(JSON.stringify(projectInfoForm));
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
        getData()
      } else {
        ElMessage.error('更新失败: ' + res.message);
      }
    }

  })
}
function cancelEdit() {
  ElMessageBox.confirm('确定要取消编辑吗？所有未保存的更改将丢失', '确认取消', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 恢复原始数据
    // if (originalForm.value) {
    //   projectInfoForm = JSON.parse(JSON.stringify(originalForm.value));
    // }
    isEditing.value = false;

  }).catch(() => {
    // 用户点击取消，不做操作
  });
}
const handleSelectionChange = (items: any) => {
  console.log(items)
  selectedMembers.value = items.map((item: any) => item.transferId)
}
const deleteConfirm = () => {
  ElMessageBox.confirm('此操作将永久删除该数据，是否继续？', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    deleteTransferProjectMembers(selectedMembers.value).then(
        res=>{
          console.log(res)
          ElMessage.success("成功!")
          getData()
        }
    )
  }).catch(() => {
    getData()
  })
}
const submitDetailForm = () => {
  if (!validateForm()) {
    return;
  }
  updateTransferInfo(transferInfo.value).then(res=>{
    if(res.code == 200){
      console.log(res)
      ElMessage.success('保存成功')
      isEdit.value = false
      descriptionsVisible.value = false
      getData()

    }
  })
}
const validateForm = () => {
  if (!transferInfo.value.startTime || !transferInfo.value.endTime) {
    ElMessage.error("请填写开始时间和结束时间");
    return false;
  }

  const start = new Date(transferInfo.value.startTime);
  const end = new Date(transferInfo.value.endTime);
  const today = new Date().setHours(0,0,0,0);

  if (start > end) {
    ElMessage.error("开始时间必须早于结束时间");
    return false;
  }

  const status = transferInfo.value.transferStatus;
  if (status === 0 && end > today) {
    ElMessage.error("借调状态为'结束'时，结束时间不能是未来日期");
    return false;
  }
  if (status === 1 && (end < today || start > today)) {
    ElMessage.error(status === 1 && end < today
        ? "借调状态为'借调中'时，结束时间不能是过去日期"
        : "借调状态为'借调中'时，开始时间不能是未来日期");
    return false;
  }
  if (status === 2 && start <= today) {
    ElMessage.error("借调状态为'未开始'时，开始时间不能是过去日期");
    return false;
  }

  return true;
};
const cancelDetailForm = ()=>{
  isEdit.value = false
  descriptionsVisible.value =false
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
  getDeptOpts().then((res) => {
    if (res.code === 200) {
      deptOptions.value = res.list;
    }
  });
  getSampleProject({
        extra:[
          {
            type: "equal",
            field: "divisionStatus",
            value: 10,
          }
        ]
  }
      ).then(res=>{
    if (res.code === 200) {
      projectsArray.value = res.list
      console.log(projectsArray.value.length)
    }
  })
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  })
if(divisionId.value){

  if (realName.value && realName.value.trim() !== '') {
    form.extra.push({
      type: 'like',
      field: 'realName',
      value: realName.value.trim()
    });
  }

  getProjectTransferUsers(divisionId.value,form).then((res) => {
    if (res.code == 200) {
      console.log(res)
      transferUsersList.value = res.page.list
      pageInfo.currPage = res.page.currPage
      pageInfo.totalCount = res.page.totalCount
      pageInfo.totalPage = res.page.totalPage
      console.log(transferUsersList.value)
    }
  })
  infoProject(divisionId.value).then((res) => {
    if (res.code == 200) {
      Object.assign(projectInfoForm, res.project);
      projectInfoForm.division.startTime = res.project.division.startTime ? CommonUtil.transferUTCDate(res.project.division.startTime) : null
      projectInfoForm.division.endTime = res.project.division.endTime ? CommonUtil.transferUTCDate(res.project.division.endTime) : null
      console.log(projectInfoForm)

    }
  });
  loading.value = false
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
const calculateTableHeight = () => {
  nextTick(() => {
    const windowHeight = window.innerHeight;
    tableHeight.value = windowHeight - 380;
  });
};
onMounted(() => {
  getData()
  calculateTableHeight()
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  padding-left: 20px;
  padding-right: 20px;
  flex-direction: column;
  overflow: hidden; // 防止内容溢出
}

.content-fixed {
  width: 100%;
  height: 36px;
  padding-top: 12px;
  padding-left: 12px;
  background-color: #ffffff;

}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap; // 允许换行
  margin-bottom: 16px; // 增加底部间距
}

.toolbar-left, .toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap; // 允许换行
}

.contentTable {
  flex: 1; // 填充可用空间
  overflow: auto; // 添加滚动条
  margin-bottom: 16px; // 增加底部间距
}

.pagination-container {
  background: white;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.03);
  margin-top: 8px;
  flex-shrink: 0; // 防止压缩
}

// 按钮组调整
.edit-controls {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 10px 0; // 调整内边距
  margin-bottom: 16px; // 增加底部间距
  border-bottom: 1px solid #ebeef5;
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
.date-label {
  font-weight: 500;
  color: #606266;
  min-width: 60px;
}

.date-value {
  padding: 4px 8px;
  background-color: #f5f7fa;
  border-radius: 4px;
}
.dialog-footer {
  text-align: center;
  padding: 10px 0 20px;
}

.dialog-footer .el-button {
  width: 80px;
}
</style>