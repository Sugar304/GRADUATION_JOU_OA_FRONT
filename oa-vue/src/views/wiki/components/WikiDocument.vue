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
<!--            :key="item.groupId"-->
<!--            @click="groupChange(item.groupId)"-->
<!--            :class="{'group-button': true, 'active': selectedGroup === item.groupId }"-->
<!--            style="padding-left: 12px"-->
<!--        >{{ item.groupName }}-->
<!--        </el-button>-->
        <!-- 添加滚动容器包裹所有分组按钮 -->
        <div class="group-scroll-container">
<!--          {{nodekey}}-->
        <el-tree
            :data="data"
            node-key="groupId"
            :default-expanded-keys="nodekey"
            :props="defaultProps"
            @node-click="handleNodeClick"
            @node-expand="handleNodeExpand"
            @node-collapse="handleNodeCollapse"
            class="custom-tree"
            :indent="7"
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
                v-model="searchKeyword"
                placeholder="搜索文档"
                class="search-input"
                @keyup.enter="handleSearch"
            >
              <template #prefix>
                <el-icon>
                  <Search/>
                </el-icon>
              </template>
            </el-input>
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
        <div class="content">
          <el-table
              :data="pageInfo.list"
              style="width: 100%"
              :height="tableHeight"
              element-loading-text="拼命加载中"
              border
              highlight-current-row
              :stripe="true"
              @selection-change="handleSelectionChange"
          >
            <el-table-column
                v-if="showDelete"
                align="center"
                type="selection"
                width="50"
            >
            </el-table-column>
            <el-table-column label="文档标题" align="center" prop="documentName" style="width: 100%">
              <template #default="scope" style="display: flex">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <el-text style="flex: 9" @click="previewWiki(scope.row)">{{
                      scope.row.documentName
                    }}
                  </el-text>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="版本" align="center" prop="version"></el-table-column>
            <el-table-column label="文件名称" align="center" prop="fileName">
              <template #default="scope" style="display: flex">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <el-text style="width: 75%" @click="previewWiki(scope.row)">{{
                      scope.row.fileName
                    }}
                  </el-text>
                  <div style="width: 25%; display: flex; align-items: center; justify-content: center">
                    <img
                        :src="fileTypeIcons[scope.row.fileType]"
                        style="width: 25px; height: 25px"
                    />
                  </div>
                </div>
              </template>
            </el-table-column>

            <!--        <el-table-column label="文档类型" align="center" prop="fileType"></el-table-column>-->
            <el-table-column label="修改时间" align="center" prop="updateTime">
              <template v-slot:default="scope">
                <span>{{
                    CommonUtil.formatUTCDateString(scope.row.updateTime).slice(0, -9)
                  }}</span>
              </template>
            </el-table-column>
            <el-table-column label="更新用户" align="center" prop="updateUser">
              <template #default="scope">
                <span>{{ scope.row.updateUser.realName }}</span>
              </template>
            </el-table-column>
            <el-table-column label="备注" align="center" prop="brief"></el-table-column>
            <el-table-column align="center" label="操作" width="200" fixed="right">
              <template #default="scope">
                <!--            <el-button size="small" @click="detailDocument(scope.row.documentId)" type="success">详情</el-button>-->
                <el-button size="small" @click="downloadDocument(scope.row.fileId)" circle
                           :icon="Download"
                           type="success"></el-button>
                <!--            <el-button size="small" @click="deleteDocument(scope.row)" type="warning">删除</el-button>-->
                <el-button size="small" @click="editDocument(scope.row.documentId)" type="warning">
                  修改
                </el-button>
                <!--            <el-button size="small" @click="deleteWiki(scope.row.documentId)" type="danger" circle :icon="Delete"></el-button>-->
              </template>
            </el-table-column>
          </el-table>

          <el-dialog
              v-model="isShowPreview"
              destroy-on-close
              :style="dialogStyle"
          >
            <el-col
                style="width: 100%;display: flex;flex-direction: column; align-items: center; justify-content: center">
              <CustomTitle title="预览"/>
              <div
                  :style="dynamicStyle"
              >
                <!--            <img :src="getImg(currentWiki.fileId)" style="width: 100%; height: 100%"/>-->
                <img
                    :src="previewFunc()"
                    style="width: 100%; height: 100%"
                    v-if="currentWiki.fileType == 'IMG'"/>
                <video
                    v-else-if="currentWiki.fileType == 'VIDEO'"
                    :src="previewFunc()"
                    style="width: 100%; height: 100%"
                    controls
                    controlsList="nodownload"
                />
                <!--            <embed-->
                <!--                v-else-if="currentWiki.fileType == 'PDF'"-->
                <!--                :src="previewFunc()"-->
                <!--                style="width: 100%; height: 100%"-->
                <!--                type="application/pdf"-->
                <!--            />-->
                <EleTable
                    v-else-if="currentWiki.fileType == 'XLS'"
                    :file-id="currentWiki.fileId"
                    style="width: 100%; height: 90%"
                ></EleTable>
                <el-text v-else size="large" style="margin-left: 20px">
                  暂时只支持图片、视频、XLS文件预览，功能待开发
                </el-text>
              </div>
            </el-col>
            <el-divider direction="vertical" style="width: 5%"></el-divider>
          </el-dialog>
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
                    prop="documentName"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.documentName"
                      style="width: 200px"
                      :disabled="!enable"
                  ></el-input>
                </el-form-item>

                <el-form-item
                    label="文档分组"
                    prop="group"
                    style="width: 50%;"
                >

                  <el-tree-select
                      v-model="documentInfo.group.groupId"
                      :data="data"
                      :props="defaultProps"
                      check-strictly
                      :render-after-expand="false"
                      filterable
                      style="width: 250px"
                      placeholder="请选择wiki分组"
                      :disabled="!enable"
                  />
<!--                  <el-select-->
<!--                      v-model="documentInfo.group.groupId"-->
<!--                      style="width: 200px"-->
<!--                      placeholder="请选择文档分组"-->
<!--                      clearable-->
<!--                      :disabled="!enable"-->
<!--                  >-->
<!--                    <el-option-->
<!--                        v-for="item in groupOptions"-->
<!--                        :key="item.groupId"-->
<!--                        :label="item.groupName"-->
<!--                        :value="item.groupId"-->
<!--                    >-->
<!--                    </el-option>-->
<!--                  </el-select>-->
                </el-form-item>

                <el-form-item
                    label="文档版本"
                    prop="version"
                    style="width: 50%;"
                >
                  <el-input
                      type="text"
                      v-model="documentInfo.version"
                      readonly
                      reg
                      style="width: 200px"
                      :formatter="CommonUtil.formatDocumentVersion"
                  ></el-input>
                </el-form-item>
                <!--
                            <el-form-item
                                label="版本备注"
                                prop="versionBrief"
                                style="width: 50%;"
                            >
                              <el-input
                                  v-model="documentInfo.versionBrief"
                                  type="textarea"
                                  :disabled="!enable"
                                  style="width: 200px"
                              ></el-input>
                            </el-form-item>-->
                <el-form-item
                    label="文档备注"
                    prop="brief"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.brief"
                      type="textarea"
                      :disabled="!enable"
                      style="width: 200px"
                  ></el-input>
                </el-form-item>

                <el-form-item
                    label="文件名称"
                    prop="fileName"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.fileName"
                      style="width: 200px"
                      readonly
                  ></el-input>
                </el-form-item>
                <el-form-item
                    label="文件链接"
                    prop="link"
                    style="width: 50%;"
                >
                  <el-input
                      v-model="documentInfo.link"
                      style="width: 200px"

                  ></el-input>
                </el-form-item>

                <el-form-item
                    label="文件大小"
                    prop="fileName"
                    style="width: 50%;"
                >
                  <el-input
                      readonly
                      v-model="documentInfo.fileSize"
                      style="width: 200px"
                  ></el-input>
                </el-form-item>

                <el-form-item
                    label="文档资源"
                    prop="file"
                    style="width: 50%;"
                >
                  <el-upload
                      ref="uploadRef"
                      multiple
                      :show-file-list="false"
                      :auto-upload="false"
                      class="upload"
                      :before-upload="beforeUpload"
                      :on-change="handleChange"
                      :on-exceed="handleExceed"
                      :limit="10"
                  >
                    <el-button type="primary" :disabled="!enable" style="width: 200px">{{
                        saveAble ? fileData?.name : documentInfo.fileName
                      }}
                    </el-button>
                  </el-upload>
                  <el-row style="margin-left: 10px">
                    <el-button v-if="!saveAble" circle icon="Download"
                               @click="downloadFile()"></el-button>
                    <el-button v-else circle icon="CloseBold" @click="deleteUpload()"></el-button>
                  </el-row>
                </el-form-item>

              </el-form>
            </el-col>
          </el-dialog>
        </div>
        <el-row style="width: 100%; display: flex; justify-content: end">
          <el-row class="pagination-container">
            <el-pagination
                v-model:current-page="form.page"
                v-model:page-size="form.limit"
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
      <WikiAdd
          @close="closeDialog()"
      ></WikiAdd>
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
<!--            {{formData}}-->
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
  genFileId, type UploadFile, type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import {computed, onMounted, reactive, ref, watch, nextTick, onUnmounted} from "vue";
import {getImg, getPdf, getVideo, uploadFileInChunks} from "@/api/FileApi";
import Constants from "@/model/constants/Constants";
import CommonUtil from "@/utils/CommonUtil";
import WikiAdd from "@/views/wiki/components/WikiAdd.vue";
import {
  deleteDocument,
  deleteDocuments,
  getDocument,
  getGruops,
  infoDocument,
  addZiGroup,
  deleteGroup,
  editGroup,
  updateWiki,
  addGenGroup
} from "@/api/DocumentApi";
import {Delete, Download, Search} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import DocumentEntity from "@/model/entity/DocumentEntity";
import ApiConstants from "@/model/constants/ApiConstants";
import EleTable from "@/views/components/EleTable.vue";

//添加根目录
let dialogVisibleOfGenGroup=ref(false)
const saveGenGroup=()=>{
  addGenGroup(formData.value.groupName).then((res) => {
    if (res.code === 200) {
      ElMessage.success('添加成功');
      resetForm()
      dialogVisibleOfGenGroup.value=false
      //getData();
      getGruops([]).then((res) => {
        if (res.code === 200) {
          data.value = res.tree
        }
      })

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
      //getData();
      getGruops([]).then((res) => {
        if (res.code === 200) {
          data.value = res.tree
        }
      })

    }
  })
  console.log("saveTongGroup")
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
      //getData();
      getGruops([]).then((res) => {
        if (res.code === 200) {
          data.value = res.tree
        }
      })

    }
  })
console.log("saveZiGroup")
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
        getData();
        selectedGroupName.value='全部'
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
      ElMessage.success('修改成功');
      selectedGroupName.value=formData.value.groupName

      resetForm()
      dialogVisibleOfEditGroup.value=false
      //getData();
      getGruops([]).then((res) => {
        if (res.code === 200) {
          data.value = res.tree

        }
      })

    }
  })
  console.log("editOfGroup")
}





//tree结构数据绑定展示
interface Tree {
  label: string
  children?: Tree[]
}

const handleNodeClick = (node:any) => {
  console.log(node.groupId)
  selectedGroupName.value=node.groupName
  selectedGroupId.value=node.groupId

  //nodekey.value=[node.groupId]
  groupChange(node.groupId)

}

let data=ref([])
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
  documentName?: string;
  fileName?: string;
  link?: string;
  cluster?: string;
  createdTime: string;
  updateTime: string;
  group?: {
    groupId: string;
    groupName: string;
  };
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
      documentId: '',
      documentName: '',
      type: '20',
      group: {
        groupId: '',
        groupName: ''
      },
      depend: '',
      brief: '',
      link: '',
      labels: [],
      version: 0,
      versionBrief: '',
      fileId: '',
      fileName: '',
      fileType: 0,
      fileSize: '',
      updateTime: new Date,
      updateUser: {
        userId: '',
        username: '',
        realName: '',
      },
      createdTime: new Date,
    }
)
type FileTypeIcons = {
  [key: string]: any;
};

const fileTypeIcons = reactive<FileTypeIcons>({
  IMG: new URL('@/assets/img/ic_png.png', import.meta.url).href,
  VIDEO: new URL('@/assets/img/ic_video.png', import.meta.url).href,
  ARCHIVE: new URL('@/assets/img/ic_zip.png', import.meta.url).href,
  WORD: new URL('@/assets/img/ic_word.png', import.meta.url).href,
  XLS: new URL('@/assets/img/ic_excel.png', import.meta.url).href,
  PDF: new URL('@/assets/img/ic_pdf.png', import.meta.url).href,
  TXT: new URL('@/assets/img/ic_txt.png', import.meta.url).href,
  PPTX: new URL('@/assets/img/ic_pptx.png', import.meta.url).href,
  PPT: new URL('@/assets/img/ic_ppt.png', import.meta.url).href,
  OTHER: new URL('@/assets/img/ic_other.png', import.meta.url).href,
  // VIDEO: require('@/assets/img/ic_png.png'),
  // ARCHIVE: require('@/assets/img/ic_png.png'),
  // XLS: require('@/assets/img/ic_png.png'),
  // PDF: require('@/assets/img/ic_png.png'),
  // OTHER:require('@/assets/img/ic_png.png'),
  // 其他文件类型和对应的图标路径
});

const formRef = ref<FormInstance | null>(null);

const formRules = ref<FormRules<string>>({
  'documentName': [{required: true, message: "请输入文档名称", trigger: "blur"}],
  'group': [{required: true, message: "请选择文档分组", trigger: "blur"}],
});

const groupOptions = ref<{
  groupId: string;
  groupName: string
}[]>([])

const currentWiki = ref<any>();

const isShowPreview = ref<boolean>(false);

const isShowInfo = ref<boolean>(false)

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const dialogStyle = ref({
  width: '50%',
});

const dynamicStyle = ref({
  width: '50%',
  height: '30%'
});

const uploadRef = ref<UploadInstance>()

const fileData = ref<UploadFile | undefined>()

const saveAble = ref<boolean>(false)

const selectedGroup = ref<string | undefined>(undefined); // 用于跟踪选中的 lob

const deleteClick = () => {
  showDelete.value = true
}

// const deleteConfirm = () => {
//   ElMessageBox.confirm('此操作将永久删除该数据，是否继续？', '提示', {
//     cancelButtonText: '取消',
//     confirmButtonText: '确定',
//     type: 'warning'
//   }).then( () => {
//     deleteDocuments(selectedLists.value).then(res => {
//       ElMessage.success("文档删除成功!")
//        getData()
//
//       groupChange(selectedGroupId.value)
//     })
//   }).catch(() => {
//   })
// }
const deleteConfirm = async () => {
  try {
    await ElMessageBox.confirm('此操作将永久删除该数据，是否继续？', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    });

    await deleteDocuments(selectedLists.value); // 等待删除完成
    ElMessage.success("文档删除成功!");
    await getDataOfNoGroups(); // 等待数据刷新
    groupChange(selectedGroupId.value); // 确保在 getData() 完成后执行
  } catch (error) {
    // 用户点击取消或删除失败
    console.log("操作取消或出错", error);
  }
};
const deleteCancel = () => {
  showDelete.value = false
}

const handleSelectionChange = (items: any) => {
  console.log(items)
  selectedLists.value = items.map((item: any) => item.documentId)
}
let selectedGroupName=ref("全部")
let selectedGroupId=ref("")
// const selectedGroupName = computed(() => {
//   if (selectedGroup.value === undefined) {
//     return '全部'
//   }
//   const group = groupOptions.value.find(item => item.groupId === selectedGroup.value)
//   return group ? group.groupName : '全部'
// })

const uploadClick = () => {
  dialogVisible.value = true;
}

const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024 / 3) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
    return false;
  }
  return isFile && isLt100M;
};

const handleChange: UploadProps['onChange'] = (uploadFile: any, uploadFiles: any[]) => {
  const validTypes = [
    'application/msword',                   // .doc
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    'application/pdf',                      // .pdf
    'image/*',                            // .png
    'application/vnd.ms-excel',             // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/x-7z-compressed',
    'application/x-zip-compressed',
    'application/x-rar-compressed',
    'video/*'
  ]
  if (!validTypes.some(type => {
    if (type.endsWith('/*')) {
      // 处理 image/* 或 video/* 这样的类型
      const baseType = type.split('/')[0];
      return uploadFile.raw.type.startsWith(baseType);
    } else {
      return uploadFile.raw.type === type;
    }
  })) {
    ElMessage.error('不支持的文件类型，请上传 PDF, Word, ZIP 文件')
  } else {
    fileData.value = uploadFile;
    saveAble.value = fileData.value != undefined && uploadFile.raw.uid != '';
  }
}

const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}

// 存储
const allDocuments = ref<DocumentItem[]>([]);
// 用来放置过滤后的数据
let filteredData = ref<any[]>([]);

function getData() {
  getGruops([]).then((res) => {
    if (res.code === 200) {
      data.value = res.tree
    }
  })


  const allDataForm = {
    page: 1,
    limit: 999999,
    extra: [...form.extra]
  };
  return getDocument('wiki', allDataForm).then((res) => {
    console.log(res)
    if (res.code == 200) {
      // 存储所有数据并排序
      allDocuments.value = res.page.list.sort((a: DocumentItem, b: DocumentItem) => {
        return new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime();
      });
      console.log(allDocuments.value)
      //二次分页
      if (lastSelectedGroup.value) {
        groupChange(lastSelectedGroup.value);
      } else {
      const start = (form.page - 1) * form.limit;
      const end = start + form.limit;
      filteredData.value = allDocuments.value
      pageInfo.totalCount = allDocuments.value.length;
      pageInfo.currPage = form.page;
      pageInfo.pageSize = form.limit;
      pageInfo.list = allDocuments.value.slice(start, end);
      console.log('getDocument')
    }
    }
  })


}
function getDataOfNoGroups() {


  const allDataForm = {
    page: 1,
    limit: 999999,
    extra: [...form.extra]
  };
  return getDocument('wiki', allDataForm).then((res) => {
    console.log(res)
    if (res.code == 200) {
      // 存储所有数据并排序
      allDocuments.value = res.page.list.sort((a: DocumentItem, b: DocumentItem) => {
        return new Date(b.updateTime).getTime() - new Date(a.updateTime).getTime();
      });
      console.log(allDocuments.value)
      //二次分页
      const start = (form.page - 1) * form.limit;
      const end = start + form.limit;

      filteredData.value = allDocuments.value
      pageInfo.totalCount = allDocuments.value.length;
      pageInfo.currPage = form.page;
      pageInfo.pageSize = form.limit;
      pageInfo.list = allDocuments.value.slice(start, end);
      console.log('getDocument')
    }
  })


}


function handleCurrentChange(val: number) {
  if (typeof val !== 'number' || isNaN(val) || val < 1) {
    console.error('无效的页码:', val);
    val = 1; // 重置为第一页
    // getData()
    return
  }
  console.log(filteredData)
  console.log('--')

  const data = filteredData.value || [];
  form.page = val;
  const start = Math.max(0, (val - 1)) * form.limit;
  const end = Math.min(start + form.limit, data.length);

  // 展示过滤后的数据
  pageInfo.list = filteredData.value.slice(start, end);
  console.log(pageInfo.list, start, end)

}

function handleSizeChange(val: number) {
  if (val) {
    form.limit = val;
    form.page = 1;
    const start = 0;
    const end = val;
    pageInfo.list = allDocuments.value.slice(start, end);
  }

}

// 搜索函数
const handleSearch = () => {
  let temp = [...allDocuments.value];
  if (searchKeyword.value) {
    temp = temp.filter(item =>
        (item?.documentName || '').toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
        (item?.fileName || '').toLowerCase().includes(searchKeyword.value.toLowerCase())
    );
  }
  // 更新分页信息
  pageInfo.totalCount = temp.length;
  pageInfo.currPage = 1;
  form.page = 1;
  pageInfo.list = temp.slice(0, form.limit);
}
const lastSelectedGroup = ref<string | undefined>(undefined);
//切换分组
function groupChange(groupId: string | undefined) {
  lastSelectedGroup.value = groupId;
  filteredData.value = [...allDocuments.value];

  if (groupId && groupId !== '') {
    // 获取当前目录节点
    const currentNode = findNode(data.value, groupId);

    // 收集所有子目录ID（包括当前目录）
    const childGroupIds = currentNode ? [groupId, ...getAllChildGroupIds(currentNode)] : [groupId];

    filteredData.value = filteredData.value.filter((item: any) =>
        childGroupIds.includes(item?.group?.groupId)
    );
  }

  selectedGroup.value = groupId;
  pageInfo.totalCount = filteredData.value.length;
  pageInfo.currPage = 1;
  form.page = 1;
  pageInfo.list = filteredData.value.slice(0, form.limit);

  if (groupId === undefined) {
    selectedGroupName.value= "全部"
  }
  console.log('groupChange',selectedGroupId)
}

// 新增：通过groupId查找节点
const findNode = (nodes: any[], groupId: string): any | null => {
  for (const node of nodes) {
    if (node.groupId === groupId) return node;
    if (node.children) {
      const found = findNode(node.children, groupId);
      if (found) return found;
    }
  }
  return null;
};
// 新增：递归获取所有子目录ID
const getAllChildGroupIds = (node: any, ids: string[] = []): string[] => {
  if (node.children && node.children.length > 0) {
    node.children.forEach((child: any) => {
      ids.push(child.groupId);
      getAllChildGroupIds(child, ids); // 递归获取子目录
    });
  }
  return ids;
};

function closeDailog() {
  isEdit.value = false;
  enable.value = false;
  isShowInfo.value = false;
  deleteUpload();
}

function editInfo() {
  isEdit.value = true;
  enable.value = true;
  documentInfo.value.version = Number(documentInfo.value.version) + 1
}

function exitEdit() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    isEdit.value = false;
    enable.value = false;
    deleteUpload()
    editDocument(documentInfo.value.documentId);
  })
}

async function updateDocument() {
  const valid = await formRef.value?.validate();
  if (valid) {
    let addForm = {
      documentId: documentInfo.value.documentId,
      documentName: documentInfo.value.documentName,
      cluster: documentInfo.value.group.groupId,
      version: documentInfo.value.version,
      versionBrief: documentInfo.value.versionBrief,
      brief: documentInfo.value.brief,
      link: documentInfo.value.link,
      fileId: null,
    }
    if (fileData.value != undefined) {
      CommonUtil.load(true, true)
      let item = fileData.value
      if (item?.raw) {
        let res = await uploadFileInChunks(ApiConstants.FILE_WIKI, item?.raw)
        res.forEach((itemChunk, index) => {
          if (!itemChunk) {
            ElMessage.error(item.name + "上传失败, " + "分片(" + index + ")上传错误")
            CommonUtil.load(false)
          }
          if (itemChunk?.fileId != null) {
            addForm.fileId = itemChunk.fileId;
          }
        })

        loading.value = false
        saveAble.value = false
        CommonUtil.load(false)
      }
    }
    updateWiki(addForm).then((res) => {
      if (res.code == 200) {
        ElMessage.success("更新文档成功！")
        fileData.value = undefined;
        loading.value = false
        saveAble.value = false
        enable.value = false;
        isEdit.value = false;
        dialogVisible.value = false
        editDocument(documentInfo.value.documentId);
      } else {
        ElMessage.error('更新文档失败')
      }
      return getDataOfNoGroups();
    }).then(res => {
      isShowInfo.value = false
      groupChange(selectedGroupId.value);
    })
  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;
  }
}

function deleteUpload() {
  fileData.value = undefined;
  saveAble.value = false;
}

function downloadFile() {
  if (documentInfo.value.fileId) {
    // download(row.fileId)
    const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
      detail: {
        fileId: documentInfo.value.fileId
      }
    });
    window.dispatchEvent(event_download);
  }
}

function previewWiki(row: any) {
  currentWiki.value = row;
  isShowPreview.value = true;
  switch (row.fileType) {
    case 'IMG':
      dynamicStyle.value = {
        width: '50%',
        height: '30%',
      };
      dialogStyle.value = {
        width: '40%',
      }
      break;
    case 'VIDEO':
      dynamicStyle.value = {
        width: '100%',
        height: "",
      };
      dialogStyle.value = {
        width: '50%',
      }
      break;
    case 'XLS':
      dynamicStyle.value = {
        width: '100%',
        height: ''
      };
      dialogStyle.value = {
        width: '90%',
      }
      break;
    default :
      dynamicStyle.value = {
        width: '50%',
        height: '30%'
      };
      dialogStyle.value = {
        width: '50%',
      }
      break;
  }
}

function previewFunc() {
  switch (currentWiki.value.fileType) {
    case 'IMG':
      return getImg(currentWiki.value.fileId);
    case 'VIDEO':
      return getVideo(currentWiki.value.fileId);
    case 'PDF':
      return getPdf(currentWiki.value.fileId);
  }
}

function downloadDocument(fileId: any) {
  if (fileId) {
    // download(row.fileId)
    const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
      detail: {
        fileId: fileId
      }
    });
    window.dispatchEvent(event_download);
  }
}

async function editDocument(documentId: any) {
  if (documentId) {
    infoDocument(documentId).then((res) => {
      if (res.code === 200) {
        console.log(res.document)
        documentInfo.value = res.document;

      }
    })
    isShowInfo.value = true;
  }
}

function deleteWiki(documentId: any) {
  deleteDocument(documentId).then((res) => {
    if (res.code === 200) {
      ElMessage.success('删除wiki成功');
      getData();
    }
  })
}

async function closeDialog() {
  dialogVisible.value = false;
  await getDataOfNoGroups()


  groupChange(selectedGroupId.value)


  console.log("closeDialog",selectedGroupId.value)
}

const searchKeyword = ref('')

watch(() => props.activeTab, () => {
  if (props.activeTab == 'document') {
    getData()
  }
})


const tableHeight = ref(0);

//滚动控制
const calculateTableHeight = () => {

  nextTick(() => {
    const windowHeight = window.innerHeight;

    tableHeight.value = windowHeight - 240;
  });
};


onMounted(() => {
  calculateTableHeight();
  getData()
  window.addEventListener('resize', calculateTableHeight);
});

onUnmounted(() => {
  window.removeEventListener('resize', calculateTableHeight);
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
    gap: 20px;
    overflow: hidden;
  }

  .sidebar {
    width: 200px;
    padding: 20px;
    border-right: 1px solid #dcdfe6;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: #fff;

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
        width: 200px;
      }
    }
  }

  .active {
    background-color: #409eff;
    color: #fff;
  }

  :deep(.el-dialog__body) {
    width: 100%;
    /*    display: flex;
        flex-direction: row;
        flex-wrap: wrap;*/
  }
  .pagination-container {
    width: 100%;
    z-index: 999;
    display: flex;
    flex-direction: row;
    justify-content: end;
  }
   .upload {
      width: 200px;
      height: 200px;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
    }

  .el-divider {
    margin-top: 10px;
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
}
</style>
