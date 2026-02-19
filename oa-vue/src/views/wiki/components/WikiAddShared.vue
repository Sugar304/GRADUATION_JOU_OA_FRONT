<template>
  <el-form
      ref="addFormRef"
      :model="addForm"
      :rules="addFormRules"
      label-width="150px"
      style="display: flex; flex-wrap: wrap; justify-content: space-around;"
  >

    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="wiki名称"
            prop="linkName"
        >
          <el-input
              v-model="addForm.linkName"
              style="width: 250px"
          ></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="wiki分组"
            prop="groupId"
        >
<!--          {{groupOptions}}-->
<!--          {{addForm}}-->
          <el-tree-select
              v-model="addForm.groupId"
              :data="groupOptions"
              :props="defaultProps"
              check-strictly
              :render-after-expand="false"
              filterable
              style="width: 250px"
              placeholder="请选择wiki分组"
          />
<!--          <el-select-->
<!--              v-model="addForm.groupName"-->
<!--              style="width: 250px"-->
<!--              placeholder="请选择wiki分组"-->
<!--              allow-create-->
<!--              filterable-->

<!--          >-->
<!--              <el-option-->
<!--                  v-for="item in groupOptions"-->
<!--                  :key="item.groupName"-->
<!--                  :label="item.groupName"-->
<!--                  :value="item.groupName"-->
<!--              >-->
<!--            </el-option>-->
<!--          </el-select>-->
        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="文档链接"
            prop="linkUrl"
        >
          <el-input
              type="textarea"
              v-model="addForm.linkUrl"
              style="width: 250px"
          ></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="tags"
            prop="tags"
        >

            <div class="flex gap-2">
              <el-tag
                  v-for="tag in dynamicTags"
                  :key="tag"
                  closable
                  :disable-transitions="false"
                  @close="handleClose(tag)"
              >
                {{ tag }}
              </el-tag>
              <el-input
                  v-if="inputVisible"
                  ref="InputRef"
                  v-model="inputValue"
                  class="w-20"
                  size="small"
                  @keyup.enter="handleInputConfirm"
                  @blur="handleInputConfirm"
              />
              <el-button v-else class="button-new-tag" size="small" @click="showInput">
                + New Tag
              </el-button>
            </div>


        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 100%; justify-content: center">
      <el-col :span="24">
        <el-form-item
            label="文档备注"
            prop="remark"
        >
          <el-input
              type="textarea"
              v-model="addForm.remark"
              style="width: 250px"
          ></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row style="width: 68%; justify-content: space-between; margin-left: 12px">
      <el-button @click="cancel()">取消</el-button>
      <el-button type="primary" @click="save()">确定</el-button>
    </el-row>
  </el-form>

</template>

<script setup lang="ts">

import {onMounted, ref, toRaw} from "vue";
import {
  ElMessage, type FormInstance, type FormRules,
  type UploadFile,
  type UploadInstance,
} from "element-plus";

import CommonUtil from "@/utils/CommonUtil";
import {getGroups, groups, resourceLinkSave} from "@/api/ResourceLinkApi"
import { nextTick } from 'vue'

import type { InputInstance } from 'element-plus'

//tree结构数据绑定展示


const handleNodeClick = (node:any) => {
  console.log(node.groupId)
  // groupChange(node.groupId)
}

let data=ref([])
// const data: Tree[] = [
//
// ]

const defaultProps = {
  label: 'groupName',
  value: 'groupId',
  children: 'children'
}





const inputValue = ref('')
const dynamicTags = ref<string[]>([])
const inputVisible = ref(false)
const InputRef = ref<InputInstance>()

const handleClose = (tag: string) => {
  dynamicTags.value.splice(dynamicTags.value.indexOf(tag), 1)
}

const showInput = () => {
  inputVisible.value = true
  nextTick(() => {
    InputRef.value!.input!.focus()
  })
}

const handleInputConfirm = () => {
  if (inputValue.value) {
    dynamicTags.value.push(inputValue.value)
  }
  inputVisible.value = false
  inputValue.value = ''
}
const emit = defineEmits(['close'])

const loading = ref(false)

const uploadRef = ref<UploadInstance>()

const documentData = ref<UploadFile | undefined>()

const addFormRef = ref<FormInstance | null>(null);

const addForm = ref<{
  linkId: string;
  linkName: string;
  linkUrl: string;
  remark: string;
  groupId: string;
  tags: string[]

}>({
  linkId: '',
  linkName: '',
  linkUrl: '',
  remark: '',
  groupId:'',
  tags: []

});

const addFormRules = ref<FormRules<string>>({
  linkName: [{required: true, message: "请输入文档名称", trigger: "blur"}],
  linkUrl: [{required: true, message: "请输入文档链接", trigger: "blur"}],
  groupId: [{required: true, message: "请选择分组名称", trigger: "blur"}]
});

const saveAble = ref<boolean>(false)

const groupOptions = ref([])


function cancel() {
  documentData.value = undefined;
  loading.value = false
  saveAble.value = false

  addForm.value = {
    linkId: '',
    linkName: '',
    linkUrl: '' ,
    remark: '',
    groupId: '',
    tags:[]

  }
  emit('close')
 // uploadRef.value!.clearFiles();
}

async function save() {
  //上传文件操作
  const valid = await addFormRef.value?.validate();
  if (valid) {
    {
        console.log(addForm.value)
        CommonUtil.load(true, true)
        loading.value = true;
        saveAble.value = false;
        addForm.value.tags = dynamicTags.value
       let res= await resourceLinkSave(addForm.value)
      if (res.code == 200) {
        ElMessage.success("上传文档成功！")
        documentData.value = undefined;
      } else{
        ElMessage.error("上传文档失败！")
      }
        loading.value = false
        saveAble.value = false
        CommonUtil.load(false)
  }
    emit('close')
  }
  else {
    ElMessage.error({
      message: "基本信息填写有误，请完善"
    })
    return false;

  }}





function initData() {

  getGroups([]).then(res=>{
    console.log(res)
    groupOptions.value = res.tree
  })

}


onMounted(() => {
  initData();
})

</script>

<style scoped lang="scss">

</style>
