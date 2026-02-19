<!--Setting-日报设置-->
<template>


  <h1>模块管理</h1> <br>
<!--  {{moduleList}}-->

  <el-button type="primary" @click="add()" style="float: left;"> + 新增模块</el-button> <br><br>


  <div >
    <!-- 表格 -->
    <el-table :data="moduleList" border style="width: 100%; " :header-cell-style="{ backgroundColor: '#f5f7fa', color: '#606266' }" >
      <el-table-column prop="moduleId" label="ID" width="250" align="center" />
      <el-table-column prop="moduleName" label="模块名称" width="250" align="center" />
      <el-table-column prop="moduleManager.realName" label="负责人" width="150" align="center">
      </el-table-column>
<!--      <el-table-column label="职位" width="180" align="center">-->
<!--        <template #default="scope">-->
<!--          <span v-if="scope.row.job == 1">班主任</span>-->
<!--          <span v-else-if="scope.row.job == 2">讲师</span>-->
<!--          <span v-else-if="scope.row.job == 3">咨询师</span>-->
<!--          <span v-else>其他</span>-->
<!--        </template>-->
<!--      </el-table-column>-->
      <el-table-column prop="brief" label="备注" width="500" align="center" />
      <el-table-column prop="status" label="状态" width="160" align="center">
        <template #default="scope">
          <el-tag :type="scope.row.status === 0 ? 'danger' : 'success'" size="default">
            {{ scope.row.status === 0 ? '废弃' : '正常' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="180" align="center">
        <template #default="scope">
          <div class="table-actions">
            <el-button
                size="small"
                type="primary"
                plain
                @click="handleEdit(scope.row.moduleId)"
            >
              <el-icon><Edit /></el-icon>
              <span>修改</span>
            </el-button>
            <el-button
                size="small"
                type="danger"
                plain
                @click="handleDelete(scope.row.moduleId)"
            >
              <el-icon><Delete /></el-icon>
              <span>删除</span>
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
  </div>


  <!-- 新增项目的对话框 -->
  <el-dialog v-model="showDialog" :title="formTitle" width="30%" @close="resetForm">
<!--    {{moudleForm}}-->


    <el-form :model="moudleForm" ref="moudleFormRef">
<!--      <el-form-item label="项目ID" prop="moduleId" label-width="80px">-->
<!--        <el-input v-model="moudleForm.moduleId" autocomplete="off"></el-input>-->
<!--      </el-form-item>-->

      <el-form-item label="模块名称" prop="moduleName" label-width="80px">
        <el-input v-model="moudleForm.moduleName" autocomplete="off"></el-input>
      </el-form-item>

<!--      <el-form-item label="负责人" prop="moduleManager" label-width="80px">-->
<!--        <el-input v-model="moudleForm.moduleManager" autocomplete="off"></el-input>-->
<!--      </el-form-item>-->
      <el-form-item label="负责人" prop="moduleManager" label-width="80px">
        <el-select
            v-model="moudleForm.moduleManager"
            placeholder="请选择负责人"
            filterable
            clearable
        >
          <el-option
              v-for="manager in managerList"
              :key="manager.userId"
              :label="manager.realName"
              :value="manager.userId"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="备注" prop="brief" label-width="80px">
        <el-input v-model="moudleForm.brief" autocomplete="off"></el-input>
      </el-form-item>

      <el-form-item label="状态"  prop="status" label-width="80px">
        <el-select v-model="moudleForm.status" placeholder="请选择模块状态" label-width="100px">
          <el-option label="废弃" value="0"></el-option>
          <el-option label="正常" value="1"></el-option>
        </el-select>
      </el-form-item>

    </el-form>


    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </span>
    </template>
  </el-dialog>




  <!-- 修改项目的对话框 -->
  <el-dialog v-model="showDialog2" :title="formTitle" width="30%" @close="resetForm">
<!--    {{moudleForm}}-->
<!--    &#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;-->
<!--    {{managerList}}-->


    <el-form :model="moudleForm" ref="moudleFormRef">
      <!--      <el-form-item label="项目ID" prop="moduleId" label-width="80px">-->
      <!--        <el-input v-model="moudleForm.moduleId" autocomplete="off"></el-input>-->
      <!--      </el-form-item>-->

      <el-form-item label="模块名称" prop="moduleName" label-width="80px">
        <el-input v-model="moudleForm.moduleName" autocomplete="off"></el-input>
      </el-form-item>

      <!--      <el-form-item label="负责人" prop="moduleManager" label-width="80px">-->
      <!--        <el-input v-model="moudleForm.moduleManager" autocomplete="off"></el-input>-->
      <!--      </el-form-item>-->
      <el-form-item label="负责人" prop="moduleManager" label-width="80px">
        <el-select
            v-model="moudleForm.moduleManager"
            placeholder="请选择负责人"
            filterable
            clearable
        >
<!--          &lt;!&ndash; 手动添加一个“空选项” &ndash;&gt;-->
<!--          <el-option-->
<!--              label="无负责人"-->
<!--              :value="null"  -->
<!--          />-->
          <el-option
              v-for="manager in managerList"
              :key="manager.userId"
              :label="manager.realName"
              :value="manager.userId"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="备注" prop="brief" label-width="80px">
        <el-input v-model="moudleForm.brief" autocomplete="off"></el-input>
      </el-form-item>

      <el-form-item label="状态" prop="status" label-width="80px">
        <el-select v-model="moudleForm.status" placeholder="请选择模块状态" style="width: 100%;">
          <el-option label="废弃" :value="0"></el-option>
          <el-option label="正常" :value="1"></el-option>
        </el-select>
      </el-form-item>

    </el-form>


    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog2 = false">取消</el-button>
        <el-button type="primary" @click="save2">确定</el-button>
      </span>
    </template>
  </el-dialog>



</template>

<script setup lang="ts">

import {getAllModuleList} from "@/api/ModuleApi";
import {saveModule} from "@/api/ModuleApi";
import {deleteModule} from "@/api/ModuleApi";
import {getModuleById} from "@/api/ModuleApi";
import {listManager} from "@/api/ProjectApi";
import {onMounted, ref, watch} from "vue";
import { ElMessage ,ElMessageBox } from 'element-plus';
import {listResponsibleUsers} from "@/api/AttendanceApi";
//项目列表
let moduleList = ref([])

// 对话框表单数据
const moudleForm = ref({
  moduleId: 'null',
  moduleName: '',
  moduleManager: '',
  brief: '',
  status: ''
})


 // 1. 定义类型
interface Manager {
  userId: string;
  username: string;
  realName: string;
}
//负责人列表
// 2. 初始化 ref 并指定泛型
const managerList = ref<Manager[]>([]);


//获取所有项目
function getListGrade() {
  getAllModuleList().then((res) => {
    if (res.code == 200) {
      // if(res.list.status!=0 && res.list.status!= -1){
      //   moduleList.value = res.list;
      //   console.log(moduleList.value)
      // }
      moduleList.value = res.list;
        console.log(moduleList.value)
    }
  })
};
//查询负责人列表
function getListManager() {
  // listManager({}).then((res) => {
  //   if (res.code == 200) {
  //     managerList.value = res.list;
  //   }
  // })
  listResponsibleUsers({}).then(res=>{
    if (res.code == 200) {
          managerList.value = res.list;
        }
  })
};


// 删除项目 - 根据ID删除部门
const handleDelete = (moduleId:number) => {

  console.log(`Delete item with ID ${moduleId}`);
  //删除部门时, 需要弹出一个确认框, 如果是确认, 则删除部门
  ElMessageBox.confirm('此操作将永久删除该模块, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(
      async () => {
    // 删除部门
        deleteModule(moduleId).then((res) => {
          if (res.code==200) {
            console.log(res.code)
            ElMessage.success('删除成功')
            getListGrade();
          }

        })
  })
};




// 新增项目对话框的状态
const showDialog = ref(false)
// 新增项目对话框的标题
const formTitle = ref('')
//新增项目
const add = () => {
  formTitle.value = '新增模块'
  showDialog.value = true
 // deptForm.value = {name: ''}
}

// 表单标签宽度
const formLabelWidth = ref('120px')
// 表单引用
const moudleFormRef = ref(null)

// 重置表单
const resetForm = () => {
  moudleFormRef.value.resetFields();

  if(pushBool.value==false){
    managerList.value.pop();
    pushBool.value=true
    console.log(pushBool.value)
  }
}
// 提交表单
const save = async () => {
  try {
    // 调用保存模块的API
    const response = await saveModule(moudleForm.value);

    // 根据响应结果处理
    if (response.code === 200) { // 假设成功时返回的code是200
      ElMessage.success('保存成功');
      showDialog.value = false; // 关闭对话框
      moudleForm.value= {
        moduleId: 'null',
        moduleName: '',
        moduleManager: '',
        brief: '',
        status: ''
      };
      // 这里可以添加其他成功后的逻辑，比如刷新列表等
      // emit('refresh'); // 如果有刷新列表的需求
      getListGrade();
    } else {
      ElMessage.error(response.msg || '保存失败');
    }
  } catch (error) {
    console.error('保存出错:', error);
    ElMessage.error('保存过程中出错');
  }
}


// 编辑项目 - 根据ID查询回显数据
// 项目对话框的状态
const showDialog2 = ref(false)
let pushBool=ref(true)
const handleEdit = (moduleId:number) => {
  console.log(`Edit item with ID ${moduleId}`);
  getModuleById(moduleId).then((res) => {
    if (res.code == 200) {
      moudleForm.value = res.module;
      console.log(moudleForm.value,'litt')
        // moudleForm.value.moduleManager = moudleForm.value.moduleManager.userId;

      // managerList.value.push({ "userId": "98668288090968065", "username": "000009142", "realName": "张三" });

      // const newUser = {
      //   "userId": "98668288090968064",
      //   "username": "000009142",
      //   "realName": "宋倩倩"
      // };

      const newUser = moudleForm.value.moduleManager
      console.log(newUser)
// 检查 userId 是否已存在
      const isExist = managerList.value.some(item => item.userId === newUser.userId);
      pushBool.value=isExist;
      console.log(pushBool.value);
      if (!isExist) {
        // managerList.value.push(newUser); // 不存在则添加
        moudleForm.value.moduleManager = moudleForm.value.moduleManager.userId;
        ElMessage.warning('该用户不存在，请重新选择负责人')

      } else {
        console.warn('该用户已存在，无需重复添加');
      }
      moudleForm.value.moduleManager = moudleForm.value.moduleManager.userId;
    }
  })

  formTitle.value = '修改模块'
  showDialog2.value = true
  // 在这里实现编辑功能


};
const save2 = async () => {
  try {
    // 调用保存模块的API
    const response = await saveModule(moudleForm.value);

    // 根据响应结果处理
    if (response.code === 200) { // 假设成功时返回的code是200
      ElMessage.success('保存成功');
      showDialog2.value = false; // 关闭对话框

      // 这里可以添加其他成功后的逻辑，比如刷新列表等
      // emit('refresh'); // 如果有刷新列表的需求
      getListGrade();
    } else {
      ElMessage.error(response.msg || '保存失败');
    }
  } catch (error) {
    console.error('保存出错:', error);
    ElMessage.error('保存过程中出错');
  }
}


onMounted(() => {
  getListGrade();
  getListManager();
});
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