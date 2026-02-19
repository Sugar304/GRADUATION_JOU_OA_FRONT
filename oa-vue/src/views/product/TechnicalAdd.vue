<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product' }"> 产品介绍</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/technical/add' }">
          <div style="font-weight: bolder; color: #41b883">技术添加</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>

    <el-col class="content">
      <CustomTitle color="#000000" title="技术信息"/>
      <el-card style="width: 100%;margin-top: 10px">
        <el-form :model="form" label-width="150px" label-position="right" :rules="formRules"
                 ref="formRef">
          <el-row style="width: 100%">
            <el-row style="width: 100%">
              <el-form-item label="所属项目" style="margin-bottom: 30px" prop="divisionId">
                <el-select style="width: 200px" clearable filterable placeholder="请选择所属项目"
                           v-model="form.divisionId">
                  <el-option v-for="item in projectData" :key="item.divisionId" :value="item.divisionId"
                             :label="item.projectName"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="硬件平台" style="margin-bottom: 30px" prop="hardwareId">
                <el-select style="width: 200px" clearable filterable placeholder="请选择硬件平台"
                           v-model="form.hardwareId">
                  <el-option v-for="item in hardwareData" :key="item.hardwareId" :value="item.hardwareId"
                             :label="item.hardware"></el-option>
                </el-select>
              </el-form-item>
            </el-row>
            <el-row style="width: 100%">
              <el-form-item label="器件类型" style="margin-bottom: 30px" prop="componentType">
                <el-row style="display: flex; align-items: center;">
                  <el-select style="width: 200px" clearable filterable placeholder="请选择器件类型"
                             v-model="componentTypeChoose" @change="typeChange">
                    <el-option v-for="item in componentTypeData" :key="item.componentTypeId" :value="item.componentTypeId"
                               :label="item.componentType"></el-option>
                  </el-select>
                  <el-button type="primary" :icon="Plus" circle style="margin-left: 10px" @click="openDialog" />
                </el-row>
              </el-form-item>
              <el-form-item label="器件" style="margin-bottom: 30px" prop="componentId">
                <el-select style="width: 200px;" clearable filterable placeholder="请选择器件"
                           v-model="form.componentId">
                  <el-option v-for="item in componentData" :key="item.componentId" :value="item.componentId"
                             :label="item.componentName"></el-option>
                </el-select>
              </el-form-item>
            </el-row>
            <el-form-item label="OH版本" style="margin-bottom: 30px" prop="ohVersion">
              <el-input style="width: 200px" clearable filterable placeholder="请填写OH版本"
                        v-model="form.ohVersion"></el-input>
            </el-form-item>
            <el-form-item label="内核版本" style="margin-bottom: 30px" prop="kernelVersion">
              <el-input style="width: 200px" clearable filterable placeholder="请填写内核版本"
                        v-model="form.kernelVersion"></el-input>
            </el-form-item>
            <el-form-item label="通信接口" style="margin-bottom: 30px" prop="interface_comm">
              <el-input style="width: 200px" clearable filterable placeholder="请填写通信接口"
                        v-model="form.interface_comm"></el-input>
            </el-form-item>
            <el-form-item label="备注" style="margin-bottom: 30px" prop="brief">
              <el-input style="width: 200px" clearable placeholder="请填写备注" v-model="form.brief"></el-input>
            </el-form-item>
            <el-form-item label="功能是否可用" style="margin-bottom: 30px" prop="status">
              <el-select style="width: 200px" clearable filterable placeholder="请选择功能是否可用"
                         v-model="form.status">
                <el-option v-for="item in useTab" :key="item.name" :value="item.value" :label="item.name"></el-option>
              </el-select>
            </el-form-item>
          </el-row>
        </el-form>
        <el-row style="width: 100%;justify-content: end">
          <el-button type="success" size="default" @click="submit">创建</el-button>
        </el-row>
      </el-card>
    </el-col>

    <el-dialog v-model="dialogVisible" title="新增器件" width="30%">
      <el-form :model="dialogForm" label-width="120px" :rules="dialogRules" ref="dialogFormRef">
        <el-form-item label="器件类型" prop="componentType">
          <el-select
              v-model="dialogForm.componentType"
              placeholder="请选择器件类型"
              filterable
              allow-create
              default-first-option
          >
            <el-option
                v-for="item in componentTypeData"
                :key="item.componentTypeId"
                :label="item.componentType"
                :value="item.componentType"
            />
          </el-select>
        </el-form-item>

        <div v-for="(device, index) in dialogForm.devices" :key="index" class="device-item">
          <el-divider v-if="index > 0" />
          <el-row :gutter="20">
            <el-col :span="20">
              <el-form-item
                  :label="'器件 ' + (index + 1)"
                  :prop="'devices.' + index + '.componentName'"
                  :rules="dialogRules['devices.0.componentName']"
              >
                <el-input v-model="device.componentName" placeholder="请输入器件"/>
              </el-form-item>
              <el-form-item
                  :label="'主要特性'"
                  :prop="'devices.' + index + '.features'"
                  :rules="dialogRules['devices.0.features']"
              >
                <el-input v-model="device.features" type="textarea" placeholder="请输入主要特性"/>
              </el-form-item>
            </el-col>
            <el-col :span="4" class="delete-btn">
              <el-button
                  type="danger"
                  circle
                  @click="removeDevice(index)"
                  :icon="Delete"
                  v-if="dialogForm.devices.length > 1"
              />
            </el-col>
          </el-row>
        </div>

        <el-form-item>
          <el-button type="primary" @click="addDevice" :icon="Plus">添加器件</el-button>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitDialog">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

import {ArrowRight, Plus, Delete} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {onMounted, reactive, ref} from "vue";
import {type ElForm, ElMessage} from "element-plus";
import {getComponentType, saveTechnical, getComponentList,saveOrUpdateWithFeatures} from "@/api/TechnicalApi"
import {getSampleProject} from "@/api/ProjectApi";
import {getSampleHardWare} from "@/api/HardwareApi";
import {useRouter} from "vue-router";

interface technicalItem {
  technicalId: string;
  divisionId: string;
  hardwareId: string;
  componentId: string;
  ohVersion: string;
  kernelVersion: string;
  interface_comm: string;
  brief: string;
  status: string;
}

const projectData = ref<any[]>([])
const hardwareData = ref<any[]>([])
const componentTypeData = ref<any[]>([])
const componentData = ref<any>([])
const componentTypeChoose = ref<string>("")
const componentDescription = ref<string>("")
const $router = useRouter();
const formType = reactive<{
  extra: any[]
}>({
  extra: [],
});

const useTab = [{name: "YES", value: 1}, {name: "NO", value: 2}]
const form = reactive<technicalItem>({
  technicalId: '',
  divisionId: '',
  hardwareId: '',
  componentId: '',
  ohVersion: '',
  kernelVersion: '',
  interface_comm: '',
  brief: '',
  status: ''
})
const formRef = ref<InstanceType<typeof ElForm>>();
const formRules = ref({
  divisionId: [
    {required: true, message: '项目名称不能为空', trigger: 'blur'}
  ],
  hardwareId: [
    {required: true, message: '硬件平台不能为空', trigger: 'blur'}
  ],
  componentId: [
    {required: true, message: '所属器件不能为空', trigger: 'blur'}
  ],
  ohVersion: [
    {required: true, message: 'OH版本不能为空', trigger: 'blur'}
  ],
  kernelVersion: [
    {required: true, message: '内核版本不能为空', trigger: 'blur'}
  ],
  interface_comm: [
    {required: true, message: '通信接口不能为空', trigger: 'blur'}
  ],
  status: [
    {required: true, message: '可用状态不能为空', trigger: 'blur'}
  ],
});

const dialogVisible = ref(false)
const dialogFormRef = ref<InstanceType<typeof ElForm>>()
const dialogForm = reactive({
  componentType: '',
  devices: [{componentName: '', features: ''}],
})
const dialogRules = {
  componentType: [
    { required: true, message: '请输入器件类型', trigger: 'blur' },
    { max: 50, message: '器件类型长度不能超过50个字符', trigger: 'blur' }
  ],
  'devices.0.componentName': [
    { required: true, message: '请输入器件名称', trigger: 'blur' },
    { max: 50, message: '器件名称长度不能超过50个字符', trigger: 'blur' }
  ],
  'devices.0.features': [
    { required: true, message: '请输入主要特性', trigger: 'blur' },
    { max: 200, message: '主要特性长度不能超过200个字符', trigger: 'blur' }
  ]
}

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      saveTechnical(form).then(res => {
        if (res.code === 200) {
          ElMessage.success({
            message: "创建成功！"
          })
          $router.push({path: "/home/product"});
        }
      })
    } else {
      console.error('创建失败');
    }
  });
}

function typeChange(value: string) {
  if (value) {
    formType.extra = []
    formType.extra.push({
      type: 'equal',
      field: 'componentType',
      value: value
    })
    getComponentList(formType).then((res) => {
      if (res.code == 200) {
        componentData.value = res.list
      }
    })
  } else {
    componentData.value = []
    form.componentId = ""
  }
}

function getSelectData() {
  getSampleHardWare({
    extra: [
      {
        type: "ne",
        field: "divisionStatus",
        value: -1,
      },
    ],
  }).then(res => {
    if (res.code == 200) {
      hardwareData.value = res.list
    }
  })
}

function getProjectOptions() {
  getSampleProject({
    extra: [
      {
        type: "ne",
        field: "divisionStatus",
        value: -1,
      },
    ],
  }).then((res) => {
    if (res.code === 200) {
      projectData.value = res.list;
    }
  });
}

function getComponentOptions() {
  getComponentType({
    extra: [
      {
        type: "ne",
        field: "divisionStatus",
        value: -1,
      },
    ],
  }).then((res) => {
    if (res.code === 200) {
      componentTypeData.value = res.list
    }
  })
}

const openDialog = () => {
  dialogVisible.value = true
  dialogForm.componentType = ''
  dialogForm.devices = [{componentName: '', features: ''}]
}

const submitDialog = async () => {
  try {
    const valid = await dialogFormRef.value?.validate()
    if (valid) {
      if (!dialogForm.devices.length) {
        ElMessage.warning('请至少添加一个器件')
        return
      }

      // 先检查是否已存在相同的器件类型
      let typeId = null
      const existingType = componentTypeData.value.find(
          item => item.componentType.toLowerCase() === dialogForm.componentType.toLowerCase()
      )

      if (existingType) {
        // 如果类型已存在，使用现有的typeId
        typeId = existingType.componentTypeId
      } else {
        // 如果类型不存在，先创建新的类型
        const createTypeResponse = await saveOrUpdateWithFeatures({
          componentType: dialogForm.componentType,
          componentName: dialogForm.devices[0].componentName,  // 使用第一个器件的名称
          features: dialogForm.devices[0].features            // 使用第一个器件的特性
        })

        if (createTypeResponse.code === 200) {
          // 重新获取类型列表
          const typeResponse = await getComponentType({
            extra: [
              {
                type: "ne",
                field: "divisionStatus",
                value: -1,
              },
            ],
          })

          if (typeResponse.code === 200) {
            componentTypeData.value = typeResponse.list
            // 查找新创建的类型
            const newType = componentTypeData.value.find(
                item => item.componentType.toLowerCase() === dialogForm.componentType.toLowerCase()
            )
            if (newType) {
              typeId = newType.componentTypeId
            } else {
              throw new Error('无法在更新后的列表中找到新创建的器件类型')
            }
          } else {
            throw new Error('获取更新后的类型列表失败')
          }
        } else {
          throw new Error(createTypeResponse.msg || '创建器件类型失败')
        }
      }

      // 确保获取到了有效的typeId
      if (!typeId) {
        throw new Error('无法获取器件类型ID')
      }

      // 如果有多个器件，创建其余的器件
      if (dialogForm.devices.length > 1) {
        const savePromises = dialogForm.devices.slice(1).map(device => {
          return saveOrUpdateWithFeatures({
            componentTypeId: typeId,
            componentType: dialogForm.componentType,
            componentName: device.componentName,
            features: device.features
          })
        })

        await Promise.all(savePromises)
      }

      ElMessage.success('添加成功')
      dialogVisible.value = false
      // 刷新数据
      await getComponentOptions()
      componentTypeChoose.value = ''
      form.componentId = ''
      dialogForm.componentType = ''
      dialogForm.devices = [{componentName: '', features: ''}]
    }
  } catch (error: any) {
    console.error('Error in submitDialog:', error)
    ElMessage.error('添加失败：' + (error.message || '未知错误'))
  }
}

const addDevice = () => {
  dialogForm.devices.push({componentName: '', features: ''})
}

const removeDevice = (index: number) => {
  dialogForm.devices.splice(index, 1)
}

onMounted(() => {
  getSelectData()
  getProjectOptions()
  getComponentOptions()
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 95%;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: 80%;
    padding: 12px;

  }
}
</style>