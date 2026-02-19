<template>
  <div class="content">
    <div class="contentForm">
      <el-form
          :inline="true"
          :model="form"

          class="form-search"
          style="height: 32px; margin-top: 12px"
      >
        <div class="toolbar">
          <div class="toolbar-left">
            <el-input
                v-model="realName"
                placeholder="请输入用户名称"
                clearable
                style="width: 150px; max-width: 100%"
                @clear="clearSearch"
            />
            <el-input
                v-model="searchProject"
                placeholder="请输入项目名称"
                clearable
                style="width: 180px; max-width: 100%"
                @clear="clearSearch"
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
          <div class="toolbar-center">
            <div class="switch-container">
              <el-button
                  v-for="tab in statusTabs"
                  :key="tab.key"
                  class="switch-button"
                  :type="transferStatus == tab.key ? 'primary' : ''"
                  @click="switchTab(tab.key)"
              >
                {{ tab.label }}
              </el-button>
            </div>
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
            <el-button type="danger" v-if="showDelete" @click="deleteConfirm" :disabled="selectedMembers.length == 0"  style="width: 100px; height: 32px">确认移除</el-button>
            <el-button type="info" v-if="showDelete" @click="deleteCancel">取消</el-button>
          </div>
        </div>
      </el-form>

    </div>
    <div class="contentTable" ref="scrollRef">
      <el-table
          ref="transferInfoListTable"
          :data="transferInfoList"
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
            <div>{{ scope.row.username}}</div>
          </template>
        </el-table-column>

        <el-table-column
            label="用户"
            align="center"
            prop="realName"
        >
          <template v-slot:default="scope">
            <div>{{ scope.row.realName}}</div>
          </template>
        </el-table-column>
        <el-table-column
            prop="lobName"
            label="借调业务线"
            align="center"

        >
          <template v-slot:default="scope">
            <div class="ellipsis">{{ scope.row.lobName}}</div>
          </template>
        </el-table-column>
        <el-table-column
            prop="projectName"
            label="借调项目"
            align="center"

        >
          <template v-slot:default="scope">
            <div>{{ scope.row.projectName}}</div>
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
            <el-button @click="showDescriptionsDialog(scope.row.transferId)" type="primary">编辑</el-button>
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
                v-for="item in usersArray"
                :key="item.userId"
                :label="item.realName + item.username"
                :value="item.userId"
            >
            </el-option>
          </el-select>
        </el-form-item>


        <el-form-item label="借调项目" prop="projectId">
          <el-select
              v-model="formData.projectId"
              placeholder="请选择借调项目"
              clearable
              filterable
              style="width: 250px"
          >
            <el-option
                v-for="item in projectsArray"
                :key="item.projectId"
                :label="item.projectName"
                :value="item.projectId"
            >
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="借调开始时间" prop="startTime" >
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

          <span>{{ transferInfo.realName }}</span>
        </el-descriptions-item>

        <el-descriptions-item :span="10">
          <template #label>
            <div class="cell-item">
              <el-icon :style="iconStyle">
                <Help/>
              </el-icon>
              借调项目
            </div>
          </template>
          <el-select
              v-if="isEdit"
              v-model="transferInfo.projectId"
              filterable
              clearable
              :collapse-tags="true"
              :fit-input-width="true"
              :check-on-click-node="true"
              style="max-width: 400px"
          >
            <el-option
                v-for="item in projectsArray"
                :key="item.projectId"
                :value="item.projectId"
                :label="item.projectName"
            >
            </el-option>
          </el-select>
          <span v-else>{{ transferInfo.projectName }}</span>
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
import {
  getTransferInfoList,
  removeTransferUser,
  saveTransferUser,
  getTransferInfo,
  updateTransferInfo
} from "@/api/AttendanceApi";
import {onMounted, reactive, ref, watch,nextTick,computed} from "vue";
import CommonUtil from "@/utils/CommonUtil";
import {
  getProjectTransferUsers,
  getSampleProject,
  saveTransferProjectMember
} from "@/api/ProjectApi";
import {ElMessage, ElMessageBox, FormInstance, FormRules} from "element-plus";
import {getSampleUser, listUsers} from "@/api/UserApi";
const transferStatus = ref(1)
const activeTab = ref<string>('')
const props = defineProps<{
  activeTab: string,
}>()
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
const statusMap = {
  1: { label: '借调中', type: 'warning' },
  0: { label: '已完成', type: 'info' },
  2: { label: '未开始', type: 'success' }
};
const statusTabs = computed(() => {
  return [
    { key: 1, label: statusMap[1].label, type: statusMap[1].type },
    { key: 0, label: statusMap[0].label, type: statusMap[0].type },
    { key: 2, label: statusMap[2].label, type: statusMap[2].type }
  ];
});
const getStatusType = (status) => statusMap[status]?.type || '';
const getStatusLabel = (status) => statusMap[status]?.label || '未知状态';
const tableHeight = ref(400);
const userId = ref("");
const pageSizes = ref([10, 20, 30, 40, 50]);
const transferInfoList = ref<TransferInfo[]>([]);
const realName = ref<string>('')
const searchProject = ref<string>("");
const loading = ref(false);
const transferInfoListTable = ref([])
const addDialogVisible = ref(false)
const descriptionsVisible = ref(false)
const selectedMembers = ref<any[]>([])
const currentUser = ref<string>()
const projectsArray = ref([])
const usersArray = ref([])
const isEdit = ref(false)
const emit = defineEmits(['refresh-members-stats']);
const formData = reactive({
  userId: '',
  projectId:'',
  startTime: "",
  endTime: ""
})
const transferInfo = ref<TransferInfo>({
  transferId:'',
  username: '',
  projectId:'',
  startTime: "",
  endTime: "",
  transferStatus:''
} as TransferInfo);
const showDelete = ref<boolean>(false)
const formRules = reactive<FormRules<string>>({
  'userId': [{required: true, message: "请输入用户名称", trigger: "change"}],
  'projectId': [{required: true, message: "请选择项目", trigger: "change"}],
  'startTime': [{required: true, message: "请选择借调开始时间", trigger: "change"}],
  'endTime': [{required: true, message: "请选择借调结束时间", trigger: "change"}],
});
const formRef =  ref<FormInstance>();

const deleteClick = () => {
  showDelete.value = true
}
const deleteCancel = () => {
  showDelete.value = false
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
const handleSelectionChange = (items: any) => {
  console.log(items)
  selectedMembers.value = items.map((item: any) => item.transferId)
}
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
  if (status === 0 && end >= today) {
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
const submitAddForm = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    const start = new Date(formData.startTime)
    const end = new Date(formData.endTime)
    if (start >= end) {
      ElMessage.error('开始时间必须早于结束时间')
      return
    }
    const res = await saveTransferUser(formData)
    console.log('API响应:', res)
    if(res.code == 200){
      addDialogVisible.value = false
      getData()
      ElMessage.success('添加成功')
      formRef.value.resetFields()
      emit('refresh-members-stats')
    }

  } catch (err) {
    // 只要校验不通过，就会走到这里
    ElMessage.warning('表单验证未通过，请检查输入')
  }
}
const deleteConfirm = () => {
  ElMessageBox.confirm('此操作将永久删除该数据，是否继续？', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    removeTransferUser(selectedMembers.value).then(
        res=>{
          console.log(res)
          ElMessage.success("成功!")
          getData()
          emit('refresh-members-stats')
        }
    )
  }).catch(() => {
  })
}
const detailLoading = ref(false);
const showDescriptionsDialog = async(transferId: string) => {
  transferInfo.value = {
    transferId:'',
    username: '',
    projectId:'',
    startTime: "",
    endTime: "",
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
const cancelDetailForm = ()=>{
  isEdit.value = false
  descriptionsVisible.value =false
}
function getData() {
  loading.value = true
  form.extra = []
  if (realName.value && realName.value.trim() !== '') {
    form.extra.push({
      type: 'like',
      field: 'realName',
      value: realName.value.trim()
    });
  }
  if (searchProject.value && searchProject.value.trim() !== '') {
    form.extra.push({
          type: "like",
          field: "projectName",
          value: searchProject.value.trim(),
    });
  }

  getTransferInfoList(transferStatus.value,form).then((res) => {
    if (res.code == 200) {
      console.log(res)
      transferInfoList.value = res.list.list
      pageInfo.currPage = res.list.currPage
      pageInfo.totalCount = res.list.totalCount
      pageInfo.totalPage = res.list.totalPage
    }
  })

  getSampleUser([]).then(res => {
    if (res.code === 200) {
      console.log(res)
      usersArray.value = res.list
    }
  })
  getSampleProject(
      {
        extra:[
          {
            type: "equal",
            field: "divisionStatus",
            value: 10,
          }
        ]
      }).then(res=>{
    if (res.code === 200) {
      projectsArray.value = res.list
    }
  })
  emit('refresh-members-stats')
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
function openAddDialog(){
  formData.value = {
    transferId:'',
    userId: '',
    projectId:'',
    startTime: "",
    endTime: ""
  }
  addDialogVisible.value = true

}
function clearSearch() {
  form.page = 1
  getData()
}
function switchTab(tab) {
  transferStatus.value = tab
  console.log(tab)
  form.page = 1; // 重置到第一页
  getData(); // 重新获取数据
}

const calculateTableHeight = () => {
  nextTick(() => {
    const windowHeight = window.innerHeight;
    tableHeight.value = windowHeight - 420;
  });
};
onMounted(() => {
  getData()
  calculateTableHeight()
})
watch([() => props.activeTab], () => {
  if (props.activeTab == 'transferMembers') {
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
  display: block;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.toolbar-left {
  flex: 1;
}

.toolbar-center {
  flex: 1;
  justify-content: center;
}

.toolbar-right {
  flex: 1;
  justify-content: flex-end;
}

.contentTable {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ebeef5;
  min-height: 380px;
  overflow-y: auto;
  margin-top: 6px;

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
.ellipsis{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.switch-container {
  background: #ffffff;
  border-radius: 10px;
  padding: 5px;
  display: inline-flex;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
}

.switch-button {
  padding: 12px 30px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
}

.switch-button.active {
  color: #ffffff;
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
</style>