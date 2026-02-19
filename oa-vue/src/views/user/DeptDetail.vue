<template>
  <div class="container-deptDetail">
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item :to="{ path: '/home' }">
        主页
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/dept' }">
        部门管理
      </el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/home/dept/deptDetail' }">
        <div style="font-weight: bolder; color: #41b883">部门详情</div>
      </el-breadcrumb-item>
    </el-breadcrumb>
    <div class="main">
      <CustomTitle title="部门详情" color=""/>
      <el-card>
        <el-row style="width: 100%; height: 100%; justify-content: space-between">
          <el-form :model="form" label-width="auto" style="flex: 1; height: 100%">
            <el-form-item label="部门名称">
              <el-input v-model="form.deptName" :disabled="disabled" style="width: 200px"></el-input>
            </el-form-item>
<!--            <el-form-item label="部门类型">-->
<!--              <el-select v-model="form.deptType"-->
<!--                         clearable-->
<!--                         filterable-->
<!--                         :disabled="disabled"-->
<!--                         style="width: 200px">-->
<!--                <el-option-->
<!--                    v-for="item in deptTypeOptions"-->
<!--                    :key="item.code"-->
<!--                    :label="item.deptType"-->
<!--                    :value="item.code"-->
<!--                    :disabled="item.code==3"-->
<!--                >-->
<!--                </el-option>-->
<!--              </el-select>-->
<!--            </el-form-item>-->
            <el-form-item label="部门经理" style="display: flex; flex-direction: row; align-items: center">
              <span v-if="disabled && form.manager">{{ userOptions.find(item => item.userId == form.manager)?.realName }}</span>
              <span v-if="disabled && !form.manager">暂无</span>
              <el-select v-else-if="!disabled" v-model="form.manager" :props="props" node-key="userId" filterable clearable
                         style="width: 200px">
                <el-option v-for="item in userOptions" :key="item.userId" :label="item.realName"
                           :value="item.userId"/>
              </el-select>
            </el-form-item>
            <el-form-item label="父部门">
              <span v-if="form.superId">{{ form.superName }}</span>
              <span v-else>无</span>
            </el-form-item>
            <el-form-item label="部门简介">
              <el-input v-model="form.brief" :disabled="disabled" type="textarea" :max="1000" style="width: 500px"/>
            </el-form-item>
            <el-form-item label="部门职能">
              <el-tag v-for="(func, index) in form.func" :key="func" :closable="!disabled"
                      @close="form.func.splice(index, 1)" :type="getFuncType()" style="margin-left: 5px;">
                {{ func }}
              </el-tag>
              <el-tag v-if="disabled && !form.func.length" type="info">NAN</el-tag>
              <el-input v-if="!disabled && inputVisible" ref="InputRef" :minlength="1" v-model="inputValue" class="w-20"
                        size="small" @keyup.enter="handleInputConfirm" style="margin-left: 10px; width: 100px"/>
              <el-button v-if="!disabled && !inputVisible" class="button-new-tag" size="small"
                         style="margin-left: 10px;"
                         @click="showInput">
                + New Tag
              </el-button>
            </el-form-item>
            <el-form-item label="部门地址">
              <div style="display: flex; flex-direction: column; width: 20%;">
                <!-- 使用 Cascader 替代两个 Select -->
                <el-cascader
                    v-model="form.city"
                    :options="addressOptions"
                    :props="{ expandTrigger: 'hover', value: 'value', label: 'label', children: 'children' }"
                    style="width: 100%;"
                    placeholder="请选择工作地点"
                    :disabled="disabled"
                    clearable
                    @change="onAddressChange"
                ></el-cascader>
              </div>
            </el-form-item>


            <el-form-item label="部门人数">
              <el-input v-model="members.totalCount" loading :disabled="disabled" type="number"
                        style="width: 120px;"/>
            </el-form-item>
            <el-form-item label="直系子部门">
              <el-tag v-for="item in form.childDepts" loading :disabled="disabled" type="number"
                      style="max-width: 120px; margin-left: 8px; margin-top: 4px">{{ item.deptName }}
              </el-tag>
            </el-form-item>
            <el-form-item label="非直系子部门">
              <el-tag v-for="item in form._childDepts" loading :disabled="disabled" type="number"
                      style="max-width: 120px; margin-left: 8px; margin-top: 4px">{{ item.deptName }}
              </el-tag>
            </el-form-item>
          </el-form>
          <el-row>
            <el-button v-if="disabled" type="primary" style="max-width: 80px" @click="disabled = false">修改</el-button>
            <el-row v-else>
              <el-button type="warning" style="max-width: 80px" @click="cancel">退出修改</el-button>
              <el-button type="primary" style="max-width: 80px" @click="submit">提交</el-button>
            </el-row>
          </el-row>
        </el-row>
      </el-card>
      <div style="margin-top: 25px;">
        <CustomTitle title="部门成员" color=""/>
        <el-card>
          <el-collapse style="width: 100%;">
            <el-collapse-item title="部门成员" name="1">
              <el-row style="width: 100%; justify-content: end">
                <el-button type="primary" @click="addUser()">添加</el-button>
              </el-row>
              <el-table :data="members.list" border stripe v-loading="loading_members" fit
                        size="small"
                        style="margin-top: 7px; width: 100%; height: 370px" @selection-change="handleSelectionChange">
                <el-table-column
                    prop="username"
                    label="工号"
                    align="center"
                    min-width="80"
                >
                </el-table-column>
                <el-table-column
                    prop="realName"
                    label="姓名"
                    align="center"
                    min-width="70"
                >
                </el-table-column>

                <el-table-column
                    prop="realName"
                    label="性别"
                    align="center"
                    min-width="50"
                >
                  <template #default="scope">
                    <el-row style="align-items: center; width: 100%; height: 20px">
                      <el-icon v-if="scope.row.gender" :color="'#00c1fd'">
                        <Male/>
                      </el-icon>
                      <el-icon v-else :color="'#f59eff'">
                        <Female/>
                      </el-icon>
                      <el-text
                          :style="{marginLeft: '5px', textAlign: 'center', fontSize: '13px', fontWeight: 'bold', color: scope.row.gender === 1 ? '#00c1fd' : '#f59eff'}">
                        {{ scope.row.gender === 1 ? '男' : '女' }}
                      </el-text>
                    </el-row>
                  </template>
                </el-table-column>


                <el-table-column
                    prop="age"
                    label="年龄"
                    align="center"
                >
                </el-table-column>


                <el-table-column
                    prop="email"
                    label="邮箱"
                    align="center"
                >
                </el-table-column>
                <el-table-column
                    prop="telephone"
                    label="手机"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="officeAddress"
                    label="办公地址"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="homeAddress"
                    label="家庭住址"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="dept.deptName"
                    label="部门"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="status"
                    label="状态"
                    align="center"
                >
                  <template v-slot:default="scope">
                    <el-tag type="primary" v-if="scope.row.status === 1">
                      正常
                    </el-tag>
                    <el-tag type="danger" v-else-if="scope.row.status === 0">
                      离职
                    </el-tag>
                    <el-tag type="warning" v-else-if="scope.row.status === 2">
                      借调
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column
                    align="center"
                    prop="opeation"
                    label="操作"
                    width="150"
                    fixed="right"
                >
                  <template v-slot:default="scope">
                    <el-button size="small">详情</el-button>
                    <!--                    <el-button size="small" type="warning">删除</el-button>-->
                  </template>
                </el-table-column>
              </el-table>
              <el-row
                  style="width: 100%; padding-left: 20px; padding-right: 20px; justify-content: end; margin-top: 20px;">
                <el-pagination v-model:current-page="pageQuery_local.page" v-model:page-size="pageQuery_local.limit"
                               :page-sizes="pageSizes"
                               :total="members.totalCount" :small="true" :background="true"
                               layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                               @size-change="handleSizeChange"/>
              </el-row>
            </el-collapse-item>
            <el-collapse-item title="子部门成员" name="2">
              <el-table :data="childMembers.list" border stripe v-loading="loading_members_child" fit
                        size="small"
                        style="margin-top: 20px; width: 100%; height: 370px" @selection-change="handleSelectionChange">
                <el-table-column
                    prop="username"
                    label="工号"
                    align="center"
                    min-width="80"
                >
                </el-table-column>
                <el-table-column
                    prop="realName"
                    label="姓名"
                    align="center"
                    min-width="70"
                >
                </el-table-column>

                <el-table-column
                    prop="realName"
                    label="性别"
                    align="center"
                    min-width="50"
                >
                  <template #default="scope">
                    <el-row style="align-items: center; width: 100%; height: 20px">
                      <el-icon v-if="scope.row.gender" :color="'#00c1fd'">
                        <Male/>
                      </el-icon>
                      <el-icon v-else :color="'#f59eff'">
                        <Female/>
                      </el-icon>
                      <el-text
                          :style="{marginLeft: '5px', textAlign: 'center', fontSize: '13px', fontWeight: 'bold', color: scope.row.gender === 1 ? '#00c1fd' : '#f59eff'}">
                        {{ scope.row.gender === 1 ? '男' : '女' }}
                      </el-text>
                    </el-row>
                  </template>
                </el-table-column>

                <el-table-column
                    prop="age"
                    label="年龄"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="email"
                    label="邮箱"
                    align="center"
                >
                </el-table-column>
                <el-table-column
                    prop="telephone"
                    label="手机"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="officeAddress"
                    label="办公地址"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="homeAddress"
                    label="家庭住址"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="dept.deptName"
                    label="部门"
                    align="center"
                >
                </el-table-column>

                <el-table-column
                    prop="status"
                    label="状态"
                    align="center"
                >
                  <template v-slot:default="scope">
                    <el-tag type="primary" v-if="scope.row.status === 1">
                      正常
                    </el-tag>
                    <el-tag type="danger" v-else-if="scope.row.status === 0">
                      离职
                    </el-tag>
                    <el-tag type="warning" v-else-if="scope.row.status === 2">
                      借调
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column
                    align="center"
                    prop="opeation"
                    label="操作"
                    width="150"
                    fixed="right"
                >
                  <template v-slot:default="scope">
                    <el-button size="small">详情</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-row
                  style="width: 100%; padding-left: 20px; padding-right: 20px; justify-content: end; margin-top: 20px;">
                <el-pagination v-model:current-page="pageQuery_child.page" v-model:page-size="pageQuery_child.limit"
                               :page-sizes="pageSizes"
                               :total="childMembers.totalCount" :small="true" :background="true"
                               layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                               @size-change="handleSizeChange"/>
              </el-row>
            </el-collapse-item>
          </el-collapse>
        </el-card>
      </div>
    </div>

    <el-dialog v-model="dialogVisible"
               :show-close="false"
               :draggable="true"
               center
               :close-on-click-modal="false"
               :close-on-press-escape="false"
               style="width: fit-content; border-radius: 10px">
      <template #header="{ close, titleId, titleClass }">
        部门成员编辑
      </template>
      <el-col>
        <el-transfer
            v-model="users"
            style="text-align: left; display: inline-block;"
            filterable
            :filter-method="filterMethod"
            :props="{
              key: 'userId',
              label: 'label',
              disabled: false
            }"
            :left-default-checked="[2, 3]"
            :right-default-checked="[1]"
            :titles="['全部成员', '本部门成员']"
            :button-texts="['To left', 'To right']"
            :format="{
              noChecked: '${total}',
              hasChecked: '${checked}/${total}',
            }"
            :data="userOptions"
            @change="handleChange"
        >
          <template #default="{ option }">
            <el-tooltip :content="`工号: ${option.username}`" placement="right">
              <el-text style="font-size: 13px">{{ option.realName }}</el-text>
            </el-tooltip>
          </template>
        </el-transfer>
      </el-col>
      <template #footer="{ close }">
        <el-row style="width: 100%;">
          <el-col :span="12">
            <el-button size="small" type="warning" @click="cancelDialog">取消</el-button>
          </el-col>
          <el-col :span="12">
            <el-button size="small" type="primary" @click="confirmDialog">确认</el-button>
          </el-col>
        </el-row>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import {ref, reactive, onMounted, nextTick, computed} from 'vue'
import {useRouter} from 'vue-router'
import https from '@/utils/Https';
import {ElMessage, ElMessageBox, ElLoading, ElInput} from 'element-plus'
import {ArrowRight, Male, Timer} from '@element-plus/icons-vue'
import CommonUtil from '@/utils/CommonUtil';
import {infoDept, saveDeptMembers, updateDept} from "@/api/DeptApi";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {getSampleUser, listUsers} from "@/api/UserApi";
import cityEntity, {prov_city} from "@/utils/Constants";


const $router = useRouter()

const disabled = ref(true)

const loading_members = ref(true)

const loading_members_child = ref(true)

const deleteIds = ref<string[]>([])

const props = ref({
  label: 'memberName'
})

const input_memberName = ref('')

let rawData: any = null

const form = reactive<{
  deptId: string,
  deptName: string,
  manager: any | null,
  superId: string,
  superName: string,
  deptType: number,
  func: string[],
  brief: string,
  superDept: any | null
  city: string[]
  childDepts: any[],
  _childDepts: any[]
}>({
  deptId: '',
  deptName: '',
  manager: null,
  superId: '',
  superName: '',
  deptType: 0,
  func: [],
  brief: '',
  superDept: null,
  city:[],
  childDepts: [],
  _childDepts: []
})

const members = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[]
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
})
const childMembers = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[]
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
})

//提交查询数据
const pageQuery_local = reactive<{
  page: number,
  limit: number,
  extra: Array<any>
}>({
  page: 1,
  limit: 10,
  extra: []
})

const pageQuery_child = reactive<{
  page: number,
  limit: number,
  extra: Array<any>
}>({
  page: 1,
  limit: 10,
  extra: []
})

const pageSizes = ref([
  10, 20, 30, 40, 50
])


const inputValue = ref('')
const inputVisible = ref(false)
const InputRef = ref<InstanceType<typeof ElInput>>()

const userOptions = ref<any[]>([])

const dialogVisible = ref<boolean>(false)

const users = ref<string[]>([])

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


const getFuncType = () => {
  const types = ['primary', 'success', 'warning', 'danger']
  return types[Math.floor(Math.random() * 4)]
}

const handleChange = (
    value: number[] | string[],
    direction: 'left' | 'right',
    movedKeys: string[] | number[]
) => {
  console.log(value, direction, movedKeys)
}

const filterMethod = (query: any, item: any) => {
  return item.realName.toLowerCase().includes(query.toLowerCase());
}

// 状态管理
const selectedAddress = ref<string[]>([]);
const templateUser = reactive({
  officeAddress: '', // 这里假设这是你要绑定的城市值
});
const addressOptions = transformCityData(prov_city);


// 计算属性与方法
function onAddressChange(value: string[]) {
  if (value && value.length > 1) {
    templateUser.officeAddress = value[1];// 更新城市值
    return templateUser.officeAddress
  }
}

function transformCityData(data: cityEntity[]): any[] {
  const result: { [key: string]: any } = {};
  data.forEach(item => {
    if (!result[item.provName]) {
      result[item.provName] = { value: item.provName, label: item.provName, children: [] };
    }
    result[item.provName].children.push({ value: item.cityName, label: item.cityName });
  });
  return Object.values(result);
}

function addUser() {
  dialogVisible.value = true;
}

function listMember() {
  loading_members.value = true
  pageQuery_local.extra = [
    {
      type: 'equal',
      field: 'deptId',
      value: form.deptId
    }
  ]
  listUsers(pageQuery_local).then(res_ => {
    if (res_.code === 200) {
      members.currPage = res_.page.currPage;
      members.totalCount = res_.page.totalCount;
      members.pageSize = res_.page.pageSize;
      members.list = res_.page.list;
    }
    loading_members.value = false
  })
}

function getUserOptions() {
  let userFilter;
  if (!form.manager) {
    userFilter = [
      {

        field: 'status',
        type: 'in',
        value: [1, 2]
      }
    ]
  } else {
    userFilter = [
      {
        type: 'or',
        value: [{
          field: 'status',
          type: 'in',
          value: [1, 2]
        }, {
          field: "userId",
          type: 'equal',
          value: form.manager.userId
        }],
      }
    ]
  }
  getSampleUser(userFilter).then((res) => {
    if (res.code === 200) {
      userOptions.value = res.list
    }
  })
}

function listChildMember() {
  loading_members_child.value = true
  const depts = [...form.childDepts, ...form._childDepts].map(item => item.deptId)
  if (!depts || !depts.length) {
    childMembers.currPage = 0;
    childMembers.totalCount = 0;
    childMembers.pageSize = 0;
    childMembers.list = [];
    loading_members_child.value = false
    return
  }
  pageQuery_child.extra = [
    {
      type: 'in',
      field: 'deptId',
      value: depts
    }
  ]
  listUsers(pageQuery_child).then(res_ => {
    if (res_.code === 200) {
      childMembers.currPage = res_.page.currPage;
      childMembers.totalCount = res_.page.totalCount;
      childMembers.pageSize = res_.page.pageSize;
      childMembers.list = res_.page.list;
    }
    loading_members_child.value = false
  })
}

async function getData() {
  await infoDept($router.currentRoute.value.params.deptId as string).then(res => {
    if (res.code === 200) {
      rawData = JSON.parse(JSON.stringify(res.dept))
      form.deptId = res.dept.deptId
      form.deptName = res.dept.deptName
      form.manager = res.dept.manager?.userId
      form.superId = res.dept.superId
      form.deptType = res.dept.deptType
      form.superName = res.dept.superName
      form.func = res.dept.func || []
      form.brief = res.dept.brief
      form.city = res.dept.city
      form.childDepts = res.dept.childDepts || []
      form._childDepts = res.dept._childDepts || []
      listMember()
      listChildMember()
    }
  })
}

function submit() {
  console.log('asd')
  if (disabled.value) {
    disabled.value = !disabled.value
  } else {

    if (!CommonUtil.checkForm(form, rawData)) {
      ElMessage({
        message: '部门信息未更改',
        type: 'warning'
      });
    } else {
      CommonUtil.load(true)
      updateDept({
        deptId: form.deptId,
        deptName: form.deptName,
        deptType: form.deptType,
        manager: form.manager,
        func: form.func,
        brief: form.brief,
        superId: form.superId,
        city: onAddressChange(form.city)
      }).then(res => {
        if (res.code === 200) {
          ElMessage({
            message: '操作成功',
            type: 'success'
          });
          disabled.value = true
        }
        CommonUtil.load(false)
        getData()
      })
    }
  }
}

function cancel() {
  if (disabled.value) {
    $router.go(-1)
  } else {
    if (CommonUtil.checkForm(form, rawData)) {
      ElMessageBox.confirm(
          '未保存的修改即将丢失',
          'Warning',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            getData()
            disabled.value = true
          })
    } else {
      getData()
      disabled.value = true
    }
  }
}


const cancelDialog = () => {
  ElMessageBox.confirm(`取消将丢失已有数据`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    dialogVisible.value = false
  })
}

const confirmDialog = () => {
  ElMessageBox.confirm(`总计${users.value.length}名用户将加入该部门。`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    saveDeptMembers(form.deptId, users.value).then((res) => {
      if (res.code == 200) {
        dialogVisible.value = false
        ElMessage.success(`成功添加${res.num}名用户。`)
        getData()
      }
    })
    // saveMember(users)
  })
}
const showInput = () => {
  inputVisible.value = true
  nextTick(() => {
    InputRef.value!.input!.focus()
  })
}

const handleInputConfirm = () => {
  if (inputValue.value && inputValue.value.length) {
    if (!form.func) {
      form.func = []
    }
    form.func.push(inputValue.value)
  } else {
    ElMessage({
      message: '请输入至少一位字符',
      type: 'warning'
    });
  }
  inputVisible.value = false
  inputValue.value = ''
}

function handleSelectionChange(val: []) {
  deleteIds.value = val.map((item: any) => {
    return item.memberId
  })
}

// 路由方法
function toUpdate(id: number) {
  $router.push(`/ins/memberUpdate/${id}`)
}

function del(id: number) {
  ElMessageBox.confirm('是否删除该记录?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    https.post('/ins/instruction/deleteMember', [id]).then(res => {
      if (res.data.code === 200) {
        ElMessage({
          type: 'success',
          message: 'delete success'
        });
      }
      getData()
    })
  })
}

//分页跳转
function handleCurrentChange(val: number) {
  pageQuery_local.page = val
  getData()
}

// 分页设置
function handleSizeChange(val: number) {
  pageQuery_local.limit = val
  getData()
}

onMounted(async () => {
  getUserOptions()
  await getData()
})
</script>

<style scoped lang="scss">
.container-deptDetail {
  width: 100%;
  height: 100%;
  padding: 12px;
}
</style>
