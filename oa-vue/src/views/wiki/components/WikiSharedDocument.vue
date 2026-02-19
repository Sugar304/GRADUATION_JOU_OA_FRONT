<template>
  <div class="container" v-loading="loading">
    <div class="layout-container">
      <div class="sidebar">
        <div class="sidebar-header">
          <div class="type-info">当前分组：{{ selectedGroupName }}</div>
        </div>

        <el-button
            value="team"
            :class="{'group-button': true, 'active': selectedGroup === undefined }"
            @click="groupChange(undefined)"
            style="padding-left: 12px"
        >全部
        </el-button>


<!--        <el-button-->
<!--            v-for="item in groupOptions"-->
<!--            :key="item.groupName"-->

<!--            @click="groupChange(item.groupName)"-->
<!--            :class="{'group-button': true, 'active': selectedGroup === item.groupName }"-->
<!--            style="padding-left: 12px"-->
<!--        >{{ item.groupName }}-->
<!--        </el-button>-->

        <!-- 添加滚动容器包裹所有分组按钮 -->
<!--        {{groupOptions}}-->
        <div class="group-scroll-container">
<!--          {{nodekey}}-->
          <el-tree
              node-key="groupId"
              :data="groupOptions"
              :props="defaultProps"
              @node-click="handleNodeClick"
              :default-expanded-keys="nodekey"
              @node-expand="handleNodeExpand"
              @node-collapse="handleNodeCollapse"
              class="custom-tree"
              :indent="10"
          >
            <!-- 自定义节点内容 -->
            <template #default="{ node, data }">
              <div class="custom-tree-node">
                <!-- 节点文本 -->
                <span class="node-label" >{{ node.label }}</span>

                <!-- 操作按钮容器 -->
                <span class="node-actions">
      <el-dropdown
          trigger="hover"
          placement="bottom-end"
          :teleported="true"

      >
                <!-- 扩大点击区域的包裹层 -->
        <span class="action-trigger" >
          <el-icon ><MoreFilled /></el-icon>
        </span>

        <!-- 下拉菜单 -->
        <template #dropdown>
          <el-dropdown-menu class="action-menu">
            <!--            {{data.superId}}-->
            <el-dropdown-item  v-if="data.superId!=null " @click="handleAddTong(data)">
              <el-icon><FolderAdd /></el-icon>
              添加同级目录
            </el-dropdown-item>
            <el-dropdown-item @click="handleAdd(data)">
              <el-icon><FolderAdd /></el-icon>
              添加子目录
            </el-dropdown-item>
            <el-dropdown-item @click="handleEdit(data)">
              <el-icon><Edit /></el-icon>
              编辑目录
            </el-dropdown-item>
            <el-dropdown-item @click="handleDelete(data)">
              <el-icon><Delete /></el-icon>
              删除目录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
                </el-dropdown>
    </span>
              </div>
            </template>


          </el-tree>
        </div>

      </div>

      <div class="main-content">
        <div class="action-bar">
          <div class="left-section">
            <div class="count-info">文档总数：{{ pageInfo.totalCount }}</div>
            <el-input
                v-model="linkName"
                placeholder="搜索文档"
                class="search-input"
                @keyup.enter="getData"
            >
              <template #prefix>
                <el-icon>
                  <Search/>
                </el-icon>
              </template>
            </el-input>

            <el-select
                v-model="userIds"
                multiple
                clearable
                filterable
                collapse-tags
                collapse-tags-tooltip
                @change="getData"
                placeholder="搜索创建者"
                style="width: 240px"
            >
              <el-option
                  v-for="item in userOptions"
                  :key="item.userId"
                  :label="`${item.realName}(${item.username})`"
                  :value="item.userId"
              />
            </el-select>
          </div>
          <div>
            <el-button type="primary" @click="dialogVisibleOfGenGroup=true">创建库</el-button>
            <el-button type="danger" v-if="!showDelete" @click="deleteClick">删除文档</el-button>
            <el-button type="danger" v-if="showDelete" @click="deleteConfirm"
                       :disabled="selectedLists.length == 0">确认删除
            </el-button>
            <el-button type="info" v-if="showDelete" @click="deleteCancel">取消</el-button>
            <el-button type="success" @click="uploadClick">上传文档</el-button>
          </div>
        </div>

        <div class="content" :style="{ height: tableHeight }" ref="contentRef" >
          <el-table
              ref="tableRef"
              fit
              :height="tableHeight"
              :data="pageInfo.list"
              style="width: 100%"
              table-layout="fixed"
              element-loading-text="拼命加载中"
              border
              highlight-current-row
              :stripe="true"
              @selection-change="handleSelectionChange"
              :scrollbar-always-on="true" :cell-border="true"
          >
            <el-table-column
                v-if="showDelete"
                align="center"
                type="selection"
                width="50"
            >
            </el-table-column>
            <el-table-column label="文档标题" align="center">
              <template #default="scope">
                <div class="doc-title-container">
                  <el-link
                      :href="scope.row.linkUrl"
                      target="_blank"
                      type="success"
                      class="doc-link"
                  >
                    <span class="doc-link-text">{{ scope.row.linkName }}</span>
                  </el-link>
                </div>
              </template>
            </el-table-column>

            <el-table-column label="分组名称" align="center" prop="groupName">
              <template #default="scope">
                <span>{{ scope.row.groupName }}</span>
              </template>
            </el-table-column>
            <el-table-column label="tag标签" align="center" prop="tags">
              <template #default="scope">
                <div class="tags-container">
                  <el-tag
                      v-for="(tag, index) in scope.row.tags"
                      :key="index"
                      class="tag-item"
                  >
                    {{ tag }}
                  </el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="创建时间" align="center" prop="createTime">
              <template v-slot:default="scope">
                <span>{{
                    CommonUtil.formatUTCDateString(scope.row.createdTime).slice(0, -9)
                  }}</span>
              </template>
            </el-table-column>
            <el-table-column label="创建用户" align="center" prop="createUser">
              <template v-slot:default="scope">
                <span>{{
                    scope.row.createdUserDisplay
                  }}</span>
              </template>
            </el-table-column>

            <el-table-column label="备注" align="center" prop="remark">
              <template #default="scope">
                <span> {{scope.row.remark}}</span>
              </template>

            </el-table-column>
            <el-table-column align="center" label="操作" width="200" fixed="right">
              <template #default="scope">

                <el-button size="small" @click="editDocument(scope.row.linkId)" type="warning">
                  修改
                </el-button>

              </template>
            </el-table-column>

          </el-table>



          <el-dialog
              v-model="isShowInfo"
              style="width: 50%;"
              destroy-on-close
              :close-on-click-modal=false
              :before-close="closeDailog"
          >
            <el-col style="width: 100%">
              <CustomTitle title="详情修改"/>
              <el-row style="justify-content: end">
                <div v-if="!isEdit">
                  <el-button
                      type="primary"
                      plain
                      @click="editInfo()"
                  >点击编辑
                  </el-button>
                </div>
                <div v-else>
                  <el-button
                      type="warning"
                      plain
                      @click="exitEdit()"
                  >退出编辑
                  </el-button>
                  <el-button
                      v-if="isEdit"
                      type="success"
                      plain
                      @click="updateDocument()"
                  >提交修改
                  </el-button>
                </div>
              </el-row>
              <el-form
                  ref="formRef"
                  :model="documentInfo"
                  :rules="formRules"
                  label-width="150px"
                  style="display: flex; flex-wrap: wrap; justify-content: space-around; margin-top: 15px "
              >
                <el-form-item
                    label="文档名称"
                    prop="linkName"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.linkName"
                      style="width: 200px"
                      :disabled="!enable"
                  ></el-input>
                </el-form-item>

                <el-form-item
                    label="文档分组"
                    prop="groupId"
                    style="width: 50%;"
                >
<!--                  {{documentInfo}}-->
<!--                  {{groupOptions}}-->
                  <el-tree-select
                      v-model="documentInfo.groupId"
                      :data="groupOptions"
                      :props="defaultProps"
                      check-strictly
                      :render-after-expand="false"
                      filterable
                      style="width: 250px"
                      placeholder="请选择文档分组"
                      :disabled="!enable"
                  />
<!--                  <el-select-->
<!--                      v-model="documentInfo.groupName"-->
<!--                      style="width: 200px"-->
<!--                      placeholder="请选择文档分组"-->
<!--                      clearable-->
<!--                      :disabled="!enable"-->
<!--                      allow-create-->
<!--                      filterable-->
<!--                  >-->
<!--                    <el-option-->
<!--                        v-for="item in groupOptions"-->
<!--                        :key="item.groupName"-->
<!--                        :label="item.groupName"-->
<!--                        :value="item.groupName"-->
<!--                    >-->
<!--                    </el-option>-->
<!--                  </el-select>-->
                </el-form-item>


                <el-form-item
                    label="文档备注"
                    prop="remark"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.remark"
                      type="textarea"
                      :disabled="!enable"
                      style="width: 200px"
                  ></el-input>
                </el-form-item>


                <el-form-item
                    label="文档链接"
                    prop="linkUrl"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.linkUrl"
                      style="width: 200px"
                      :disabled="!enable"

                  ></el-input>
                </el-form-item>


              </el-form>
            </el-col>
          </el-dialog>
        </div>

        <el-row style="width: 100%; display: flex; justify-content: end">
          <el-row class="pagination-container">
            <el-pagination
               :current-page="form.page"
               :page-size="form.limit"
                :page-sizes="pageSizes"
                :total="pageInfo.totalCount"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                layout="total, sizes, prev, pager, next"

            />
          </el-row>
        </el-row>
      </div>
    </div>

    <!--  上传wiki弹窗-->
    <el-dialog
        v-model="dialogVisible"
        style="display: flex; flex-direction: column;justify-content: center; align-items: center; width: 35%"
        :destroy-on-close=true
        custom-class="addDialog"
        title="上传wiki"
    >
      <WikiAddShared @close="closeDialog()" />
    </el-dialog>


    <!--  上传分组弹窗-->
    <el-dialog
        v-model="dialogVisibleOfAddGroup"
        title="新增目录"
        @close="resetForm"
        center
        style="width: 400px"
    >
<!--      {{ formData }}-->
      <el-form :inline="true"
               :model="formData"

               label-width="150px"
               style=" flex-wrap: wrap; justify-content: space-around;">
        <el-form-item label="父级目录："
                      style="margin: 5px 0 0 -30px; width: 100%">
    <span class="parent-group-name"
          style="font-weight: 500;
                 color: var(--el-text-color-regular);
                ">
      {{ formData.node.groupName || '根目录' }}
    </span>
        </el-form-item>

        <el-form-item prop="groupName" label="子目录：" style="margin: 5px 0 0 -30px">
          <el-input v-model="formData.groupName" placeholder="请输入子目录名称" clearable/>
        </el-form-item>
      </el-form>

      <template #footer>
  <span class="dialog-footer" style="display: flex; gap: 150px; justify-content: center">
    <el-button @click="dialogVisibleOfAddGroup = false">取消</el-button>
    <el-button type="primary" @click="saveZiGroup">确定</el-button>
  </span>
      </template>
    </el-dialog>


    <!--  上传同级分组弹窗-->
    <el-dialog
        v-model="dialogVisibleOfAddTongGroup"
        title="新增目录"
        @close="resetForm"
        center
        style="width: 400px"
    >
<!--      {{ formData }}-->
      <el-form :inline="true"
               :model="formData"

               label-width="150px"
               style=" flex-wrap: wrap; justify-content: space-around;">
        <el-form-item label="同级目录："
                      style="margin: 5px 0 0 -30px; width: 100%">
    <span class="parent-group-name"
          style="font-weight: 500;
                 color: var(--el-text-color-regular);
                 ">
      {{ formData.node.groupName }}
    </span>
        </el-form-item>

        <el-form-item prop="groupName" label="同级目录：" style="margin: 5px 0 0 -30px">
          <el-input v-model="formData.groupName" placeholder="请输入同级目录名称" clearable/>
        </el-form-item>
      </el-form>

      <template #footer>
  <span class="dialog-footer" style="display: flex; gap: 150px; justify-content: center">
    <el-button @click="dialogVisibleOfAddTongGroup = false">取消</el-button>
    <el-button type="primary" @click="saveTongGroup">确定</el-button>
  </span>
      </template>
    </el-dialog>


    <!--  编辑分组弹窗-->
    <el-dialog
        v-model="dialogVisibleOfEditGroup"
        title="编辑目录"
        @close="resetForm"
        center
        style="width: 400px"
    >
<!--      {{ formData }}-->
      <el-form>
        <el-form-item prop="groupName" label="目录名称" style="margin: 5px 0 0 0px">
          <el-input v-model="formData.groupName" placeholder="请输入修改后的名称" clearable/>
        </el-form-item>
      </el-form>

      <template #footer>
  <span class="dialog-footer" style="display: flex; gap: 150px; justify-content: center">
    <el-button @click="dialogVisibleOfEditGroup = false">取消</el-button>
    <el-button type="primary" @click="editOfGroup">确定</el-button>
  </span>
      </template>
    </el-dialog>



    <!--  上传根目录弹窗-->
    <el-dialog
        v-model="dialogVisibleOfGenGroup"
        title="新增根目录"
        @close="resetForm"
        @open="resetForm"
        center
        style="width: 400px"
    >
      <!--      {{addFormRef}}-->
<!--      {{formData}}-->
      <el-form :inline="true"
               :model="formData"
               ref="addFormRef"
               :rules="rules"
               label-width="150px"
               style=" flex-wrap: wrap; justify-content: space-around;" >
        <el-form-item prop="groupName" label="根目录名称"  style="margin: 5px 0 0 -30px">
          <el-input  v-model="formData.groupName" placeholder="请输入根目录名称" clearable />
        </el-form-item>
      </el-form>

      <template #footer>
  <span class="dialog-footer" style="display: flex; gap: 150px; justify-content: center">
    <el-button @click="dialogVisibleOfGenGroup = false">取消</el-button>
    <el-button type="primary" @click="saveGenGroup">确定</el-button>
  </span>
      </template>
    </el-dialog>

  </div>
</template>

<script setup lang="ts">
import {
  ElMessage, ElMessageBox,
  type FormInstance,
  type FormRules,
  type UploadInstance,

} from "element-plus";
import {computed, onMounted, reactive, ref, watch, nextTick, onUnmounted} from "vue";

import CommonUtil from "@/utils/CommonUtil";
import { Search} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import DocumentEntity from "@/model/entity/DocumentEntity";
import {
  resourceLinkInfo,
  resourceLinkUpdate,
  resourceLinkCreators,
  resourceLinkDelete,
  resourceLinkList,
  addZiGroup,
  editGroup,
  deleteGroup,
  addGenGroup,
  groups,
  getGroups
} from "@/api/ResourceLinkApi"
import WikiAddShared from "@/views/wiki/components/WikiAddShared.vue";

//添加根目录
let dialogVisibleOfGenGroup=ref(false)
const saveGenGroup=()=>{
  addGenGroup(formData.value.groupName).then((res) => {
    if (res.code === 200) {
      ElMessage.success('添加成功');
      resetForm()
      dialogVisibleOfGenGroup.value=false
      getData();
    }
  })
  console.log("saveGenGroup")
}


//添加同级目录
let dialogVisibleOfAddTongGroup=ref(false)
// 操作方法示例
const handleAddTong = (nodeData) => {
  console.log('添加同级目录', nodeData)
  // 这里添加目录逻辑
  formData.value.node=nodeData
  dialogVisibleOfAddTongGroup.value=true

}

const saveTongGroup=()=>{
  addZiGroup(formData.value.groupName,formData.value.node.superId).then((res) => {
    if (res.code === 200) {
      ElMessage.success('添加成功');
      resetForm()
      dialogVisibleOfAddTongGroup.value=false
      getData();
    }
  })
  console.log("saveTongGroup")
}


//删除目录
const handleDelete = (nodeData) => {
  console.log('删除目录', nodeData)
  // 这里删除目录逻辑
  ElMessageBox.confirm('确认删除该分组吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    deleteGroup(nodeData.groupId).then((res) => {
      if (res.code === 200) {
        ElMessage.success('删除成功');
        selectedGroup.value=""
        getDataOfNoChange();
      }
    })


  }).catch(() => {
    ElMessage.info('已取消删除');
  });
}


//修改目录
let dialogVisibleOfEditGroup=ref(false)

const handleEdit = (nodeData) => {
  console.log('编辑目录', nodeData)
  // 这里编辑目录逻辑

  formData.value.groupName=nodeData.groupName
  formData.value.node=nodeData

  dialogVisibleOfEditGroup.value=true

}

const editOfGroup=()=>{

  if(formData.value.groupName==formData.value.node.groupName){
    ElMessage.info('请修改名称');
    return;
  }

  editGroup(formData.value.groupName,formData.value.node.groupId).then((res) => {
    if (res.code === 200) {
      selectedGroupName.value=formData.value.groupName
      ElMessage.success('修改成功');
      resetForm()
      dialogVisibleOfEditGroup.value=false
      getData();

    }
  })
  console.log("editOfGroup")
}




//添加子目录
let dialogVisibleOfAddGroup=ref(false)
let node=ref()
// 操作方法示例
const handleAdd = (nodeData) => {
  console.log('添加目录', nodeData)
  // 这里添加目录逻辑
  formData.value.node=nodeData
  dialogVisibleOfAddGroup.value=true

}

let formData=ref({
  groupName:'',
  node:''
})
// 重置表单
const resetForm = () => {
  formData.value.groupName=''
  formData.value.node=''

  console.log("resetForm")

}

const saveZiGroup=()=>{
  addZiGroup(formData.value.groupName,formData.value.node.groupId).then((res) => {
    if (res.code === 200) {
      ElMessage.success('添加成功');
      resetForm()
      dialogVisibleOfAddGroup.value=false
      getData();
    }
  })
  console.log("saveZiGroup")
}





//tree结构数据绑定展示
interface Tree {
  label: string
  children?: Tree[]
}

const handleNodeClick = (node:any) => {
  console.log(node.groupId)

  // groupChange(node.groupId)
  groupChange(node.groupId)

  selectedGroupName.value=node.groupName
}

// let data=ref([])
// const data: Tree[] = [
//
// ]

let nodekey=ref<string[]>([])
const handleNodeExpand=(nodeData:any , node:any, component:any)=> {
  console.log('节点展开:', nodeData.groupId);

  // 添加前检查是否存在
  if (!nodekey.value.includes( nodeData.groupId)) {
    nodekey.value.push( nodeData.groupId);
  }
}

const handleNodeCollapse=(nodeData:any, node:any, component:any) =>{
  console.log('节点折叠:', nodeData.groupId);

  const targetIndex = nodekey.value.findIndex(id => id === nodeData.groupId);
  if (targetIndex > -1) {
    nodekey.value.splice(targetIndex, 1);
  }
}


const defaultProps = {
  children: 'children',
  value: 'groupId',
  label: 'groupName',
}






const loading = ref(false)

const props = defineProps<{
  activeTab: string,
}>()

const dialogVisible = ref<boolean>(false)

const showDelete = ref<boolean>(false)

const selectedLists = ref<any[]>([])

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageSizes = ref([
  10, 20, 30, 40, 50
])

interface DocumentItem {

  createdTime: string;
  updateTime: string;
  linkName: string;
  linkUrl: string;
  updateUser: string;

  groupName: string;
  tags: string
}

const pageInfo = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: DocumentItem[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: []
});

const documentInfo = ref<DocumentEntity>(
    {
      linkId: '',
      linkName: '',
      linkUrl: '',
      remark: '',
      groupId: '',
      updateTime: new Date,
      updateUser: {
        userId: '',
        username: '',
        realName: '',
      },
      createdTime: new Date,
    }
)


const tableHeight = ref('auto');
const tableContainerRef = ref(null);
const tableRef = ref(null);
const contentRef = ref<any | null>()
const linkName = ref('')

const userIds = ref<(string | undefined)[]>([])


const userOptions = ref({
  realName:'',
  userId:'',
  username:'',
})
const formRef = ref<FormInstance | null>(null);

const formRules = ref<FormRules<string>>({
  'linkName': [{required: true, message: "请输入文档名称", trigger: "blur"}],
  'groupName': [{required: true, message: "请选择文档分组", trigger: "blur"}],
});

const groupOptions = ref([])

const isShowInfo = ref<boolean>(false)

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const uploadRef = ref<UploadInstance>()

const saveAble = ref<boolean>(false)

const selectedGroup = ref<string | undefined>(undefined); // 用于跟踪选中的 lob

const deleteClick = () => {
  showDelete.value = true
}


const deleteConfirm = () => {

  ElMessageBox.confirm('此操作将永久删除该数据，是否继续？', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    resourceLinkDelete(selectedLists.value).then(
        res=>{
          ElMessage.success("文档删除成功!")
          getDataOfNoGroups()
        }
    )
  }).catch(() => {
  })
}



const deleteCancel = () => {
  showDelete.value = false
}
const handleSelectionChange = (items: any) => {
  console.log(items)
  selectedLists.value = items.map((item: any) => item.linkId)
}

let selectedGroupName=ref('全部')
// const selectedGroupName = computed(() => {
//   if (selectedGroup.value === undefined) {
//     return '全部'
//   }
//   const group = groupOptions.value.find(item => item.groupName === selectedGroup.value)
//   return group ? group.groupName : '全部'
// })

const uploadClick = () => {
  dialogVisible.value = true;
}

// 存储
const allDocuments = ref<DocumentItem[]>([]);


const tags = ref<string[]>([])
const activeTags = ref<string[]>([])
const currentTagId = ref<string>('')
const showAll = ref(true)


// function toggleTag(tag){
//   showAll.value = false
//   const index = activeTags.value.indexOf(tag);
//   if (index >= 0) {
//     // 如果标签已被激活，则取消激活
//     activeTags.value.splice(index, 1);
//   } else {
//     // 否则激活该标签
//     activeTags.value.push(tag);
//   }
//   let temp = allDocuments.value;
//   console.log(temp)
//   if(activeTags.value.length >= 0){
//     temp = temp.filter(item =>{ return activeTags.value.some(tag => item.tags.includes(tag))})
//   }
//   console.log(temp)
//   // 更新分页信息
//   pageInfo.totalCount = temp.length;
//   pageInfo.currPage = 1;
//   form.page = 1;
//   pageInfo.list = temp.slice(0, form.limit);
//   }
// function  getAll(){
//   showAll.value = true
//   activeTags.value = []
//   getData()
// }


const getData = async () => {
  form.extra = [];

  if (linkName.value && linkName.value != '') {
    form.extra.push({
      type: 'like',
      field: "linkName",
      value: linkName.value
    });
  }
  if (userIds.value && userIds.value.length) {
    form.extra.push({
      type: 'in',
      field: "createdUser",
      value: userIds.value
    });
  }
  if (selectedGroup.value) {
    form.extra.push({
      type: 'in',
      field: "groupId",
      value: selectedGroup.value
    });
  }

  // 获取分组信息
  // groups().then(res => {
  //   groupOptions.value = res.groups;
  // });

  getGroups([]).then(res => {
    groupOptions.value = res.tree;
  });

  // 获取文档列表
  resourceLinkList(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      nextTick(() => {
        console.log('开始恢复滚动位置');
          // 4. 恢复滚动位置
          restoreScrollPosition();
          // 5. 关闭加载状态
          loading.value = false;

      });
    }

  });

  // 获取创建者列表
  resourceLinkCreators().then(res => {
    if (res.code == 200) {
      userOptions.value = res.creators;
    }
  });

};
const getDataOfNoGroups = async () => {
  form.extra = [];

  if (linkName.value && linkName.value != '') {
    form.extra.push({
      type: 'like',
      field: "linkName",
      value: linkName.value
    });
  }
  if (userIds.value && userIds.value.length) {
    form.extra.push({
      type: 'in',
      field: "createdUser",
      value: userIds.value
    });
  }
  if (selectedGroup.value) {
    form.extra.push({
      type: 'in',
      field: "groupId",
      value: selectedGroup.value
    });
  }

  // 获取分组信息


  // getGroups([]).then(res => {
  //   groupOptions.value = res.tree;
  // });

  // 获取文档列表
  resourceLinkList(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      nextTick(() => {
        console.log('开始恢复滚动位置');
        // 4. 恢复滚动位置
        restoreScrollPosition();
        // 5. 关闭加载状态
        loading.value = false;

      });
    }

  });

  // 获取创建者列表
  resourceLinkCreators().then(res => {
    if (res.code == 200) {
      userOptions.value = res.creators;
    }
  });

};



const getDataOfNoChange = async () => {
  form.extra = [];

  if (linkName.value && linkName.value != '') {
    form.extra.push({
      type: 'like',
      field: "linkName",
      value: linkName.value
    });
  }
  if (userIds.value && userIds.value.length) {
    form.extra.push({
      type: 'in',
      field: "createdUser",
      value: userIds.value
    });
  }
  if (selectedGroup.value) {
    form.extra.push({
      type: 'in',
      field: "groupId",
      value: selectedGroup.value
    });
  }

  // 获取分组信息
  // groups().then(res => {
  //   groupOptions.value = res.groups;
  // });

  getGroups([]).then(res => {
    groupOptions.value = res.tree;
  });

  // 获取文档列表
  resourceLinkList(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      nextTick(() => {
        console.log('开始恢复滚动位置');
        // 4. 恢复滚动位置
        restoreScrollPosition();
        // 5. 关闭加载状态
        loading.value = false;

      });
    }

  });

  // 获取创建者列表
  resourceLinkCreators().then(res => {
    if (res.code == 200) {
      userOptions.value = res.creators;
    }
  });

  selectedGroupName.value='全部'

};

function handleCurrentChange(val: number) {
  saveScrollPosition()
  if (typeof val !== 'number' || isNaN(val) || val < 1) {
    console.error('无效的页码:', val);
    val = 1; // 重置为第一页
    getData()
    return
  }
  form.page = val
  getData()

}

function handleSizeChange(val: number) {
  saveScrollPosition()
  form.limit = val
  form.page = 1
  getData()

}

//切换分组
function groupChange(groupId: string | undefined) {
  saveScrollPosition()
  selectedGroup.value = groupId
  //getData()
  form.extra = [];
  if (selectedGroup.value) {
    form.extra.push({
      type: 'in',
      field: "groupId",
      value: selectedGroup.value
    });
  }
  resourceLinkList(form).then((res) => {
    if (res.code == 200) {
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.totalPage = res.page.totalPage;
      pageInfo.currPage = res.page.currPage;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
      nextTick(() => {
        console.log('开始恢复滚动位置');
        // 4. 恢复滚动位置
        restoreScrollPosition();
        // 5. 关闭加载状态
        loading.value = false;

      });
    }

  });

  if (groupId === undefined) {
    selectedGroupName.value= "全部"
  }
}

function closeDailog() {
  isEdit.value = false;
  enable.value = false;
  isShowInfo.value = false;

}

function editInfo() {
  isEdit.value = true;
  enable.value = true;
}

function exitEdit() {
  if (!enable.value) {
    // 获取权限
    dialogVisible.value = !dialogVisible.value;
  }
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = false;
    enable.value = false;

    editDocument(documentInfo.value.linkId);
  })
}


async function updateDocument() {
  const valid = await formRef.value?.validate();
  if (valid)
  {
    let addForm = {
      linkId:documentInfo.value.linkId,
      linkName: documentInfo.value.linkName,
      remark: documentInfo.value.remark,
      linkUrl: documentInfo.value.linkUrl,
      groupId: documentInfo.value.groupId

    }

    resourceLinkUpdate(addForm).then((res) => {
      if (res.code == 200) {
        console.log(res)
        console.log('99')
        isShowInfo.value = false
        editDocument(documentInfo.value.linkId);
        getDataOfNoGroups()
        ElMessage.success("更新文档成功！")
        isShowInfo.value = false
        loading.value = false
        saveAble.value = false
        enable.value = false;
        isEdit.value = false;
        dialogVisible.value = false
      } else {
        ElMessage.error('更新文档失败')
        isShowInfo.value = false
      }

    }).then(res => {
      isShowInfo.value = false
    })
  }
  else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;
  }

}

async function editDocument(linkId: any) {

  if (linkId) {
    resourceLinkInfo(linkId).then((res) => {

      if (res.code === 200) {
        documentInfo.value = res.link;
        console.log(documentInfo.value)

      }

    })
    isShowInfo.value = true;
  }

}



function closeDialog() {
  dialogVisible.value = false;
  console.log("closeDialog")
  getDataOfNoGroups();
}


watch(() => props.activeTab, async() => {
  if (props.activeTab == 'shareddocument') {
    await getData();
    // 数据加载完成后，重新计算表格高度
  }
})





const calculateTableHeight = () => {

  nextTick(() => {
    const windowHeight = window.innerHeight;
    tableHeight.value = windowHeight - 240;
  });
};

// 在组件顶部添加
const scrollPositions = ref<Record<string, number>>({});
const isScrolling = ref(false);
const isRestoring = ref(false);
let scrollTimer: ReturnType<typeof setTimeout> | null = null;

// 保存滚动位置的方法
const saveScrollPosition = () => {
  if (!tableRef.value) return;
  if (isRestoring.value) return;
  const scrollBody = tableRef.value.$el.querySelector('.el-scrollbar__wrap');
  if (scrollBody) {
    // 生成当前页面的唯一标识符 (分组ID + 页码)
    const pageKey = `${selectedGroup.value || 'all'}-${form.page}`;
    scrollPositions.value[pageKey] = scrollBody.scrollTop;
    console.log(`保存滚动位置: ${pageKey} = ${scrollBody.scrollTop}`,'111');
    localStorage.setItem('wiki-scroll-' + pageKey, scrollBody.scrollTop);
    // 标记正在滚动状态
    isScrolling.value = true;

    // 清除之前的定时器
    if (scrollTimer) clearTimeout(scrollTimer);

    // 设置滚动结束检测
    scrollTimer = setTimeout(() => {
      isScrolling.value = false;
    }, 100);
  }
};

// 恢复滚动位置的方法
const restoreScrollPosition = () => {
  loading.value = true
  if (isScrolling.value) return; // 如果正在滚动，不恢复位置
  isRestoring.value = true
  nextTick(() => {
    if (!tableRef.value) {
      isRestoring.value = false;
      return;
    }

    const scrollBody = tableRef.value.$el.querySelector('.el-scrollbar__wrap');
    if (scrollBody) {
      const pageKey = `${selectedGroup.value || 'all'}-${form.page}`;
      let position = scrollPositions.value[pageKey];
      // if (position === undefined) {
        position = Number(localStorage.getItem('wiki-scroll-' + pageKey) || 0);
      // }

      // 使用requestAnimationFrame确保在渲染后执行
      requestAnimationFrame(() => {
        scrollBody.scrollTop = position;
        console.log(`恢复滚动位置: ${pageKey} = ${position}`);

        // 恢复完成后标记
        setTimeout(() => {
          isRestoring.value = false;
          loading.value = false
        }, 100);
      });
    } else {
      isRestoring.value = false;
    }
  });
}




// 在分页变化时恢复滚动位置

watch([() => form.page, () => selectedGroup.value,() => pageInfo.list], () => {
  console.log('保存滚动位置:', scrollPositions.value);
  restoreScrollPosition(); // 确保恢复位置
});

// 监听数据变化和窗口大小变化
watch(() => pageInfo.list,()=>{calculateTableHeight()} );

onMounted(() => {
  // console.log('contentRef:', contentRef.value,contentRef.value.getBoundingClientRect());  // 检查 contentRef 是否有效
  calculateTableHeight();
  getData()
  nextTick(() => {
    saveScrollPosition();  // 数据加载后保存滚动位置
    restoreScrollPosition();  // 数据加载后恢复滚动位置
  });

  window.addEventListener('resize', calculateTableHeight);
  if (tableRef.value) {
    const scrollBody = tableRef.value.$el.querySelector('.el-scrollbar__wrap');
    if (scrollBody) {
      scrollBody.addEventListener('scroll', saveScrollPosition);
    }
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', calculateTableHeight);
  if (tableRef.value) {
    const scrollBody = tableRef.value.$el.querySelector('.el-scrollbar__wrap');
    if (scrollBody) {
      scrollBody.removeEventListener('scroll', saveScrollPosition);
    }
  }

  if (scrollTimer) clearTimeout(scrollTimer);
});
</script>

<style scoped lang="scss">

/* 调整树组件整体样式 */
.custom-tree {
  --node-height: 40px; /* 新增：定义节点高度变量 */
  --icon-size: 18px;   /* 新增：统一图标尺寸 */
}
/* 保持原有布局 */
.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  height: var(--node-height); /* 固定节点高度 */
  padding: 0 1px; /* 同步减少左右内边距 */
  justify-content: flex-start; /* 改为左对齐布局 */  /* 增加水平内边距 */
  margin: 4px 0;    /* 增加节点间距 */
  border-radius: 6px; /* 加大圆角 */
  min-width: 0; /* 修复flex布局溢出问题 */
}

/* 节点文本 */
/* 方案一：单行省略（推荐） */
.custom-tree-node > span:first-child {
  /* 保持您现有的其他样式 */
  max-width: 100px;  /* 修改为100px */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;  /* 确保省略号生效 */
}

.node-actions {
  opacity: 0;
  transition: opacity 0.2s;
  //margin-left: 8px; /* 增加操作区间隔 */
  gap: 12px; /* 增加按钮间距 */
  flex-shrink: 0; /* 防止操作按钮被挤压 */
  margin-left: auto;
}


/* 确保菜单层级 */
.action-menu {
  z-index: 9999 !important;
  margin-top: 4px !important; /* 避免贴边 */
  padding: 8px 0; /* 增加菜单内边距 */
}

.action-menu .el-dropdown-menu__item {
  padding: 10px 20px; /* 增大菜单项尺寸 */
  font-size: 14px;
}

/* 调整树形结构缩进 */
.el-tree {
  --el-tree-node-content-height: var(--node-height); /* 同步节点高度 */
  --el-tree-indent: 24px; /* 增加子节点缩进 */
}

/* 图标样式优化 */
.el-icon {
  font-size: var(--icon-size) !important;
  vertical-align: middle;
}

/* 悬停效果增强 */
.custom-tree-node:hover {
  //background: var(--el-fill-color-extra-light);
  //box-shadow: var(--el-box-shadow-light);
}

.sidebar {
  display: flex;
  flex-direction: column;
  height: 722px; /* 确保侧边栏占满父容器高度 */
}

.group-scroll-container {
  overflow-y: auto; /* 关键属性：启用垂直滚动 */
  flex: 1; /* 占据剩余空间 */
  max-height: 565px; /* 限制最大高度 */
}

/* 可选：美化滚动条（针对Webkit浏览器） */
.group-scroll-container::-webkit-scrollbar {
  width: 6px;
}
.group-scroll-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}
.group-item {
  position: relative;  /* 为绝对定位子元素提供锚点 */
  display: flex;
  align-items: center;
}

/* tree关键样式优化 */
.action-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px; /* 扩大点击区域 */
  font-size: var(--icon-size); /* 统一图标大小 */
  margin: -3px; /* 抵消父容器padding */
  border-radius: 4px;
  transition: background-color 0.2s;
}

.action-trigger:hover {
  background-color: var(--el-fill-color-light);
}

/* 调整展开图标与文字间距 */
.el-tree-node__expand-icon {
  margin-right: -100px !important; /* 缩小图标右侧间距 */
  position: relative;
  left: -2px; /* 微调图标位置 */
}

/* 优化节点内容布局 */
.el-tree-node__content {
  height: var(--node-height);
  padding-left: -100px !important; /* 减少左侧内边距 */
}

.el-tree-node__content:hover .node-actions {
  opacity: 1;
}












.container::-webkit-scrollbar {
  display: none;
}
.container {
  width: 100%;
  display: flex;
  flex-direction: column;

  .layout-container {
    display: flex;
    width: 100%;
    //height: 600px;
    gap: 20px;
    overflow: hidden;
    //height: calc(100vh - 170px); /* 减去导航栏高度 */
    //overscroll-behavior: contain;
  }

  .sidebar {
    width: 200px;
    padding: 20px;
    border-right: 1px solid #dcdfe6;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: #fff;
    //overflow-y: auto; /* 保持侧边栏可滚动 */


    .sidebar-header {
      padding: 0 12px 0px 12px;
      border-bottom: 1px solid #ebeef5;
      margin-bottom: 8px;

      .type-info {
        font-size: 14px;
        color: #606266;
        margin-bottom: 8px;
        line-height: 1.5; /* 行高 */
        height: calc(1.5em * 2); /* 两行高度（行高 × 2） */
        overflow: hidden; /* 超出隐藏 */
        text-overflow: ellipsis; /* 超出显示省略号 */
        display: -webkit-box;
        -webkit-line-clamp: 2; /* 限制两行 */
        -webkit-box-orient: vertical;
        white-space: normal; /* 允许换行 */
        word-break: break-all; /* 长单词或URL换行 */
      }


      .count-info {
        font-size: 14px;
        color: #909399;
      }
    }

    .group-button {
      text-align: left;
      width: 100%;
      height: 40px;
      padding: 0 12px !important;
      justify-content: flex-start !important;
      border: none !important;
      border-radius: 0 !important;
      background-color: transparent !important;

      &:hover {
        background-color: #f5f7fa !important;
      }

      &.active {
        background-color: #e6f2ff !important;
        color: #409eff !important;
        border-left: 2px solid #409eff !important;
      }

      &:deep(.el-button__content) {
        width: 100%;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        font-size: 14px;
      }
    }
  }

  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow: hidden;
    height: 100%;
    //height: 100vh;
    //height: auto;
    min-height: calc(100vh - 240px);
    position: relative;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE 10+ */

    //overflow: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE 10+ */

    /* Chrome, Safari, Edge */
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .main-content::-webkit-scrollbar {
    display: none;
  }
  .scrollable-content {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #fff;
    display: flex;
    flex-direction: column;

    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 3px;

      &:hover {
        background: #555;
      }
    }
  }

  .action-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px;

    .left-section {
      display: flex;
      align-items: center;
      gap: 16px;

      .count-info {
        font-size: 14px;
        color: #606266;
        white-space: nowrap;
      }

      .search-input {
        width: 240px;
        margin-left: 50px;
      }
    }
  }
  .tags-container {
    position: relative; /* 添加定位上下文 */
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    padding: 8px 0;
    overflow: hidden;
    max-height: 100px; /* 一行高度 (28px + padding) */
    transition: max-height 0.3s ease;
  }

  .tags-container.expanded {
    max-height: 20px; /* 展开时的高度 */
  }

  .tags-container.expanded .overflow-mask {
    display: none; /* 展开时隐藏遮罩 */
  }



  .toggle-btn:hover {
    background: #3c41ac;
    transform: translateY(-50%) scale(1.05);
  }

  .toggle-btn i {
    margin-right: 4px;
    transition: transform 0.3s ease;
  }

  /* 保持您原有的标签样式 */
  .tag-item {
    border-radius: 12px;
    padding: 0 12px;
    height: 28px;
    line-height: 26px;
    font-size: 13px;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .tag-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  /* 激活状态样式 */
  .tag-item.active {
    background: #4e54c8;
    color: white;
    font-weight: bold;
  }

  /* 隐藏水平滚动条的技巧 */
  .tag-scroll {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%; /* 确保容器宽度 */
    padding-right: 70px; /* 为按钮预留空间 */
  }


  .tag-item {
    border-radius: 12px;
    padding: 0 12px;
    height: 28px;
    line-height: 26px;
    font-size: 13px;
    transition: all 0.3s ease;
  }

  .tag-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .no-tags {
    color: #909399;
    font-size: 13px;
    font-style: italic;
  }
  .active {
    background-color: #409eff;
    color: #fff;
  }

  :deep(.el-dialog__body) {
    width: 100%;
    //display: flex;
    //flex-direction: row;
    //flex-wrap: wrap;
  }



  .el-divider {
    margin-top: 10px;
  }

  /* 在全局样式或组件样式中添加 */
  .doc-title-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }

  .doc-link {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }


  .doc-link-text {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
  }
  .pagination-container {
    width: 100%;
    z-index: 999;
    display: flex;
    flex-direction: row;
    justify-content: end;
  }



  .el-table {
    height: calc(100vh - 290px) !important;

    :deep(.el-table__row) {
      height: 64px; /* Adjust this value as needed */
    }
  }
  ::-webkit-scrollbar {
    display: none; /* 隐藏浏览器默认滚动条 */
  }
  .content {
    overflow-y: auto; /* 确保有垂直滚动条 */
    overflow-x: hidden; /* 隐藏水平滚动条 */
  }
}
</style>