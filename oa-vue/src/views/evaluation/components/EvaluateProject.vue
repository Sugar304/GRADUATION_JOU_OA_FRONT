<template>
  <el-col class="content">
    <el-card style="width: 100%">
      <el-row style="width:100%;justify-content: space-between;align-items: center;">
        <div>技术评估-工作量统计</div>
      </el-row>
    </el-card>

    <el-card v-if="!isNext" style="width: 100%;margin-top:15px;height: 500px;overflow:auto;">
      <el-row style="align-items: center;display: flex;flex-direction: row;width: 100%" justify="space-between">
        <div>
          <el-row>
            <el-tag type="success" style="margin-right: 15px;width: 100px;margin-bottom: 30px">请选择评估项目</el-tag>
            <el-select
                placeholder="请选择项目"
                style="width: 240px"
                clearable
                filterable
                v-model="projectEvaluated"
                @change="changeProject"
            >
              <el-option v-for="(item,index) in projectOptions" :key="index" :value="item.divisionId"
                         :label="item.projectName"></el-option>
            </el-select>
          </el-row>
          <el-row>
            <el-tag type="success" style="margin-right: 15px;width: 100px">请选择模板</el-tag>
            <el-select
                :disabled="enableChoose"
                placeholder="请选择模板"
                v-model="templateId"
                :data="templates"
                style="width: 240px"
                clearable
                filterable
                @change="changeTemplate"
            >
              <el-option v-for="(item,index) in templates" :key="index" :label="item.templateName"
                         :value="item.templateId"></el-option>
            </el-select>
          </el-row>
        </div>
        <el-button @click="toNextStep" style="margin-left: 40px" type="success" size="small">下一步</el-button>
      </el-row>

      <el-row style="width: 100%;margin-top:15px;justify-content: center">
        <el-row style="width: 80%;justify-content: space-between;align-items: start;">
          <!-- 添加 el-tree 组件 -->
          <el-tree style="max-width: 600px;margin-top:20px;width: 200px"
                   ref="treeRef"
                   :data="templateData"
                   show-checkbox
                   default-expand-all
                   node-key="fieldId"
                   highlight-current
                   empty-text="无数据"
                   :props="templateProps"
                   :default-checked-keys="checkArray"
                   @check="templateCheck"
          />
          <el-card v-if="showTemplateData.length!=0">
            <el-row>
              <el-tag type="warning">模板预览</el-tag>
              <el-tree style="max-width: 600px;margin-top:20px;width: 200px"
                       ref="showTreeRef"
                       :data="showTemplateData"
                       default-expand-all
                       node-key="fieldId"
                       empty-text="无数据"
                       :props="templateProps"
              >

              </el-tree>
            </el-row>
          </el-card>
        </el-row>
      </el-row>
    </el-card>

    <!--    填写表单-->
    <div v-if="isNext">
      <el-card style="width: 100%; height: 600px;overflow: auto;">
        <el-row style="margin-bottom: 20px;width: 100%;justify-content: space-between">
          <el-button @click="toPreviousStep" type="warning" size="small">上一步</el-button>
          <el-button @click="submit" type="success" size="small">提交评估</el-button>
        </el-row>

        <el-row style="width: 100%">
          <el-form :model="formData" label-position="right" label-width="100px" style="margin-bottom: 20px;"
                   ref="formRef" :rules="formRules">
            <el-row>
              <el-form-item label="表格名称" prop="tableName">
                <el-input style="width:200px" placeholder="请输入表格名称" v-model="formData.tableName"></el-input>
              </el-form-item>
              <el-form-item label="备注">
                <el-input style="width:200px" placeholder="请输入备注" v-model="formData.brief"></el-input>
              </el-form-item>
            </el-row>
          </el-form>
        </el-row>
        <el-row style="width: 100%;justify-content: end">
          <el-button type="warning" size="small" @click="addField" style="margin-bottom: 20px">修改字段
          </el-button>
        </el-row>
        <el-form :model="showTemplateData" label-position="right" label-width="250px" style="margin-bottom:20px">
          <el-collapse v-model="activeNames">
            <el-collapse-item v-for="(item,index) in showTemplateData" :title="item.fieldName" :name="item.fieldId">
              <template #header>
                <div>
                  <el-row style="justify-content: space-between">
                    <span style="font-weight: bold">{{ item.fieldName }}</span>
                  </el-row>
                </div>
              </template>
              <el-col v-for="(item2,index2) in item.children">
                <div v-if="item2.children.length>0">
                  <span>{{ item2.fieldName }}</span>
                  <el-col v-for="(item3,index3) in item2.children">
                    <el-row style="align-items: center;margin-top:20px;justify-content: space-between">
                      <div>
                        <el-divider direction="vertical" style="border-width: 5px;border-color: #007bff"></el-divider>
                        <span>{{ item3.fieldName }}</span>
                      </div>
                      <div>
                        <el-button type="danger" size="small"
                                   @click="deleteField(item.children,item2.children,item3,index,index2,index3)">删除
                        </el-button>
                      </div>
                    </el-row>
                    <div v-if="item3.attribute">
                      <el-row style="margin-top:10px">
                        <el-form-item v-for="(item4) in item3.attribute" :label="item4.attributeName">
                          <el-input style="width: 200px" placeholder="请输入相关内容" v-model="item4.value" clearable/>
                        </el-form-item>
                      </el-row>
                    </div>
                    <div v-else>
                      <el-row style="width: 100%;height:150px;justify-content: center;align-items: center">
                        <span>暂无填写内容</span>
                      </el-row>
                    </div>
                  </el-col>
                </div>
              </el-col>
            </el-collapse-item>
          </el-collapse>
        </el-form>
      </el-card>
    </div>
  </el-col>

  <!--  弹窗-->
  <el-dialog v-model="isShowDialog">
    <el-col style="width: 100%;height: 500px">
      <el-row style="width: 100%">
        <el-tag type="warning" size="large">添加模板</el-tag>
      </el-row>
      <el-row style="width: 100%;margin-top:10px">
        <el-card style="width: 50%">
          <el-form :model="formTemplate" label-position="right" label-width="80px" ref="formRef" :rules="formRules">
            <el-col>
              <el-form-item label="模板名称" prop="templateName">
                <el-input placeholder="请输入模板名称" v-model="formTemplate.templateName">
                </el-input>
              </el-form-item>
              <el-form-item label="模板类型" prop="templateType">
                <el-input placeholder="请输入模板类型" v-model="formTemplate.templateType" type="number" clearable>
                </el-input>
              </el-form-item>
              <el-form-item label="备注">
                <el-input placeholder="备注" v-model="formTemplate.brief">
                </el-input>
              </el-form-item>
              <el-button type="success" size="small" @click="createTemplate">确认</el-button>
            </el-col>
          </el-form>
        </el-card>
        <el-card style="width: 50%;height: 400px;overflow: auto;">
          <el-tag type="warning">模板确认</el-tag>
          <el-tree style="max-width: 600px;margin-top:20px;width: 200px"
                   :data="showTemplateData"
                   default-expand-all
                   node-key="fieldId"
                   empty-text="无数据"
                   :props="templateProps"
          >
          </el-tree>
        </el-card>
      </el-row>
    </el-col>
  </el-dialog>

  <!--  修改字段弹窗-->
  <el-dialog v-model="isAddField">
    <el-col style="width: 100%;height: 500px">
      <el-card style="width: 100%">
        <el-row>
          <div>当前模板名称：{{ templateName }}</div>
        </el-row>
      </el-card>
      <el-card style="width: 100%;margin-top:10px">
        <el-tree
            :data=templateData
            show-checkbox
            default-expand-all
            node-key="fieldId"
            :props="templateProps"
            :default-checked-keys="checkArray"
            :current-node-key="checkArray.toString()"
            @check="templateCheck2"
            ref="treeRefDialog"/>
      </el-card>
    </el-col>
  </el-dialog>
</template>

<script setup lang="ts">
import {nextTick, onMounted, reactive, ref} from 'vue';
import {
  type ElForm,
  ElMessage,
  ElMessageBox,
  ElTree,
  type UploadFile,
} from "element-plus";
import {getTemplateInfo, getTemplateList, saveTable, saveTemplate} from "@/api/TemplateApi"
import type {TreeKey} from "element-plus/es/components/tree/src/tree.type";
import {getSampleProject, evaluate, evaluateExcel} from "@/api/ProjectApi";

const props = defineProps<{
  divisionId: string
}>()


const emit = defineEmits(['getData'])

interface attributeItem {
  attributeId: string,
  attributeName: string,
  relId: string,
  value: string | number
}

interface Field {
  fieldId: string;
  fieldName: string;
  enName: string | null;
  superId: string | null;
  version: string;
  attribute: attributeItem[];
  children: Field[];
}

interface tableItem {
  relId: string;
  value: string;
}

const treeRef = ref<InstanceType<typeof ElTree>>()
const showTreeRef = ref<InstanceType<typeof ElTree>>()
const treeRefDialog = ref<InstanceType<typeof ElTree>>()
const templateId = ref<any>(undefined)//选中模板ida
const templateName = ref<string>('')
const templateKeys = ref<string[]>([])//存储选择模板的keys集合
const templateData = ref<Field[]>([])//展示模板数据
const checkArray = ref<TreeKey[]>([])
const templates = ref<any>([])//模板
const showTemplateData = ref<Field[]>([])
const isShowDialog = ref<boolean>(false)
const isAddField = ref<boolean>(false)
const activeNames = ref<any>([]);
const projectOptions = ref<any>([])
const projectEvaluated = ref<string>("")
const templateProps = {
  id: 'fieldId',
  label: 'fieldName',
  children: 'children'
}
const isNext = ref<boolean>(false)
const enableChoose = ref<boolean>(true)
const formTemplate = reactive<{
  templateName: string;
  templateType: number;
  brief: string;
  fields: Field[]
}>({
  templateName: '',
  templateType: 0,
  brief: '',
  fields: []
})

const formData = reactive<{
  tableName: string,
  enName: string,
  brief: string,
  templateId: string,
  tableData: tableItem[]
}>({
  tableName: '',
  enName: '',
  brief: '',
  templateId: '',
  tableData: []
})

const extractFieldIds = (nodes: any[]): string[] => {
  let leafFieldIds: string[] = [];

  function recurse(currentNodes: any[]) {
    for (const node of currentNodes) {
      if (node.children.length === 0) {
        leafFieldIds.push(node.fieldId);
      } else {
        recurse(node.children);
      }
    }
  }

  recurse(nodes);
  return leafFieldIds;
}


const templateCheck = () => {
  const filterFieldIds = treeRef.value!.getCheckedKeys(true) as string[]
  checkArray.value = filterFieldIds
  nextTick(() => {
    if (treeRefDialog.value) {
      treeRefDialog.value!.setCheckedKeys(checkArray.value);
    }
  });
  // 把fieldId数组转为 Set 以提高查找效率
  const fieldIdSet = new Set(filterFieldIds);
// 进行过滤
  showTemplateData.value = filterDataByFieldId(templateData.value, fieldIdSet)
  activeNames.value = showTemplateData.value.map(item => item.fieldId);
}

const templateCheck2 = () => {
  const filterFieldIds = treeRefDialog.value!.getCheckedKeys(true) as string[]
  checkArray.value = filterFieldIds
  // 把fieldId数组转为 Set 以提高查找效率
  const fieldIdSet = new Set(filterFieldIds);
// 进行过滤
  showTemplateData.value = filterDataByFieldId(templateData.value, fieldIdSet)
}

function changeTemplate(value: any) {
  if (value && value.value != '') {
    getTemplateInfo(value).then(data => {
      templateData.value = data.template.fields
      checkArray.value = extractFieldIds(data.template.fields)
      showTemplateData.value = JSON.parse(JSON.stringify(templateData.value))
      templateKeys.value = extractFieldIds(data.template.fields)
      templateName.value = data.template.templateName
      activeNames.value = showTemplateData.value.map(item => item.fieldId);
    })
  } else {
    templateData.value = []
    showTemplateData.value = []
    templateKeys.value = []
  }
}

function changeProject(value: any) {
  if (value && value != "") {
    enableChoose.value = false
  } else {
    enableChoose.value = true
    templateId.value = ""
    templateData.value = []
    showTemplateData.value = []
    templateKeys.value = []
  }
}

function getData() {
  //项目数据
  getSampleProject({
    extra: [
      {
        type: "le",
        field: "divisionStatus",
        value: 2,
      },
    ],
  }).then((res) => {
    if (res.code === 200) {
      projectOptions.value = res.list;
    }
  });
  //模板数据
  getTemplateList().then(data => {
    templates.value = data.page.list
  })
}


function filterDataByFieldId(data: Field[], fieldIdSet: Set<string>): Field[] {
  return data.map(node => {
    // 在当前节点的 children 中进行递归筛选
    const filteredChildren = filterDataByFieldId(node.children, fieldIdSet);
    // 如果当前节点的 fieldId 也在 fieldIdSet中，保留这个节点
    if (fieldIdSet.has(node.fieldId) || filteredChildren.length > 0) {
      return {
        ...node,
        children: filteredChildren // 保留过滤后的 children
      };
    }
    // 否则，返回 null
    return null;
  }).filter(node => node !== null) as Field[];
}

function toNextStep() {
  if (templateId.value == undefined) {
    ElMessage.warning({
      message: '请选择模板！'
    })
  } else {
    if (showTemplateData.value.length == 0) {
      ElMessage.warning({
        message: '模板内容不能为空！'
      })
    } else {
      isNext.value = true;
    }
  }
}

function toPreviousStep() {
  isNext.value = false;
}

function IntegrateTableData() {
  let tempData: tableItem[] = []
  showTemplateData.value.forEach((item) => {
    item.children.forEach((item2) => {
      item2.children.forEach((item3) => {
        if (item3.attribute) {
          item3.attribute.forEach((item4) => {
            tempData.push({relId: item4.relId, value: item4.value as string})
          })
        }
      })
    })
  })
  formData.templateId = templateId.value
  formData.tableData = tempData
}

function submit() {
  if (checkArray.value.length == 0) {
    ElMessage.error({message: "至少包含一个字段！"})
  } else {
    formRef.value?.validate((valid: boolean) => {
          if (valid) {
            let showTemplateKeys = extractFieldIds(showTemplateData.value)
            if (JSON.stringify(templateKeys.value) == JSON.stringify(showTemplateKeys)) {
              IntegrateTableData()
              saveTable(formData).then((res) => {
                if (res.code == 200) {
                  ElMessage.success({
                    message: "评估已完成！"
                  })
                  //返回创建的表格的id
                  let tableId = res.table
                  //存储Evaluation,修改项目Evaluation
                  evaluate({
                    "divisionId": projectEvaluated.value,
                    "tableId": tableId
                  }).then((res) => {
                    if (res.code == 200) {
                      formData.tableName = ''
                      formData.brief = ''
                      formData.templateId = ''
                      isNext.value = false;
                      projectEvaluated.value = ''
                      templateId.value = ''
                      enableChoose.value = true
                      emit('getData')
                      getData()
                      changeTemplate(templateId.value)
                    }
                  })
                } else {
                  console.error('提交表格失败')
                }
              })
            } else {
              isShowDialog.value = true
            }
          }
        }
    )
  }
}

function createTemplate() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      formTemplate.fields = showTemplateData.value
      saveTemplate(formTemplate).then(data => {
        if (data.code == 200) {
          templateId.value = data.template
          ElMessage.success({
            message: "创建模板成功！"
          })
          IntegrateTableData()
          saveTable(formData).then((res) => {
            if (res.code == 200) {
              ElMessage.success({
                message: "评估已完成！"
              })
              //返回创建的表格的id
              let tableId = res.table
              //存储Evaluation,修改项目Evaluation
              evaluate({
                "divisionId": projectEvaluated.value,
                "tableId": tableId,
              }).then((res) => {
                if (res.code == 200) {
                  isShowDialog.value = false
                  formData.tableName = ''
                  formData.brief = ''
                  formData.templateId = ''
                  isNext.value = false;
                  projectEvaluated.value = ''
                  templateId.value = ''
                  enableChoose.value = true
                  emit('getData')
                  getData()
                  changeTemplate(templateId.value)
                }
              })
            } else {
              console.error('提交表格失败')
            }
          })
        } else {
          console.error('创建失败')
        }
      })
    } else {
      console.error('验证失败');
    }
  });
}

const formRules = ref({
  templateName: [
    {required: true, message: '模板名称不能为空', trigger: 'blur'}
  ],
  templateType: [
    {required: true, message: '模板类别不能为空', trigger: 'blur'}
  ],
  tableName: [
    {required: true, message: '表格名称不能为空', trigger: 'blur'}
  ]
});
const formRef = ref<InstanceType<typeof ElForm>>();

function addField() {
  isAddField.value = true
}

function deleteField(data1: any, data2: any, data3: any, index1: any, index2: any, index3: any) {
  ElMessageBox.confirm("确定删除该字段?", "提示:" + data3.fieldName, {
    cancelButtonText: "取消",
    confirmButtonText: "确定",
    type: "warning",
  }).then(async () => {
    if (checkArray.value.length == 1) {
      ElMessage.error({message: "至少包含一个字段！"})
    } else {
      data2.splice(index3, 1);
      if (data2.length == 0) {
        data1.splice(index2, 1);
        if (data1.length == 0) {
          showTemplateData.value.splice(index1, 1);
        }
      }
      checkArray.value = extractFieldIds(showTemplateData.value);
      nextTick(() => {
        if (treeRefDialog.value) {
          treeRefDialog.value!.setCheckedKeys(checkArray.value);
        }
      });
    }
  })
}

onMounted(() => {
  getData();
});
</script>

<style scoped>

:deep( .el-collapse-item__header ) {
  font-size: large;
}

:deep(.el-collapse-item__header.is-active ) {
  font-size: large;
  border-bottom-color: transparent;
}
</style>
