<template>
  <el-col id="content-setting-common" style="position: relative;">
    <CustomTitle title="职级系数设置"/>
    <el-card v-loading="loading" class="main-card" style="display: flex; flex-direction: column;">
      <div style="width: 100%;">
        <div class="header-actions">
          <el-button type="primary" @click="insertOne" :disabled="isAdding">
            <el-icon><Plus /></el-icon> 新增职级
          </el-button>
        </div>

        <div style="width: 100%;">
          <el-table
              ref="tableRef"
              :data="formLists"
              tooltip-effect="dark"
              border
              style="width: 100%; margin-top: 20px; border-radius: 8px;"
              @selection-change="handleSelectionChange"
              :header-cell-style="{
                backgroundColor: '#f6f8fb',
                color: '#606266',
                fontWeight: 'bold',
                fontSize: '14px',
                height: '50px'
              }"
          >
            <el-table-column
                align="center"
                prop="gradeId"
                label="编号"
                width="200"
            >
            </el-table-column>
            <el-table-column
                align="center"
                prop="brief"
                label="职级"
            >
              <template #default="scope">
                <el-input v-if="scope.row.isEditing" type="text" v-model="scope.row.brief" class="fixed-width-input"></el-input>
                <span v-else>{{ scope.row.brief }}</span>
              </template>
            </el-table-column>
            <el-table-column
                align="center"
                prop="coefficient"
                label="职级系数"
            >
              <template #default="scope">
                <el-input v-if="scope.row.isEditing" type="text" v-model="scope.row.coefficient" class="fixed-width-input"></el-input>
                <span v-else>{{ scope.row.coefficient }}</span>
              </template>
            </el-table-column>
            <el-table-column
                align="center"
                width="300"
                label="操作"
            >
              <template #default="scope">
                <div class="action-buttons">
                  <template v-if="!scope.row.isEditing">
                    <el-button type="text" :icon="Edit" @click="update(scope.row)">修改</el-button>
                    <el-button type="text" :icon="Edit" @click="showBatchDialog(scope.row.gradeId)">批量修改</el-button>
                  </template>
                  <template v-else>
                    <el-button type="danger" @click="cancelEdit(scope.row)">取消</el-button>
                    <el-button type="primary" @click="submitEdit(scope.row)">提交</el-button>
                  </template>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <el-dialog v-model="dialogVisible" title="批量修改职级" width="70%" :show-close="true"
                 style="border-radius: 10px; max-width: 1200px;" destroy-on-close center>
        <div style="height: 600px; overflow: hidden; width: 100%; max-width: 100%;">
          <el-card class="batch-modify-card" style="height: 100%; max-width: 100%;">
            <el-row :gutter="20" style="height: 100%; width: 100%; max-width: 100%;">
              <el-col :span="12" style="height: 100%;">
                <div class="left-section">
                  <!-- 部门选择 -->
                  <div class="filter-section">
                    <h3 class="section-title">部门筛选</h3>
                    <el-tree-select
                        v-model="depts"
                        class="fixed-select"
                        placeholder="请选择部门"
                        :data="deptOptions"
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
                    >
                      <template v-slot="data">
                        <div class="dept-node">
                          {{ data.data.label }}
                        </div>
                      </template>
                    </el-tree-select>
                    <div class="selection-tip">
                      <el-alert
                        type="info"
                        show-icon
                        :closable="false"
                        title="选择部门后将自动选中该部门下未分配此职级的成员"
                      />
                    </div>
                  </div>

                  <!-- 用户选择区域 -->
                  <div class="user-selection-section">
                    <h3 class="section-title">可选用户 <span class="count-badge">{{ filteredUserOptions.length }}</span></h3>
                    <div class="user-search">
                      <el-row :gutter="10" style="width: 100%">
                        <el-col :span="14">
                          <el-input v-model="userSearchKeyword" placeholder="搜索用户" prefix-icon="Search" clearable></el-input>
                        </el-col>
                        <el-col :span="10">
                          <el-button-group>
                            <el-button type="primary" @click="selectAllFilteredUsers" :disabled="filteredUserOptions.length === 0">
                              全选
                            </el-button>
                            <el-button type="warning" @click="inverseSelection" :disabled="filteredUserOptions.length === 0">
                              反选
                            </el-button>
                          </el-button-group>
                        </el-col>
                      </el-row>
                    </div>
                    <div class="users-list fixed-height-container">
                      <el-empty v-if="filteredUserOptions.length === 0" description="暂无可选用户" :image-size="60"></el-empty>
                      <el-checkbox-group v-else v-model="selectedUsers" @change="handleUserSelectionChange">
                        <el-checkbox v-for="user in filteredUserOptions" 
                                    :key="user.userId" 
                                    :label="user.userId">
                          <div class="user-item">
                            <span class="user-name">{{ user.realName }}</span>
                            <span class="user-id">({{ user.username }})</span>
                            <span v-if="user.deptName" class="user-dept">{{ user.deptName }}</span>
                          </div>
                        </el-checkbox>
                      </el-checkbox-group>
                    </div>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="12" style="height: 100%;">
                <div class="right-section">
                  <!-- 已选用户展示区域 -->
                  <div class="selected-users-section">
                    <h3 class="section-title">已选用户 <span class="count-badge">{{ selectedUsers.length }}</span></h3>
                    <div class="users-list-container fixed-height-container">
                      <el-empty v-if="selectedUsers.length === 0" description="暂无选择用户" :image-size="60"></el-empty>
                      <div v-else class="selected-users-list">
                        <el-tag v-for="userId in selectedUsers" 
                              :key="userId"
                              closable
                              effect="dark"
                              @close="removeSelectedUser(userId)"
                              class="user-tag"
                              style="max-width: 95%; text-overflow: ellipsis; overflow: hidden;">
                          {{ getUserNameById(userId) }}
                        </el-tag>
                      </div>
                    </div>
                  </div>

                  <!-- 现有成员展示区域 -->
                  <div class="existing-users-section">
                    <h3 class="section-title">
                      当前成员 <span class="count-badge">{{ existingUsers.length }}</span>
                    </h3>
                    <div class="users-list-container fixed-height-container">
                      <el-empty v-if="existingUsers.length === 0" description="暂无该职级成员" :image-size="60"></el-empty>
                      <div v-else class="existing-users-list">
                        <el-tag v-for="user in existingUsers" 
                              :key="user.userId"
                              effect="plain"
                              type="success"
                              class="user-tag"
                              style="max-width: 95%; text-overflow: ellipsis; overflow: hidden;">
                          {{ user.realName }} ({{ user.username }})
                        </el-tag>
                      </div>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-card>
        </div>
        
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="batchSetGrade" :disabled="selectedUsers.length === 0">提交修改</el-button>
          </div>
        </template>
      </el-dialog>

    </el-card>
  </el-col>
</template>

<script setup lang="ts">
import CustomTitle from "@/views/components/CustomTitle.vue";
import {onMounted, reactive, ref, computed, watch, nextTick} from "vue";
import {getUserGradeList, insertUserGrade, updateUserGrade} from "@/api/UserGradeApi";
import {Edit, Search, Plus, User, InfoFilled} from "@element-plus/icons-vue";
import {ElMessage} from "element-plus";
import {batchSetUserGrade, getSampleUser, listUsers} from "@/api/UserApi";
import {getDeptOpts, getAllDepts} from "@/api/DeptApi";
import {buildDeptTreeOptions, collectAllSubDeptIds} from "@/utils/TreeBuilder";

const props = defineProps<{
  activeTab: string;
}>();

const formLists = ref<any[]>([])

const form = reactive<{
  gradeId: string
  brief: string
  coefficient: number
}>({
  gradeId: '',
  brief: '',
  coefficient: 0
})

const batchSetForm = reactive<{
  gradeId: string
  users: string[]
}>({
  gradeId: '',
  users: []
})

const userOptions = ref<any[]>([])
const existingUsers = ref<any[]>([])
const departmentOptions = ref<any[]>([])
const userSearchKeyword = ref<string>('')
const selectedUsers = ref<string[]>([])
const depts = ref<string[]>([])
const deptOptions = ref<any[]>([])
const allDepts = ref<any[]>([])

const loading = ref<boolean>(false)
const currentUser = ref<string | null>(null)
const dialogVisible = ref<boolean>(false)
const isAdding = ref<boolean>(false);

// 过滤用户列表
const filteredUserOptions = computed(() => {
  if (!userOptions.value) return [];
  
  let filtered = userOptions.value;
  
  // 按照部门筛选
  if (depts.value && depts.value.length > 0) {
    filtered = filtered.filter(user => 
      user.deptId && depts.value.includes(user.deptId)
    );
  }
  
  // 按照关键词搜索
  if (userSearchKeyword.value) {
    const keyword = userSearchKeyword.value.toLowerCase();
    filtered = filtered.filter(user => 
      user.realName?.toLowerCase().includes(keyword) || 
      user.username?.toLowerCase().includes(keyword)
    );
  }
  
  return filtered;
});

// 根据用户ID获取用户名
const getUserNameById = (userId: string) => {
  const user = userOptions.value.find(user => user.userId === userId);
  if (user) {
    return `${user.realName}(${user.username})`;
  }
  return '未知用户';
};

// 处理部门变更
const handleDepartmentChange = () => {
  // 部门变更时不清空已选用户，只是改变可选列表
  // 如果要在切换部门时清空已选用户，可以在这里添加 selectedUsers.value = []
};

// 处理用户选择变更
const handleUserSelectionChange = (values: string[]) => {
  batchSetForm.users = values;
};

// 移除已选用户
const removeSelectedUser = (userId: string) => {
  selectedUsers.value = selectedUsers.value.filter(id => id !== userId);
  batchSetForm.users = selectedUsers.value;
};

const batchModify = (item: any) => {
  console.log(item.gradeId)
  let form = [{
    field: 'gradeId',
    type: 'notequal',
    value: item.gradeId
  }]
  getSampleUser(form).then(res => {
    console.log(res)
  })
}

const handleSelectionChange = (item: any) => {
  console.log(item)
}

// 新增按钮
const insertOne = () => {
  // 检查是否已经存在正在编辑的新行
  const hasNewRow = formLists.value.some(row => row.isNew);

  if (hasNewRow) {
    ElMessage.warning('请先完成当前新增操作');
    return;
  }

  // 生成唯一的 gradeId
  const newGradeId = formLists.value.length + 1; // 基于表格长度生成唯一标识

  // 创建新行数据
  const newRow = {
    gradeId: newGradeId, // 唯一标识
    brief: '',           // 职级，默认为空
    coefficient: '',      // 职级系数，默认为 0
    isEditing: true,     // 直接进入编辑状态
    isNew: true          // 新增数据的标志
  };

  // 将新行添加到表格数据中
  formLists.value.unshift(newRow); // 插入到顶部

  // 清空其他行的编辑状态（可选）
  formLists.value.forEach(row => {
    if (row.gradeId !== newGradeId) {
      row.isEditing = false;
    }
  });
};

// 编辑按钮
const update = (item: any) => {
  // 关闭其他正在编辑的行
  formLists.value.forEach(row => {
    if (row.gradeId != item.gradeId) {
      if (row.originalCoefficient !== undefined && row.originalbrief !== undefined) {
        row.coefficient = row.originalCoefficient;
        row.brief = row.originalbrief;
      }
      row.isEditing = false;
      // 删除临时保存的原始值
      delete row.originalCoefficient;
      delete row.originalbrief;
    }
  })

  // 找到对应的行并设置 isEditing 为 true
  const targetRow = formLists.value.find((x: any) => x.gradeId === item.gradeId);
  if (targetRow) {
    targetRow.isEditing = true;
    // 保存原始值，用于取消时恢复
    targetRow.originalCoefficient = targetRow.coefficient;
    targetRow.originalbrief = targetRow.brief;
  }

  Object.assign(form, formLists.value.find((x: any) => x.gradeId === item.gradeId));

  console.log(form);
};

const showBatchDialog = (val: string) => {
  // 重置表单
  selectedUsers.value = [];
  batchSetForm.users = [];
  batchSetForm.gradeId = val;
  userSearchKeyword.value = '';
  depts.value = [];
  existingUsers.value = [];

  dialogVisible.value = true;
  
  // 获取部门树
  getAllDepts({extra:[]}).then((res: any) => {
    allDepts.value = res.list
    if (res.code === 200) {
      deptOptions.value = buildDeptTreeOptions(res.list);
    }
  });
  
  // 获取符合条件的用户列表 - 排除已有该职级的用户
  let userFilter = [
    {
      field: 'status',
      type: 'in',
      value: [1, 2]  // 活跃用户
    },
    {
      type: 'or',
      value: [
        {
          field: 'gradeId',
          type: 'notequal',
          value: val
        },
        {
          field: 'gradeId',
          type: 'isnull'
        }
      ]
    }
  ]
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list;
    }
  });
  
  // 获取已经拥有该职级的用户
  let existingUserFilter = [
    {
      field: 'status',
      type: 'in',
      value: [1, 2]  // 活跃用户
    },
    {
      field: 'gradeId',
      type: 'equal',
      value: val
    }
  ]
  getSampleUser(existingUserFilter).then((res) => {
    if (res.code === 200) {
      console.log('lyy')
      existingUsers.value = res.list;
    }
  });
}

const batchSetGrade = () => {
  if (selectedUsers.value.length === 0) {
    ElMessage.warning('请先选择需要修改的用户');
    return;
  }

  batchSetForm.users = selectedUsers.value;
  batchSetUserGrade(batchSetForm).then(res => {
    if (res.code === 200) {
      dialogVisible.value = false
      ElMessage.success("批量修改成功");

      // 清空已选用户
      selectedUsers.value = [];
      batchSetForm.users = [];
      batchSetForm.gradeId = '';
      depts.value = [];
    }
  })
}

// 取消编辑
const cancelEdit = (item: any) => {
  const targetRow = formLists.value.find((x: any) => x.gradeId === item.gradeId);
  if (targetRow) {
    targetRow.isEditing = false;
    // 恢复原始值
    targetRow.coefficient = targetRow.originalCoefficient;
    targetRow.brief = targetRow.originalbrief;
    // 删除临时保存的原始值
    delete targetRow.originalCoefficient;
    delete targetRow.originalbrief;
  }

  // 恢复新增按钮状态
  isAdding.value = false;

  getData()
};

// 提交编辑
const submitEdit = async (item: any) => {
  loading.value = true

  if (item.isNew) {
    if (item.coefficient && item.brief) {
      // 新增时的提交操作
      insertUserGrade(item).then(res => {
        console.log(res)
        isAdding.value = false
        loading.value = false
        getData()
      })
    } else {
      ElMessage.warning('信息未填写完整!');
      loading.value = false
      return;
    }
  } else {
    // 修改时的提交操作
    updateUserGrade(item).then(res => {
      if (res.code === 200) {
        ElMessage.success('修改成功')
      }
      console.log(res)
      loading.value = false
      getData()
    })
  }
};

function getData() {
  loading.value = true;

  getUserGradeList().then((res) => {
    if (res.code === 200) {
      // 初始化数据时，给每一行添加 isEditing 标志位，默认值为 false
      const dataWithIsEditing = res.list.map((item: any) => ({
        ...item,
        isEditing: false,
      }));
      formLists.value = dataWithIsEditing;
      loading.value = false;
    }
  });
}

// 监听部门选择变化，自动选择对应部门的用户
watch(depts, (newDepts) => {
  // 清除之前的选择
  selectedUsers.value = [];
  
  if (newDepts && newDepts.length > 0) {
    // 找出所有属于选定部门的用户，但排除已经是当前职级的用户
    const usersInSelectedDepts = userOptions.value.filter(user => 
      user.deptId && 
      newDepts.includes(user.deptId) && 
      user.gradeId !== batchSetForm.gradeId
    );
    
    // 将这些用户添加到已选列表
    selectedUsers.value = usersInSelectedDepts.map(user => user.userId);
    
    // 同步到表单
    batchSetForm.users = selectedUsers.value;
  }
}, { deep: true });

const selectAllFilteredUsers = () => {
  // 只选择不具有当前职级的过滤用户
  const eligibleUsers = filteredUserOptions.value.filter(user => 
    user.gradeId !== batchSetForm.gradeId
  );
  selectedUsers.value = eligibleUsers.map(user => user.userId);
  batchSetForm.users = selectedUsers.value;
};

const inverseSelection = () => {
  // 获取所有过滤用户的ID
  const filteredIds = filteredUserOptions.value.map(user => user.userId);
  
  // 过滤出不具有当前职级的用户
  const eligibleFilteredIds = filteredIds.filter(userId => {
    const user = userOptions.value.find(u => u.userId === userId);
    return user && user.gradeId !== batchSetForm.gradeId;
  });
  
  // 对每个符合条件的过滤用户，切换其选中状态
  eligibleFilteredIds.forEach(userId => {
    if (selectedUsers.value.includes(userId)) {
      // 如果已选中，则移除
      selectedUsers.value = selectedUsers.value.filter(id => id !== userId);
    } else {
      // 如果未选中，则添加
      selectedUsers.value.push(userId);
    }
  });
  
  // 同步到表单
  batchSetForm.users = selectedUsers.value;
};

onMounted(() => {
  getData()
})

</script>

<style scoped lang="scss">
.main-card {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  overflow: hidden;
}

.header-actions {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.fixed-width-input {
  width: 180px;
}

:deep(.el-card__body) {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: center;
}

:deep(.el-dialog) {
  margin-top: 5vh !important;
  
  .el-dialog__body {
    max-height: 600px !important;
    height: 600px !important;
    overflow: hidden !important;
    padding: 15px !important;
  }
}

.batch-modify-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
  :deep(.el-card__body) {
    height: 100%;
    overflow: hidden;
    padding: 15px;
  }
  
  .section-title {
    margin-bottom: 12px;
    font-size: 15px;
    font-weight: 500;
    color: #333;
    display: flex;
    align-items: center;
    padding-bottom: 8px;
    
    .count-badge {
      margin-left: 8px;
      padding: 2px 8px;
      background-color: #f0f9eb;
      color: #67c23a;
      font-size: 12px;
      border-radius: 10px;
      font-weight: normal;
    }
  }
  
  .left-section {
    border-right: 1px solid #ebeef5;
    padding-right: 15px;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    
    .filter-section {
      margin-bottom: 15px;
      
      .fixed-select {
        width: 100%;
      }
      
      .selection-tip {
        margin-top: 10px;
      }
      
      .dept-node {
        font-size: 13px;
      }
    }
    
    .user-selection-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      
      .user-search {
        margin-bottom: 10px;
      }
      
      .users-list {
        flex: 1;
        overflow-y: auto;
        border: 1px solid #EBEEF5;
        border-radius: 4px;
        padding: 10px;
        background-color: #fafafa;
        
        .el-checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .user-item {
          display: flex;
          align-items: center;
          gap: 5px;
          
          .user-name {
            font-weight: 500;
          }
          
          .user-id {
            color: #909399;
          }
          
          .user-dept {
            margin-left: auto;
            color: #409EFF;
            font-size: 12px;
            background-color: #ecf5ff;
            padding: 2px 6px;
            border-radius: 4px;
          }
        }
      }
    }
  }
  
  .right-section {
    padding-left: 15px;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    width: 100%;
    
    .selected-users-section, .existing-users-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      margin-bottom: 15px;
      width: 100%;
      
      .users-list-container {
        flex: 1;
        background-color: #fafafa;
        border: 1px solid #EBEEF5;
        border-radius: 4px;
        padding: 10px;
        overflow-y: auto;
        width: 100%;
      }
      
      .selected-users-list, .existing-users-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        width: 100%;
        max-width: 100%;
        
        .user-tag {
          margin-bottom: 6px;
          max-width: calc(100% - 12px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 12px;
        }
      }
    }
  }
}

.fixed-height-container {
  flex: 1;
  overflow-y: auto !important;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding: 10px 20px;
  gap: 10px;
  border-top: 1px solid #ebeef5;
}

.fixed-height-dialog {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>