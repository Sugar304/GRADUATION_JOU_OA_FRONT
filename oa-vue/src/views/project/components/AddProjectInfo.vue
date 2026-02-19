<!--项目模块-项目管理-新增项目-->

<template>

  <el-col class="content">

    <el-card>
      <el-form
          ref="formRef"
          :model="form"
          :rules="createRules"
          label-width="150px"
          v-loading="loading"
          style="display: flex; flex-wrap: wrap; justify-content: space-around ;  "
      >
        <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 80%;">
          <el-card
              class="box-card"
              style=" width: 100%;"
          >
            <el-row style="width: 100%; justify-content: center;">
              <span>项目信息</span>
            </el-row>

          </el-card>
          <el-card style="margin-top: 2%">

            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;">
              <el-form-item
                  label="项目编号"
                  prop="projectSerial"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    v-model="form.projectSerial"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>
              <el-form-item
                  label="项目名称"
                  prop="projectName"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    v-model="form.projectName"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>

              <el-form-item
                  label="成本业务线"
                  prop="lobId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.lobId"
                    placeholder="请选择成本业务线"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in lobOptions"
                      :key="item.lobId"
                      :label="item.lobName"
                      :value="item.lobId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="项目运管系统"
                  prop="tmp"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.tmpId"
                    placeholder="请选择项目运管系统"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in transportManagementOptions"
                      :key="item.tmpId"
                      :label="item.tmpName"
                      :value="item.tmpId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="项目经理"
                  prop="projectManager"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.divisionManager"
                    placeholder="请选择项目经理"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in userOptions"
                      :key="item.userId"
                      :label="`${item.realName}(${item.username})`"
                      :value="item.userId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="客户"
                  prop="divisionManager"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择客户"
                    style="width: 350px"
                    v-model="form.division.customerId"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in customerOptions"
                      :key="item.customerId"
                      :label="item.customerName"
                      :value="item.customerId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="销售"
                  prop="division.sale"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.sale"
                    style="width: 350px"
                    :disabled="!enable"
                    filterable
                    clearable
                    placeholder="请选择销售"
                >
                  <el-option
                      v-for="item in saleOptions"
                      :key="item.userId"
                      :label="item.realName"
                      :value="item.userId"
                  >
                    <span>{{ item.realName }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                  label="项目类型"
                  prop="projectType"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.projectType"
                    placeholder="请选择项目类型"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in projectTypeOptions"
                      :key="item.projectTypeId"
                      :label="item.projectType"
                      :value="item.projectTypeId"
                  >
                  </el-option>
                </el-select>

              </el-form-item>
              <el-form-item
                  label="合同状态"
                  prop="division.contractStatus"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.contractStatus"
                    placeholder="请选择合同状态"
                    style="width: 350px"
                    :disabled="!enable"
                    @change="handleContractStatusChange"
                >
                  <el-option
                      v-for="item in contractStatusOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  v-if="form.division.contractStatus !== 0 && form.division.contractStatus !== 3"
                  label="合同类型"
                  prop="division.contractType"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.contractType"
                    placeholder="请选择合同类型"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in contractTypeOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>



              <el-form-item
                  label="项目状态"
                  prop="projectStatus"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.divisionStatus"
                    placeholder="请选择项目状态"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in statusOptions"
                      :key="item.statusNum"
                      :label="item.status"
                      :value="item.statusNum"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="项目开始时间"
                  prop="startTime"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-date-picker
                    v-model="form.division.startTime"
                    placeholder="选择时间"
                    :picker-options="{
          selectableRange: '08:30:00-18:30:00',}"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-date-picker>
              </el-form-item>

              <el-form-item
                  label="项目结束时间"
                  prop="endTime"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-date-picker
                    v-model="form.division.endTime"
                    placeholder="选择时间"
                    :picker-options="{
          selectableRange: '08:30:00-18:30:00',}"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-date-picker>
              </el-form-item>

              <el-form-item
                  label="芯片平台"
                  prop="platform"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择芯片平台"
                    style="width: 350px ;"
                    filterable
                    :disabled="!enable"
                    multiple
                    v-model="form.division.platform"
                >
                  <el-option
                      v-for="item in platformOptions"
                      :key="item.hardwareId"
                      :label="item.hardware"
                      :value="item.hardwareId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="OH版本"
                  prop="oh"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择或输入OH版本"
                    style="width: 350px ;"
                    filterable
                    allow-create
                    default-first-option
                    :disabled="!enable"
                    v-model="form.division.oh"
                    @create="handleOhVersionCreate"
                >
                  <el-option
                      v-for="item in ohOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="OS方案"
                  prop="osProgram"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择OS方案"
                    style="width: 350px ;"
                    filterable
                    :disabled="!enable"
                    v-model="form.division.osProgram"
                >
                  <el-option
                      v-for="item in osProgramOptions"
                      :key="item.programId"
                      :label="item.programName"
                      :value="item.programId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="整体状态"
                  prop="exposure"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="form.division.exposure"
                    placeholder="请选择整体状态"
                    style="width: 350px ;"
                    filterable
                    :disabled="!enable"
                >
                  <el-option
                      v-for="item in exposureOptions"
                      :key="item.id"
                      :label="item.value"
                      :value="item.id"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item
                  label="总工作量"

                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    :value="totalWorkLoad"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>

              <el-form-item
                  label="当前工作量"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    v-model="form.division.rawInvest"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append style="width: 10px">人月</template>
                </el-input>

              </el-form-item>

<!--              加权工作量阈值（加权人月）-->
              <el-form-item
                  label="项目工作量"
                  prop="presetWorkLoad"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    v-model="form.division.presetWorkLoad"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append style="width: 10px">人月</template>
                </el-input>

              </el-form-item>
              <el-form-item
                  label="平台工作量"
                  prop="platformWorkLoad"
                  style="display: flex;justify-content: space-between ; width: 50%;">
                <el-input
                    type="number"
                    size="large"
                    v-model="form.division.platformWorkLoad"
                    :disabled="!enable"
                >
                  <template #append style="width: 10px">人月</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="交付进度(%)"
                  prop="delivery"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="form.division.delivery"
                    size="large"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>

              <el-form-item
                  label="NRE确收进度(%)"
                  prop="nre"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="form.division.nre"
                    size="large"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>

              <el-form-item
                  label="一句话进展"
                  prop="evolve"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="textarea"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>
              <el-form-item
                  label="备注"
                  prop="brief"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    size="large"
                    type="textarea"
                    v-model="form.division.brief"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>

              <el-form-item style="display: flex;justify-content: space-between ; width: 50%;">
              </el-form-item>
              <!--             <el-form-item
              label="项目评估"
              prop="evaluateId"
            >
              <el-input
                size="large"
                v-model="form.evaluateId"
                style="width: 350px"
                :disabled="!enable"
              ></el-input>
            </el-form-item> -->

            </el-row>
          </el-card>

        </div>
      </el-form>
    </el-card>
  </el-col>
</template>

<script setup lang="ts">
import {computed, onMounted, reactive, ref, watch} from "vue";
import AddProjectEntity from "@/model/entity/AddProjectEntity";
import { getSaleSampleAll } from "@/api/UserApi";
import { getAllOh } from "@/api/ProjectApi";

const props = defineProps<{
  form: AddProjectEntity;
  lobOptions: any[];
  transportManagementOptions: any[];
  userOptions: any[];
  projectTypeOptions: any[];
  customerOptions: any[];
  platformOptions: any[];
  ohOptions: any[];
  osProgramOptions: any[];
}>();

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(false);

const dialogVisible = ref<boolean>(false);

const loading = ref(false);

const createRules = {
  lobId: [{required: true, message: "请输入业务成本线", trigger: "blur"}],
  projectSerial: [
    {required: true, message: "请输入项目编号", trigger: "blur"},
  ],
  projectName: [{required: true, message: "请输入项目名称", trigger: "blur"}],
  projectType: [{required: true, message: "请输入项目类型", trigger: "blur"}],
  projectManager: [
    {required: true, message: "请输入项目经理", trigger: "blur"},
  ],
  projectStatus: [
    {required: true, message: "请输入项目状态", trigger: "blur"},
  ],
};

const exposureOptions = ref<
    { id: number; value: string }[]
>([
  {id: 0, value: "正常"},
  {id: 1, value: "低正常"},
  {id: 2, value: "中风险"},
  {id: 3, value: "高风险"},
]);

const statusOptions = reactive([
  // { statusNum: -1, status: "已废弃" },
  {statusNum: 1, status: "未立项"},
  {statusNum: 2, status: "评估中"},
  {statusNum: 3, status: "已评估"},
  {statusNum: 4, status: "待启动"},
  {statusNum: 5, status: "执行"},
  {statusNum: 6, status: "暂停"},
  {statusNum: 7, status: "完成"},
  {statusNum: 8, status: "预研"},
  {statusNum: 10, status: "借调"}
  //{ statusNum: -1, status: "废弃" },
]);

const contractStatusOptions = ref([
  { value: 0, label: '不涉及' },
  { value: 1, label: '已签' },
  { value: 2, label: '未签' },
  { value: 3, label: 'POC' },
]);

const contractTypeOptions = ref([
  { value: 0, label: 'NULL' },
  { value: 1, label: 'NRE' },
  { value: 2, label: 'License' },
  { value: 3, label: 'NRE+License' },
]);

const handleContractStatusChange = (value: number) => {
  if (value === 0) {
    props.form.division.contractType = 0;
  }
};
const totalWorkLoad = computed(() => {
  const preset = Number(props.form.division.presetWorkLoad) || 0;
  const platform = Number(props.form.division.platformWorkLoad) || 0;
  return preset + platform;
});
const saleOptions = ref<{
  userId: string;
  username: string;
  realName: string;
}[]>([]);

const getSaleOptions = async () => {
  try {
    const response = await getSaleSampleAll([]);
    if (response.code === 200) {
      saleOptions.value = response.list;
    }
  } catch (error) {
    console.error('获取销售数据失败:', error);
  }
};

const handleOhVersionCreate = (val: string) => {
  // 如果OH版本不存在，直接添加到ohOptions中
  if (!props.ohOptions.includes(val)) {
    props.ohOptions.push(val);
  }
  props.form.division.oh = val;
};

// 添加本地ohVersions数组来处理API响应和调试
onMounted(() => {
  getSaleOptions();
  
  // 手动获取OH版本，以防它们没有被正确传递
  if (!props.ohOptions || props.ohOptions.length === 0) {
    getAllOh({}).then((res) => {
      if (res.code === 200) {
        // 如果父组件没有正确填充ohOptions，则在这里处理
        if (props.ohOptions.length === 0 && res.list && res.list.length > 0) {
          // 将值复制到props数组中
          res.list.forEach((item: string) => {
            if (!props.ohOptions.includes(item)) {
              props.ohOptions.push(item);
            }
          });
        }
      }
    });
  }
});

</script>
