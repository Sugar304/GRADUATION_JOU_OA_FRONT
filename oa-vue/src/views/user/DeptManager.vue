<template>
  <div class="container-dept">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/dept' }">
          <div style="font-weight: bolder; color: #41b883">部门管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-tree style="max-width: 1100px" :props="props" :allow-drop="allowDrop" :allow-drag="allowDrag" :data="data"
             :draggable="true" default-expand-all node-key="deptId"
             @node-drop="handleDrop">
      <template #default="{ node, data }">
        <span class="custom-tree-node">
          <el-row style="max-width: 350px; flex: 1; justify-content: space-between">
            <span :style="getNodeStyle(node)">{{ node.label }}</span>
            <span v-if="data.manager" style="width: 150px; overflow: hidden; text-overflow: ellipsis">
              <a style="font-size: 13px;font-weight: 530; color: black;">负责人: </a>
              <a style="color: black; font-size: 13px;"> {{ data.manager.realName }} </a>
            </span>
          </el-row>
          <span v-if="data.departId != '-1'">
            <a style="font-weight: bold; color: black"> {{
                (deptTypeOptions.find((item: any) => item.code === data.deptType))?.deptType
              }} </a>
            <a style="margin-left: 8px; font-weight: bold;" @click.stop="toDetail(node)"> 详情 </a>
            <a style="margin-left: 8px; font-weight: bold;" @click.stop="toAdd(node)"> 添加 </a>
            <a style="margin-left: 8px; color: #fc1955; font-weight: bold;" @click.stop="delDepart(node)"> 删除 </a>
          </span>
        </span>
      </template>
    </el-tree>

    <el-dialog v-model="deptAddDialogVisable" :destroy-on-close="true" :show-close="false" title="创建部门"
               style="border-radius: 10px; width: 1200px; height: auto; max-height: 700px">
      <DeptAddDialog :nodeInfo="currentNode" @close="closeAddDialog()"></DeptAddDialog>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {ref, reactive, onMounted, type Ref} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ArrowRight} from '@element-plus/icons-vue'
import https from '@/utils/Https';
import storage from '@/utils/Storage';
import type Node from 'element-plus/es/components/tree/src/model/node'
import type {DragEvents} from 'element-plus/es/components/tree/src/model/useDragNode'
import type {
  AllowDropType,
  NodeDropType,
} from 'element-plus/es/components/tree/src/tree.type'
import {deleteDept, getDeptTree, updateDept, updateTree} from "@/api/DeptApi";
import {showUnimplementedDialog} from "@/utils/AirDialog";
import DeptAddDialog from "@/views/user/components/DeptAddDialog.vue";
import UserAddDialog from "@/views/user/components/UserAddDialog.vue";
import CommonUtil from "@/utils/CommonUtil";

const $router = useRouter()

const props = ref({
  label: 'deptName',
  children: 'children'
})

const data = ref<any[]>([])

const deptAddDialogVisable = ref<boolean>(false);

const currentNode = ref<any | null>(null);


const deptTypeOptions = ref<
    {
      code: number, deptType: string
    }[]
>(
    [
      {code: 0, deptType: '主公司'},
      {code: 1, deptType: '公司'},
      {code: 3, deptType: '业务线'},
      {code: 10, deptType: '分组'},
      {code: -1, deptType: '其他'},
    ]
)

function getNodeStyle(node: Node) {
  const style: Record<string, any> = {};
  let fontSize = 16
  switch (node.level) {
    case 1:
      style.color = '#fc1944'
      style['font-weight'] = 'bolder';
      break
    case 2:
      style.color = '#b294bb'
      style['font-weight'] = 'bold';
      break
    case 3:
      style.color = '#ff8c0e'
      style['font-weight'] = 'bold';
      break

    default:
      style.color = '#1f1f1f'
      style['font-weight'] = 600;
      break
  }
  let size = fontSize - 0.5 * (node.level - 1)
  if (size > 14) {
    style['font-size'] = `${fontSize - 0.5 * (node.level - 1)}px`;
  } else {
    style['font-size'] = `14px`;
  }
  return style
}

function handleDrop(
    draggingNode: Node,
    dropNode: Node,
    dropType: NodeDropType,
    ev: DragEvents
) {
  let treeNodeData = draggingNode.data
  let targetData = dropNode.data;
  let newSuperId;

  // 判断新的父节点是哪个
  if (dropType === "inner") {
    // 如果是inner类型，表示拖动节点放置到dropNode内部
    newSuperId = targetData.deptId;
  } else if (dropType === "after") {

    // 如果是after类型，表示拖动节点放置到dropNode的后面
    // 需要判断是否拖动到第一个子节点的位置
    if (targetData.children && targetData.children.length > 0) {
      // 如果是拖动到第一个子节点位置
      newSuperId = targetData.deptId;
    } else {
      // 否则拖动到 dropNode 后面
      newSuperId = targetData.superId;
    }
  } else if (dropType === "before") {
    // 如果是before类型，表示拖动节点放置到dropNode的前面
    newSuperId = targetData.superId;
  }

  // 判断是否需要更新superId
  if (treeNodeData.superId !== newSuperId) {
    let templateForm = {
      originDeptId: treeNodeData.deptId,
      targetDeptId: newSuperId
    }
    // 调用更新方法
    updateTree(templateForm).then((res) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '更新成功'
        })
      }
      getData();
    })
  } else {
    console.log("不需要更新superId");
    getData();
  }
}

const allowDrop = (draggingNode: Node, dropNode: Node, type: AllowDropType) => {
  return true
}

const allowDrag = (draggingNode: Node) => {
  // if (!draggingNode.data.children.length) {
  //   return true
  // } else {
  //   ElMessage({
  //     type: 'warning',
  //     message: 'warning 该节点包含子节点, 禁止移动'
  //   })
  //   return false
  // }
  return true
}

function getData() {
  getDeptTree('1').then(res => {
    if (res.code === 200) {
      data.value = res.tree
    } else {
      ElMessage({
        type: 'error',
        message: `error ${res.data.msg}`
      })
    }
  })
}

function formatDesc(desc: string) {
  if (desc && desc.length) {
    return desc
  } else {
    return '--'
  }
}

function toDetail(node: Node) {
  $router.push(`/home/dept/detail/${node.data.deptId}`)
}

function toAdd(node: Node) {
  deptAddDialogVisable.value = true;
  currentNode.value = node.data;
}

function closeAddDialog() {
  deptAddDialogVisable.value = false;
  getData();
}

function delDepart(node: Node) {
  deleteDept(node.data.deptId).then(res => {
    if (res.code === 200) {
      if (res.resCode == 0) {
        ElMessage({
          message: '删除成功',
          type: 'success'
        });
      } else if (res.resCode == -1) {
        ElMessage({
          message: '该业务线关联项目数据，无法删除！',
          type: 'error'
        });
      }
    }
    getData()
  })
}

onMounted(() => {
  getData()
})
</script>


<style scoped lang="scss">
.container-dept {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding-left: 12px;
  padding-right: 12px;
  padding-bottom: 12px;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;
  }
}

.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  padding-right: 8px;
}
</style>
