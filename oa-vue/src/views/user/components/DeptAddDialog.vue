<template>

  <el-form :model="form" :rules="formRules" ref="formRef">
    <el-descriptions
        v-loading="loading"
        :column="2"
        :direction="'horizontal'"
        border
        label-width="150px"
        style="width: 100%; height: 100%"
    >
      <template #title>
        <el-col style="display: flex; flex-direction: column; justify-content: start">
          <el-text>
            上级部门:{{ props.nodeInfo.deptName }}
          </el-text>
        </el-col>
      </template>

      <template #extra>
        <el-row>
          <el-button type="warning" @click="cancel">取消</el-button>
          <el-button type="primary" @click="submit" style="margin-left: 10px">创建</el-button>
        </el-row>
      </template>

      <el-descriptions-item :span="1" width="50%">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <House/>
            </el-icon>
            <el-text style="width: 70%">部门名称</el-text>
          </div>
        </template>
        <el-form-item prop="deptName">
          <el-input v-model="form.deptName" style="width: 250px;line-height: 20px" placeholder="请输入部门名称">
          </el-input>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="1" width="50%">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Filter/>
            </el-icon>
            部门类型
          </div>
        </template>
        <el-form-item prop="deptType">
          <el-select v-model="form.deptType"
                     clearable
                     filterable
                     style="width: 250px;line-height: 20px"
          >
            <el-option
                v-for="item in deptTypeOptions"
                :key="item.code"
                :label="item.deptType"
                :value="item.code"
                :disabled="item.code==0"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="1" v-if="form.deptType == 3">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Finished/>
            </el-icon>
            业务线编号
          </div>
        </template>
        <el-form-item prop="lobSerial">
          <el-input placeholder="请输入业务线编号" v-model="form.lobSerial" style="width: 250px;line-height: 20px">
          </el-input>
        </el-form-item>
      </el-descriptions-item>

<!--      <el-descriptions-item :span="1" v-if="form.deptType == 3">-->
<!--        <template #label>-->
<!--          <div class="cell-item">-->
<!--            <el-icon :style="iconStyle">-->
<!--              <Rank/>-->
<!--            </el-icon>-->
<!--            业务方向-->
<!--          </div>-->
<!--        </template>-->
<!--        <el-form-item prop="lobDirection">-->
<!--          <el-input placeholder="请输入业务方向" v-model="form.lobDirection" style="width: 250px;line-height: 20px">-->
<!--          </el-input>-->
<!--        </el-form-item>-->
<!--      </el-descriptions-item>-->

      <el-descriptions-item :span="1">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Avatar/>
            </el-icon>
            部门经理
          </div>
        </template>
        <el-form-item prop="manager">
          <el-select v-model="form.manager"
                     clearable
                     filterable
                     style="width: 250px;line-height: 20px"
          >
            <el-option
                v-for="item in userOptions"
                :key="item.userId"
                :label="item.realName"
                :value="item.userId"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="1">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <UserFilled/>
            </el-icon>
            部门成员
          </div>
        </template>
        <el-form-item prop="member">

          <el-select v-model="form.member"
                     clearable
                     collapse-tags
                     collapse-tags-tooltip
                     multiple
                     filterable
                     style="width: 250px;line-height: 20px; "
          >
            <el-option
                v-for="item in userOptions"
                :key="item.userId"
                :value="item.userId"
                :label="item.realName"
                :disabled="item.userId == form.manager"
            >
              <span style="float: left">{{ item.realName }}</span>
              <span
                  style="float: right; color: var(--el-text-color-secondary); font-size: 13px; margin-left: 8px">
                                {{ getOriginDept(item.deptId) }}
                          </span>
            </el-option>
          </el-select>
        </el-form-item>
      </el-descriptions-item>
      <el-descriptions-item :span="1" v-if="form.deptType == 3">

      </el-descriptions-item>
      <el-descriptions-item :span="2">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Operation/>
            </el-icon>
            部门职能
          </div>
        </template>
        <el-form-item prop="func">
          <el-tooltip
              effect="dark"
              content="输入后回车保存"
              placement="right-start"
          >
            <el-input-tag
                v-model="form.func"
                clearable
                draggable
                style="width: 835px; max-height: 100px"
                placeholder="输入后回车保存">
            </el-input-tag>
          </el-tooltip>
        </el-form-item>
      </el-descriptions-item>

      <el-descriptions-item :span="2">
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <ChatLineRound/>
            </el-icon>
            部门简介
          </div>
        </template>
        <el-form-item prop="brief">
          <div style="max-height: 200px">
            <el-input v-model="form.brief"
                      type="textarea"
                      style="width: 835px; max-height: 150px; overflow: auto;"
            >
            </el-input>
          </div>

        </el-form-item>
      </el-descriptions-item>

    </el-descriptions>
  </el-form>
</template>

<script setup lang="ts">


import {computed, onMounted, reactive, ref, watch} from "vue";
import {type ElForm, ElMessage} from "element-plus";
import {
  Avatar,
  ChatLineRound,
  Filter,
  Finished,
  House,
  Operation,
  Rank,
  User,
  UserFilled
} from "@element-plus/icons-vue";
import {getSampleUser, saveUser} from "@/api/UserApi";
import {getAllDepts, saveDept} from "@/api/DeptApi";

const props = defineProps<{
  nodeInfo: any;
}>()

const emit = defineEmits(['close'])

const loading = ref<boolean>(false)

const deptInfos = ref<any>();

const formRef = ref<InstanceType<typeof ElForm>>();


const form = reactive<{
  deptName: string,
  deptType: number,
  manager: string,
  func: string[],
  brief: string,
  superId: string,
  member: string[],
  lobSerial?: string,
  lobDirection?: string
}>({
      deptName: '',
      deptType: 10,
      manager: '',
      func: [],
      brief: '',
      superId: '',
      member: [],
      lobSerial: '',
      lobDirection: ''
    }
)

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

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
      deptId: string;
    }[]
>([]);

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

const validate_lobSerial = (rule: any, value: string, callback: any) => {
  if (form.deptType == 3) {
    if (value == '') {
      return callback(new Error('业务线编号不能为空！'));
    } else {
      return callback();
    }
  } else {
    return callback();
  }
};

const formRules = ref({
  deptName: [
    {required: true, message: '部门名称不能为空！', trigger: 'blur'}
  ],
  deptType: [
    {required: true, message: '部门类型不能为空！', trigger: 'blur'}
  ],
  lobSerial: [{validator: validate_lobSerial, trigger: 'blur'}],

  // manager: [
  //   {required: true, message: '部门负责人不能为空！', trigger: 'blur'}
  // ],
  // member: [
  //   {required: true, message: '部门成员不能为空！', trigger: 'blur'}
  // ],
});

function getOriginDept(deptId: string) {
  return deptInfos.value.find((dept: any) => dept.deptId === deptId)?.deptName
}

function cancel() {
  emit('close')
}

function submit() {
  formRef.value?.validate((valid: boolean) => {
    if (valid) {
      form.superId = props.nodeInfo.deptId;
      saveDept(form).then(res => {
        if (res.code == 200) {
          ElMessage.success("创建部门成功！")
          emit('close')
        }
      })
    } else {
      console.error('验证失败')
    }

  })
}

function initData() {
  getAllDepts({extra:[]}).then((res) => {
    if (res.code === 200) {
      deptInfos.value = res.list;
    }
  })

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
  })

}

onMounted(() => {
  initData();
})

watch(() => props.nodeInfo, (newVal) => {
  initData();
})
</script>


<style scoped lang="scss">
.cell-item {
  display: flex;
  align-items: center;
  width: 150px;
}


</style>