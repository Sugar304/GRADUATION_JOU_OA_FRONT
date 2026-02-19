<template>
  <el-col class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project' }">
          <div style="font-weight: bolder; color: black">项目管理</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/project/projectAdd' }">
          <div style="font-weight: bolder; color: #41b883">新建项目</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-col class="content">
      <!-- 主体内容 -->
      <el-card>
        <el-steps
            :active="active"
            finish-status="success"
            align-center
        >
          <el-step v-for="step in steps" :title="step"/>
        </el-steps>
      </el-card>

      <el-form
          ref="formRef"
          :model="form"
          label-width="150px"
          :rules="formRules"
          style="display: flex; flex-direction: column; width: 100%; align-items: center"
          label-position="right"
          v-loading="loading"
      >
        <el-card v-if="active == 0" style="width: 80%">
          <div
              style="display: flex; flex-direction: column; flex-wrap: wrap; justify-content: space-around; align-items: center; width: 100%; padding: 10px;">
            <el-form-item
                label="项目名称"
                prop="projectName"
            >
              <el-input
                  size="large"
                  placeholder="请输入项目名称"
                  v-model="form.projectName"
                  @change="(value: string) => form.projectName = value"
                  style="width: 320px"
              ></el-input>
            </el-form-item>
            <el-form-item
                label="项目状态"
                prop="division.divisionStatus"
            >
              <el-select
                  v-model="form.division.divisionStatus"
                  placeholder="请选择项目状态"
                  style="width: 320px;"
                  filterable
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
          </div>
        </el-card>

        <el-card v-if="active === 1">
          <div
              style="display: flex; flex-direction: column; flex-wrap: wrap; justify-content: space-around ; width: 100%; padding: 10px;">
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="项目经理"
                  prop="division.divisionManager"
              >
                <el-select
                    v-model="form.division.divisionManager"
                    placeholder="请选择项目经理"
                    style="width: 350px"
                    filterable
                    clearable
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
                  prop="division.customerId"
                  v-if="form.division.divisionStatus!=10"
              >
                <div style="display: flex;justify-content: flex-start; width: 100%">
                  <el-select
                      v-model="form.division.customerId"
                      placeholder="请选择客户"
                      style="width: 350px"
                      filterable
                  >
                    <el-option
                        v-for="item in customerOptions"
                        :key="item.customerId"
                        :label="item.customerName"
                        :value="item.customerId"
                    >
                    </el-option>
                  </el-select>

                  <el-button
                      type="primary"
                      :icon="Plus"
                      style="margin-left: 10px"
                      @click="showAddCustomerDialog"
                      :disabled="!enable"
                  />
                </div>
              </el-form-item>
            </el-row>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="项目类型"
                  prop="division.projectType"
                  v-if="form.division.divisionStatus!=10"
              >
                <el-select
                    v-model="form.division.projectType"
                    placeholder="请选择项目类型"
                    style="width: 350px"
                    filterable
                    clearable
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
                  label="成本业务线"
                  prop="lobId"
              >
                <el-select
                    v-model="form.lobId"
                    placeholder="请选择成本业务线"
                    style="width: 350px"
                    filterable
                    clearable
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

            </el-row>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item
                  label="销售"
                  prop="division.sale"
                  v-if="form.division.divisionStatus!=10"

              >
                <el-select
                    v-model="form.division.sale"
                    placeholder="请选择销售"
                    style="width: 350px"
                    filterable
                    clearable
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
                  label="交付主体"
                  prop="division.deptId"
                  v-if="form.division.divisionStatus!=10"
              >
                <el-select
                    v-model="form.division.deptId"
                    placeholder="请选择所属部门"
                    style="width: 350px"
                    filterable
                    clearable
                >
                  <el-option
                      v-for="item in deptOptions"
                      :key="item.deptId"
                      :label="item.deptName"
                      :value="item.deptId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-row>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">

              <el-form-item
                  label="备注"
                  prop="brief"
                  v-if="form.division.divisionStatus!=10"
              >
                <el-input
                    size="large"
                    type="textarea"
                    placeholder="请输入备注"
                    v-model="form.division.brief"
                ></el-input>

              </el-form-item>
              <el-form-item></el-form-item>
            </el-row>
          </div>
        </el-card>

        <el-card v-else-if="active === 2">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 100%; padding: 10px;">
            <el-row style="display: flex; flex-wrap: wrap; justify-content: start ;width: 100%;">
              <el-form-item label="项目运管系统" prop="division.tmpId">
                <el-select
                    v-model="form.division.tmpId"
                    placeholder="请选择项目运管系统"
                    style="width: 350px ; margin-left: 30%;"
                    filterable
                >
                  <el-option
                      v-for="item in transportManagementOptions"
                      :key="item.tmpId"
                      :label="item.tmpName"
                      :value="item.tmpId"
                      :disabled="item.tmpId === form.division.presetTmp"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="整体状态"  v-if="form.division.divisionStatus!=10">
                <el-select
                    v-model="form.division.exposure"
                    placeholder="请选择整体状态"
                    style="width: 350px ; margin-left: 30%;"
                    filterable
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
            </el-row>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item label="芯片平台"  v-if="form.division.divisionStatus!=10">
                <div style="display: flex; align-items: center;">
                  <el-select
                      v-model="form.division.platform"
                      placeholder="请选择芯片平台"
                      style="width: 340px; margin-left: 37%;"
                      filterable
                      multiple
                  >
                    <el-option
                        v-for="item in platformOptions"
                        :key="item.hardwareId"
                        :label="item.hardware"
                        :value="item.hardwareId"
                    >
                    </el-option>
                  </el-select>
                  <el-button
                      type="primary"
                      :icon="Plus"
                      style="margin-left: 10px"
                      @click="showAddHardwareDialog"
                  />
                </div>
              </el-form-item>
              <el-form-item label="OH版本"  v-if="form.division.divisionStatus!=10">
                <div style="display: flex; align-items: center;">
                  <el-select
                      v-model="form.division.oh"
                      placeholder="请选择OH版本"
                      style="width: 340px; margin-left: 37%;"
                      filterable
                  >
                    <el-option
                        v-for="item in ohOptions"
                        :key="item"
                        :label="item"
                        :value="item"
                    >
                    </el-option>
                  </el-select>
                  <el-button
                      type="primary"
                      :icon="Plus"
                      style="margin-left: 10px"
                      @click="showAddOhDialog"
                  />
                </div>
              </el-form-item>
            </el-row>
            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
              <el-form-item label="OS方案"   v-if="form.division.divisionStatus!=10">
                <el-select
                    v-model="form.division.osProgram"
                    placeholder="请选择OS方案"
                    style="width: 350px ; margin-left: 30%;"
                    filterable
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
              <el-form-item></el-form-item>
            </el-row>
            <div v-if="form.division.divisionStatus >= 2" style="width: 100%">
              <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
                <el-form-item
                    label="项目开始时间"
                    prop="division.startTime"
                    v-if="form.division.divisionStatus!=10"
                >
                  <el-date-picker
                      v-model="form.division.startTime"
                      placeholder="选择时间"
                      :picker-options="{
                  selectableRange: '08:30:00-18:30:00',}"
                      style="width: 350px ; margin-left: 30%;"
                  ></el-date-picker>
                </el-form-item>
                <el-form-item
                    label="项目结束时间"
                    prop="endTime"
                    v-if="form.division.divisionStatus!=10"
                >
                  <el-date-picker
                      v-model="form.division.endTime"
                      placeholder="选择时间"
                      :picker-options="{selectableRange: '08:30:00-18:30:00'}"
                      style="width: 350px ; margin-left: 30%;"
                  ></el-date-picker>
                </el-form-item>
              </el-row>
              <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
                <el-form-item label="交付进度(%)" prop="division.delivery"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      v-model="form.division.delivery"
                      style="width: 350px ; margin-left: 30%;"
                  >
                    <template #append>%</template>
                  </el-input>
                </el-form-item>
                <el-form-item label="NRE确收进度(%)" prop="division.nre"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      v-model="form.division.nre"
                      style="width: 350px ; margin-left: 30%;"
                  >
                    <template #append>%</template>
                  </el-input>
                </el-form-item>
              </el-row>
              <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
                <el-form-item label="总工作量"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      :value="totalWorkLoad"
                      style="width: 350px ; margin-left: 30%;"
                      disabled
                  >
                    <template #append>人月</template>
                  </el-input>
                </el-form-item>

                <el-form-item label="当前工作量"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      v-model="form.division.rawInvest"
                      style="width: 350px ; margin-left: 30%;"
                  >
                    <template #append style="width: 10px">人月</template>
                  </el-input>
                </el-form-item>
              </el-row>
              <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
                <el-form-item label="项目工作量"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      v-model="form.division.presetWorkLoad"
                      style="width: 350px ; margin-left: 30%;"
                  >
                    <template #append>人月</template>
                  </el-input>
                </el-form-item>
                <el-form-item label="平台工作量"  v-if="form.division.divisionStatus!=10">
                  <el-input
                      type="number"
                      size="large"
                      v-model="form.division.platformWorkLoad"
                      style="width: 350px ; margin-left: 30%;"
                  >
                    <template #append style="width: 10px">人月</template>
                  </el-input>
                </el-form-item>
              </el-row>
              <el-row style="display: flex; flex-wrap: wrap;  ;width: 100%;">

                <el-form-item style="display: flex;justify-content: left ; width: 50%; margin-left: 0px" v-if="form.division.divisionStatus!=10">
                  <template #label>
                    <div style="display: flex; align-items: center;">
                      <el-tooltip raw-content effect="customized" placement="bottom-start">
                        <template #content>
                          <el-col>
                            <span style="font-size: 13px; font-weight: bolder; display: block">运管自动化映射功能: </span>
                            <el-row>
              <span
                  style="font-size: 12px; margin-left: 4px"> - 切换功能开启后，当加权当前工作量超过项目工作量时，运营系统项目自动变更</span>
                            </el-row>
                          </el-col>
                        </template>
                        <el-icon :color="'#797979'" style="margin-right: 5px;">
                          <InfoFilled/>
                        </el-icon>
                      </el-tooltip>
                      <span>切换运管项目</span>
                    </div>
                  </template>
                  <el-switch v-model="form.division.enableConvert"  size="large" style="margin-left: 30%"  @change="handleSwitchChange"/>
                </el-form-item>

                <el-form-item
                    label="所属运管项目"
                    v-if="form.division.enableConvert"
                >


                  <!--                      <el-select-->
                  <!--                          v-model="form.division.presetTmp"-->
                  <!--                          placeholder="选择运管项目"-->
                  <!--                          class="selection-input"-->
                  <!--                          disabled-->
                  <!--                          style="width: 350px ; margin-left: 30%;"-->
                  <!--                      >-->
                  <!--                        <el-option-->
                  <!--                            v-for="item in ExTmProjectlist"-->
                  <!--                            :key="item.tmpId"-->
                  <!--                            :label="item.tmpName"-->
                  <!--                            :value="item.tmpId"-->
                  <!--                        />-->
                  <!--                      </el-select>-->
                  <el-input
                      :value="selectedOptionLabel"
                      :readonly="true"
                      disabled
                      class="project-readonly-input"
                      style="width: 350px ; margin-left: 30%">
                  </el-input>


                  <!--                    <el-switch v-model="isOpen" :disabled="!form.division.enableConvert" size="large" style="margin-left: 20%" />-->
                  <!--                    <el-button-->
                  <!--                        type="primary"-->
                  <!--                        :icon="isOpen ? Edit : View"-->
                  <!--                        @click="toggleEdit"-->
                  <!--                        style="margin-left: 4%"-->
                  <!--                        :disabled="!form.division.enableConvert"-->
                  <!--                        :class="{'edit-active': isOpen}"-->
                  <!--                    />-->
                </el-form-item>
              </el-row>
              <el-row>
                <!-- 合同状态 -->
                <el-form-item
                    label="合同状态"
                    prop="division.contractStatus"
                    v-if="form.division.divisionStatus!=10"
                >
                  <el-select
                      v-model="form.division.contractStatus"
                      placeholder="请选择合同状态"
                      @change="handleContractStatusChange"
                      style="width: 350px ; margin-left: 30%;"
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

                <!-- 合同类型，仅在合同状态不为"无"时显示 -->
                <el-form-item
                    v-if="showContractType && form.division.divisionStatus!=10"
                    label="合同类型"
                    prop="division.contractType"
                >
                  <el-select
                      v-model="form.division.contractType"
                      placeholder="请选择合同类型"
                      style="width: 350px ; margin-left: 30%;"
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
              </el-row>
            </div>


          </div>
        </el-card>
        <!-- 做成弹窗：创建评估/导入评估 -->
        <!--            <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
                      <el-form-item
                          label="项目评估"
                          prop="evaluateId"
                      >
                        <el-button
                            type="primary"
                            size="medium"
                            style="width: 350px ; margin-left: 30%;"
                        >创建评估/导入评估
                        </el-button>
                      </el-form-item>
                      <el-form-item
                          prop="evaluateId"
                          :disabled="true"
                      >
                        <el-input
                            size="large"
                            v-model="form.evaluateId"
                            style="width: 350px ; visibility: hidden;  margin-left: 30%;"
                        ></el-input>
                      </el-form-item>
                    </el-row>-->
        <el-card v-if="(active == 3 && form.division.divisionStatus >= 2)">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 100%; padding: 10px;">
            模块尚未完善，暂不提供
          </div>
        </el-card>
        <div class="infoList"
             v-if="(active == 3 && form.division.divisionStatus <= 1) || (active == 4 && form.division.divisionStatus >= 2 )">
          <AddProjectInfo :form="form" :lobOptions="lobOptions" :userOptions="userOptions"
                          :transportManagementOptions="transportManagementOptions"
                          :projectTypeOptions="projectTypeOptions" :customerOptions="customerOptions"
                          :platformOptions="platformOptions" :ohOptions="ohOptions"
                          :osProgramOptions="osProgramOptions"></AddProjectInfo>
        </div>
<!--        <div class="infoList"-->
<!--             v-if="(active == 3 && form.division.divisionStatus <= 1) || (active == 4 && form.division.divisionStatus == 10)">-->
<!--          <AddProjectInfo :form="form"-->

<!--                         ></AddProjectInfo>-->
<!--        </div>-->
        <el-row style="display: flex; flex-wrap: wrap; justify-content: space-around ;width: 100%;">
          <el-form-item></el-form-item>
        </el-row>
      </el-form>

      <el-row class="button_row"
              style="display: flex; justify-content: space-around; margin-top: 50px;margin-bottom: 50px">
        <el-button
            @click="last()"
        >{{ active == 0 ? '退  出' : '上一步' }}
        </el-button>
        <!--        (form.division.divisionStatus >=3 && active==2) || (form.division.divisionStatus <3 && active==4)-->
        <div
            v-if="(active == 3 && form.division.divisionStatus <= 1) || (active == 4 && form.division.divisionStatus >= 2)">
          <el-button
              type="success"
              plain
              @click="submit()"
          >提交
          </el-button>
        </div>
        <div v-else>
          <el-button
              @click="next()"
          >下一步
          </el-button>
        </div>

      </el-row>

      <AddCustomerDialog
          v-model:visible="addCustomerDialogVisible"
          @success="handleCustomerAdded"
      />

      <!-- 添加项目列表卡片 -->
      <el-card v-if="active === 2" class="project-list-card">
        <template #header>
          <div class="card-header">
            <span>售前项目列表</span>
          </div>
        </template>

        <el-table
            v-loading="tableLoading"
            :data="projectList"
            @row-click="handleRowClick"
            style="width: 100%">
          <el-table-column prop="tmpSerial" label="项目编号"/>
          <el-table-column prop="tmpName" label="项目名称"/>
          <el-table-column prop="projectManager.realName" label="项目经理"/>
          <el-table-column prop="projectType.projectTypeName" label="项目类型"/>
        </el-table>
      </el-card>

      <!-- 添加新增芯片平台的对话框 -->
      <el-dialog
          v-model="addHardwareDialogVisible"
          title="新增芯片平台"
          width="30%"
      >
        <el-form
            ref="hardwareFormRef"
            :model="hardwareForm"
            :rules="hardwareRules"
            label-width="100px"
        >
          <el-form-item label="平台名称" prop="hardware">
            <el-input v-model="hardwareForm.hardware" placeholder="请输入芯片平台名称"/>
          </el-form-item>
        </el-form>
        <template #footer>
              <span class="dialog-footer">
                  <el-button @click="addHardwareDialogVisible = false">取消</el-button>
                  <el-button type="primary" @click="handleAddHardware">确定</el-button>
              </span>
        </template>
      </el-dialog>

      <!-- 添加新增芯片平台的对话框 -->
      <el-dialog
          v-model="addOhDialogVisible"
          title="新增OH版本"
          width="30%"
      >
        <el-form
            ref="ohFormRef"
            :model="ohForm"
            :rules="ohRules"
            label-width="100px"
        >
          <el-form-item label="OH版本名称" prop="hardware">
            <el-input v-model="ohForm.oh" placeholder="请输入OH版本名称"/>
          </el-form-item>
        </el-form>
        <template #footer>
              <span class="dialog-footer">
                  <el-button @click="addOhDialogVisible = false">取消</el-button>
                  <el-button type="primary" @click="handleAddOh">确定</el-button>
              </span>
        </template>
      </el-dialog>
    </el-col>
  </el-col>


  <el-dialog
      v-model="showSelectionDialog"
      title="运管映射配置"
      width="500px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      @close="closeSelectionDialog"
  >
    <div class="dialog-content">
      <!-- 选择区域 -->
      <div v-if="!selectionConfirmed" class="selection-section">
        <p class="section-title">请选择运管项目</p>
        <el-select
            v-model="selectedOption"
            placeholder="选择运管项目"
            class="selection-input"
        >
          <el-option
              v-for="item in ExTmProjectlist"
              :key="item.tmpId"
              :label="item.tmpName"
              :value="item.tmpId"
              :disabled="item.tmpId === form.division.tmpId"
          />
        </el-select>
        <!--        <el-input-->
        <!--                             :value="selectedOptionLabel"-->
        <!--                             :readonly="true"-->
        <!--                             disabled-->
        <!--                             class="project-readonly-input">-->
        <!--                         </el-input>-->
        <div class="description">
          <i class="el-icon-info"></i>
          <span>运管自动化映射功能：当加权当前工作量超过项目工作量时，运管项目会自动变更</span>
        </div>

        <div class="dialog-actions">
          <el-button @click="cancelSelection">取消</el-button>
          <el-button type="primary" @click="confirmSelection">确认选择</el-button>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import {computed, onMounted, reactive, ref, watch} from "vue";
import {
  addOH,
  getAllLob,
  getAllOh,
  getAllProjectType,
  getDeptOpts,
  saveMembers,
  saveProject,
  updateEnableConvert
} from "@/api/ProjectApi";
import {getSaleSampleAll, getSampleUser} from "@/api/UserApi";
import {useRouter} from "vue-router";
import {ArrowRight, Plus} from "@element-plus/icons-vue";
import {ElMessage, ElMessageBox, type FormInstance} from "element-plus";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {getSampleCustomer} from "@/api/CustomerApi";
import {getSampleOSProgram} from "@/api/OSProgramApi";
import AddProjectInfo from "@/views/project/components/AddProjectInfo.vue";
import AddProjectEntity from "@/model/entity/AddProjectEntity";
import {add, getSampleHardWare} from "@/api/HardwareApi";
import {getSampleExTmProject, pageExTmProject} from "@/api/ExTmProjectApi";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import ExTmProjectEntity from "@/model/entity/ExTmProjectEntity";
import { Edit, View } from '@element-plus/icons-vue';

const props = defineProps<{
  form: ProjectInfoEntity;
}>();

const showConfirmDialog = ref(false)
const countdownSeconds = ref(5)
// 倒计时计时器
let countdownTimer: number | null = null
const selectedTmpId = ref<string | null>(null)
// 选择的项目名称
const selectedTmpName = ref('')

const switchValue = ref(false)
// 是否显示对话框
const showSelectionDialog = ref(false)
// 计算倒计时百分比（用于进度条）
const countdownPercentage = computed(() => {
  return (5 - countdownSeconds.value) * 20
})

const selectedOption = ref( "")


// 计算属性：获取当前选择的选项标签
const selectedOptionLabel = computed(() => {
  const option = ExTmProjectlist.value.find(item => item.tmpId === selectedOption.value)
  return option ? option.tmpName : '141075328373231616'
})

const originalTmpId = ref<string | null>(null)
const closeSelectionDialog = ()=>{
  if (!operationCompleted.value) {
    form.division.enableConvert = originalSwitchState.value
  }
  operationCompleted.value = false
}

const originalSwitchState = ref(false)
const operationCompleted = ref(false)
const handleSwitchChange = (value) => {
  operationCompleted.value = false
  console.log(originalSwitchState.value)
  originalTmpId.value = form.division.tmpId
  if (value) {
    showSelectionDialog.value = true
  } else {
    ElMessage.info('已关闭运管自动化映射功能')
    selectedOption.value = '141075328373231616'
  }
}
const countdownSeconds2 = ref(5)


// 确认选择的选项
const confirmSelection = async() => {
  if (!selectedOption.value) {
    ElMessage.warning('请先选择一个项目类型')
    return
  }
  ElMessage.success({
    message: `已启用${selectedOptionLabel.value}功能`,
    duration: 3000
  })
  operationCompleted.value = true
  form.division.enableConvert = true
  form.division.presetTmp = selectedOption.value
  showSelectionDialog.value = false
}


// 取消选择
const cancelSelection = () => {
  showSelectionDialog.value = false
  // console.log(_form.division.enableConvert)
  selectedOption.value = '141075328373231616';
}

const form = reactive<AddProjectEntity>({
  projectSerial: "",
  projectName: "",
  lobId: "",
  division: {
    divisionName: "",
    divisionManager: storage.get(Constants.STORAGE_USER).userId,
    customerId: "",
    projectType: "",
    startTime: null,
    endTime: null,
    osProgram: "",
    oh: "",
    tmpId: "",
    platform: [],
    evaluateId: "",
    totalWorkLoad: 0.1,
    currentWorkLoad: 0,
    delivery: 0,
    nre: 0,
    divisionStatus: 2,
    exposure: 0,
    brief: "",
    contractStatus: 2,
    contractType: 0,
    sale: '',
    deptId: '',
    presetWorkLoad: 0,
    platformWorkLoad:0,
    enableConvert:false,
    presetTmp: '',
    rawInvest:0

  }
});

const formRef = ref<FormInstance | null>(null);

const enable = ref<boolean>(true);

const $router = useRouter();

const dialogVisible_status = ref<boolean>(false);

const active = ref<number>(0);

const loading = ref(false);

const steps = ref<string[]>(['初始化项目', '基本信息', '附加信息', '确认提交'])

const isOpen = ref<boolean>(false)

const statusOptions = reactive([
  // {statusNum: 1, status: "未立项"},
  {statusNum: 2, status: "评估中"},
  {statusNum: 3, status: "已评估"},
  {statusNum: 4, status: "待启动"},
  {statusNum: 5, status: "执行"},
  {statusNum: 8, status: "预研中"},
  {statusNum: 10, status: "借调"},
  // {statusNum: 6, status: "暂停"},
  // {statusNum: 7, status: "完成"},
  // {statusNum: 9, status: "维保"},
  //{ statusNum: -1, status: "废弃" },
]);
const ExTmProjectlist = ref()
const totalWorkLoad = computed(() => {
  const preset = Number(form.division.presetWorkLoad) || 0;
  const platform = Number(form.division.platformWorkLoad) || 0;
  return preset + platform;
});
const projectTypeOptions = ref<
    {
      projectTypeId: string;
      projectType: string;
      brief: string;
    }[]
>([]);

const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const lobOptions = ref<
    {
      lobId: string;
      lobSerial: string;
      lobName: string;
      deptId: string;
      lobDirection: string;
    }[]
>([]);

const transportManagementOptions = ref<
    {
      tmpId: string;
      tmpSerial: string;
      tmpName: string;
    }[]
>([]);

const customerOptions = ref<
    {
      customerId: string;
      customerName: string;
      brief: string;
    }[]
>([])

const platformOptions = ref<
    {
      hardwareId: string;
      hardware: string;
    }[]
>([])

const ohOptions = ref<
    {
      ohId: string;
      oh: string;
    }[]
>([])

const exposureOptions = ref<
    { id: number; value: string }[]
>([
  {id: 0, value: "正常"},
  {id: 1, value: "低风险"},
  {id: 2, value: "中风险"},
  {id: 3, value: "高风险"},
])
const contractStatusOptions = ref([
  {value: 0, label: '不涉及'},
  {value: 1, label: '已签'},
  {value: 2, label: '未签'},
  {value: 3, label: 'POC'},
  {value: 4, label: '开工函'}
]);
const contractTypeOptions = ref([
  {value: 0, label: '未确认'},
  {value: 1, label: 'NRE'},
  {value: 2, label: 'License'},
  {value: 3, label: 'NRE+License'},
]);

const osProgramOptions = ref<
    {
      programId: string;
      programName: string;
    }[]
>([])

const formRules = ref<any>({
  'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
  'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}]
})

const tmProjectForm = ref<
    {
      tmpSerial: string;
      tmpName: string
    }
>({tmpSerial: "", tmpName: ""})

const tmProjectRules = {
  tmpSerial: [{required: true, message: "请输入运管系统编号", trigger: "blur"}],
  tmpName: [{required: true, message: "请输入运管系统名称", trigger: "blur"}],
}

const validateQuantity_schedule = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('进度必须是数字'));
  } else if (numberValue > 100) {
    return callback(new Error('进度必须小于100'));
  } else {
    return callback();
  }
};

const addCustomerDialogVisible = ref<boolean>(false);
const AddCustomerFormRef = ref<InstanceType<typeof FormInstance>>();

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true;
}

function closeAddCustomerDialog() {
  addCustomerDialogVisible.value = false;
}

// 添加iconStyle计算属性
const iconStyle = computed(() => {
  return {
    marginRight: '28px',
  }
});

// 添加缺失的lobDataList
const lobDataList = ref<any[]>([]);

function submit() {
  dialogVisible_status.value = false;
  form.division.divisionName = "default"

    saveProject(form).then((res) => {
      if (res.code == 200) {
        // 获取项目ID和经理ID
        const projectId = res.project;
        const managerId = form.division.divisionManager;
        if(form.division.divisionStatus!= 10){
          // 如果指定了项目经理，就将其添加为项目成员
          if (managerId) {
            saveMembers(projectId, [managerId]).then((memberRes) => {
              if (memberRes.code === 200) {

                ElMessage.success({
                  message: "新建项目成功，将在2秒后跳转详情页面",
                });
                setTimeout(() => {
                  $router.push(`/home/project/detail/${projectId}`);
                }, 2000)
              }
            });
          } else {
            // 如果没有指定项目经理，直接显示成功消息
            ElMessage.success({
              message: "新建项目成功，将在2秒后跳转详情页面",
            });
            setTimeout(() => {
              $router.push(`/home/project/detail/${projectId}`);
            }, 2000)
          }
        }else if(form.division.divisionStatus == 10){
          if (managerId) {
            saveMembers(projectId, [managerId]).then((memberRes) => {
              if (memberRes.code === 200) {
                ElMessage.success({
                  message: "新建项目成功，将在2秒后跳转详情页面",
                });
                setTimeout(() => {
                  $router.push(`/home/attendance/transferdetail/${projectId}`);
                }, 2000)
              }
            });
          } else {
            // 如果没有指定项目经理，直接显示成功消息
            ElMessage.success({
              message: "新建项目成功，将在2秒后跳转详情页面",
            });
            setTimeout(() => {
              $router.push(`/home/attendance/transferdetail/${projectId}`);
            }, 2000)
          }
        }

      }
    });


}

function last() {
  if (active.value === 0) {
    if (dialogVisible_status.value == false)
      ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        $router.back();
      })
  } else {
    if (active.value == 4 && form.division.divisionStatus === 1) {
      active.value = active.value - 2;
    }
    active.value--;
  }
  dialogVisible_status.value = false
}

function next() {
  // 打开对话框
  formRef.value?.validate(valid => {
    if (valid) {
      // dialogVisible_status.value = !dialogVisible_status.value;
      active.value++
    } else {
      ElMessage.error({
        message: "基本信息填写有误，请完善"
      })
    }
  })
}

function getData() {
  loading.value = true;
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  })
  getSampleExTmProject({}).then((res) => {
    if (res.code === 200) {
      transportManagementOptions.value = res.list;
    }
  });
  getAllProjectType().then((res) => {
    if (res.code === 200) {
      projectTypeOptions.value = res.list;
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
  });
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
    }
  })
  getSampleHardWare({}).then((res) => {
    if (res.code === 200) {
      platformOptions.value = res.list;
    }
  })
  getAllOh({}).then((res) => {
    if (res.code === 200) {
      ohOptions.value = res.list;
    }
  })
  getSampleOSProgram({}).then((res) => {
    if (res.code === 200) {
      osProgramOptions.value = res.list;
    }
  })
  getSaleList();

  getDeptOpts().then((res) => {
    if (res.code === 200) {
      deptOptions.value = res.list;
    }
  })
  loading.value = false
}

watch(() => active.value, (newValue, oldValue) => {
  switch (active.value) {
    case 1:
      formRules.value = {
        'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
        'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}],
        'division.divisionManager': [{required: true, message: "请输入项目经理", trigger: "blur"}],
        'division.customerId': [{required: true, message: "请选择客户", trigger: "blur"}],
        'division.projectType': [{required: true, message: "请输入项目类型", trigger: "blur"}],
        'lobId': [{required: true, message: "请输入成本业务线", trigger: "blur"}],
        'division.deptId': [{required: true, message: "请输入所属部门", trigger: "blur"}],
        'division.tmpId': [{required: true, message: "请选择系统运营项目", trigger: "blur"}],
        'startTime': [{required: true, message: "选择时间", trigger: "blur"}],
        'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
        'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}]
      }
      break
    case 2:
      formRules.value = {
        'division.startTime': [{required: true, message: "选择时间", trigger: "blur"}],
        'division.tmpId': [{required: true, message: "请选择系统运营项目", trigger: "blur"}],
        'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
        'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}]
      }
      break
    case 3:
      if (form.division.divisionStatus >= 5) {
        formRules.value = {
          'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
          'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}],
          'projectSerial': [{required: true, message: "请输入项目编号", trigger: "blur"}],
          'division.projectType': [{required: true, message: "请输入项目类型", trigger: "blur"}],
          'division.divisionManager': [{required: true, message: "请输入项目经理", trigger: "blur"}],
          'division.customerId': [{required: true, message: "请选择客户", trigger: "blur"}],
          'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
          'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}]
        }
      }
      /*      else if(form.division.divisionStatus == 1){
              formRules.value = {
                'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
                'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}],
                'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
                'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}],
                'division.tmpId': [{required: true, message: "请选择运管项目", trigger: "blur"}],
              }
            }*/
      else {
        formRules.value = {
          'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
          'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}],
          'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
          'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}]
        }
      }
      break
  }
})
function getExTmProject (){
  getSampleExTmProject({}).then(res=>{
    console.log(res)
    ExTmProjectlist.value = res.list
  })
}

watch(() => form.division.divisionStatus, (newValue, oldValue) => {
  if (newValue <= 1) {
    steps.value = ['初始化项目', '基本信息', '附加信息', '确认提交']
  } else if(newValue ==10) {
    steps.value = ['初始化项目', '基本信息', '确认提交']
  }else{
    steps.value = ['初始化项目', '基本信息', '附加信息', '项目评估', '确认提交']
  }
})

const handleCustomerAdded = (newCustomer: {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}) => {
  // 刷新客户列表
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
      // 查找新创建的客户
      const newCustomerInList = customerOptions.value.find(
          customer => customer.customerName === newCustomer.customerName
      );
      if (newCustomerInList) {
        // 设置为当前选中的客户
        form.division.customerId = newCustomerInList.customerId;
      }
    }
  });
}

// 获取项目列表数据
const getProjectList = async () => {
  tableLoading.value = true;
  try {
    const params = {
      page: 1,
      limit: 999,
      extra: [] // 先不加过滤条件，获取所有数据
    };

    const res = await pageExTmProject(params);
    if (res.code === 200) {
      // 在前端过滤售前类项目
      projectList.value = (res.page.list || []).filter(
          (project: ExTmProjectEntity) => project.projectType?.projectType === 6
      );
    } else {
      ElMessage.error(res.msg || '获取项目列表失败');
    }
  } catch (error) {
    console.error('获取项目列表错误:', error);
    ElMessage.error('获取项目列表失败');
  } finally {
    tableLoading.value = false;
  }
};

// 定义在其他变量之前
const tableLoading = ref(false);
const projectList = ref<ExTmProjectEntity[]>([]); // 使用与TransportProject相同的类型

// 添加一个计算属性来显示项目经理的真实姓名
const managerRealName = computed(() => {
  const manager = userOptions.value.find(
      user => user.userId === form.division.divisionManager
  );
  return manager ? manager.realName : '';
});

// 添加一个计算属性来显示项目类别名称
const projectTypeName = computed(() => {
  const type = projectTypeOptions.value.find(
      type => type.projectTypeId === form.division.projectType
  );
  return type ? type.projectType : '';
});


watch(() => active.value, (newValue) => {
  if (newValue === 1) {
    getProjectList();  // 传入一个空对象作为参数
  }
});

// 修改为点击行时选择项目
const handleRowClick = (project: ExTmProjectEntity) => {
  form.projectSerial = project.tmpSerial;
  form.projectName = project.tmpName;
  form.division.divisionManager = project.projectManager?.userId || '';
  form.division.projectType = project.projectType?.projectType?.toString() || '';

  // 自动前进到下一步
  active.value++;
};

// 新增的状态变量
const addHardwareDialogVisible = ref(false);
const addOhDialogVisible = ref(false);
const hardwareFormRef = ref();
const ohFormRef = ref();
const hardwareForm = reactive({
  hardware: ''
});
const ohForm = reactive({
  oh: ''
});

// 表单验证规则
const hardwareRules = {
  hardware: [
    {required: true, message: '请输入芯片平台名称', trigger: 'blur'},
    {min: 1, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur'}
  ]
};

const ohRules = {
  oh: [
    {required: true, message: '请输入OH版本名称', trigger: 'blur'},
    {min: 1, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur'}
  ]
};

// 显示添加对话框
const showAddHardwareDialog = () => {
  addHardwareDialogVisible.value = true;
  hardwareForm.hardware = '';
};

const showAddOhDialog = () => {
  addOhDialogVisible.value = true;
  ohForm.oh = '';
};

// 处理添加芯片平台
const handleAddHardware = () => {
  hardwareFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      add(hardwareForm)
          .then((res) => {
            if (res.code === 200) {
              ElMessage.success('添加成功');
              addHardwareDialogVisible.value = false;
              // 刷新芯片平台列表
              getSampleHardWare({}).then((res) => {
                if (res.code === 200) {
                  platformOptions.value = res.list;
                }
              });
            } else {
              ElMessage.error(res.message || '添加失败');
            }
          })
          .catch((error) => {
            console.error('添加芯片平台失败:', error);
            ElMessage.error('添加失败，请重试');
          });
    }
  });
};

const handleAddOh = () => {
  ohFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      addOH(ohForm)
          .then((res) => {
            if (res.code === 200) {
              ElMessage.success('添加成功');
              addOhDialogVisible.value = false;
              getAllOh({}).then((res) => {
                if (res.code === 200) {
                  ohOptions.value = res.list;
                }
              })
            } else {
              ElMessage.error(res.message || '添加失败');
            }
          })
          .catch((error) => {
            console.error('添加OH版本失败:', error);
            ElMessage.error('添加失败，请重试');
          });
    }
  });
};
const originalEnableConvert = ref<boolean>(false)
// const handleSwitchChange = (newValue) => {
//   if (newValue) {
//     ElMessageBox.confirm(
//         '开启运管自动化映射功能后，当加权实际工作量超出项目工作量时，运营系统项目自动变更',
//         '运管自动化映射功能',
//         {
//           confirmButtonText: '确定',
//           cancelButtonText: '取消',
//           type: 'warning',
//           closeOnClickModal: false,
//           beforeClose: (action, instance, done) => {
//             if (action === 'confirm') {
//               // instance.confirmButtonLoading = true;
//               originalEnableConvert.value = newValue;
//               console.log(form.division.enableConvert)
//               ElMessage.success('运管自动化映射功能功能已开启');
//               done();
//             } else {
//               // 恢复原始值
//               form.division.enableConvert = originalEnableConvert.value;
//               console.log(originalEnableConvert)
//               ElMessage.info('操作已取消');
//               done();
//
//             }
//           }
//         }
//     )
//   }else {
//     // 直接执行关闭操作（无需弹框确认）
//     // 这里调用关闭操作的逻辑，例如调用API等
//     originalEnableConvert.value = newValue;
//     ElMessage.success(`运管自动化映射功能已关闭`);
//   }
// };
onMounted(() => {
  getData();
  getSaleList();
  getExTmProject()
});

// 在 script 部分添加
const saleOptions = ref<{
  userId: string;
  username: string;
  realName: string;
}[]>([]);

const deptOptions = ref<{
  deptId: string;
  deptName: string;
}[]>([]);

// 获取销售列表数据
const getSaleList = async () => {
  try {
    const response = await getSaleSampleAll([]);
    if (response.code === 200) {
      saleOptions.value = response.list;
    }
  } catch (error) {
    console.error('获取销售数据失败:', error);
  }
};

// 计算是否显示合同类型
const showContractType = computed(() => {
  return ![0,3].includes(form.division.contractStatus); // 当状态为"不涉及"或"预研"时不显示
});

// 处理合同状态变更
function handleContractStatusChange(value: number) {
  if ([0].includes(value)) {  // 当选择"不涉及"或"预研"时
    form.division.contractType = 0; // 清空合同类型
  }
}

watch(() => form.division.tmpId, (newTmpId) => {
  if (newTmpId) {
    const selectedProject = transportManagementOptions.value.find(
        project => project.tmpId === newTmpId
    );

    if (selectedProject) {
      form.projectSerial = selectedProject.tmpSerial;
      // form.projectName = selectedProject.tmpName; // 这行被注释掉
    }
  }
});
</script>
<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  padding: 10px;

  .content-fixed {
    width: 100%;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    //padding: 12px;
    align-items: center;
    display: flex;
    justify-content: center;
    flex-direction: column; /* 确保是垂直方向的列 */

    .el-card {
      width: 80%; /* 或者您希望的宽度 */
      margin-top: 20px;
      //display: flex;
      flex-flow: row;
      justify-content: center;
      margin-top: 12px;

      .el-card__body {
        width: 100%;

        .el-steps {
          display: flex;
          width: 100%;
        }
      }

    }

    .button_row {
      width: 100%;
    }

    .el-dialog {
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    .el-form {
      .el-form-item {
        --el-form-label-font-size: 15px;
        width: 50%;
      }
    }

  }
}

.infoList {
  display: flex;
  //flex-wrap: wrap;
  justify-content: space-around;
  width: 80%;
  padding: 0%;
  margin-top: 12px;

  .el-card {
    width: 100%;
    padding: 0%;
  }
}

:deep(.el-input-group__append) {
  //width: 13px;
}

// 添加表格相关样式
.el-table {
  margin-top: 20px;
  --el-table-border-color: var(--el-border-color-lighter);
  --el-table-border: 1px solid var(--el-table-border-color);
}

.project-list-card {
  width: 80%;
  margin-top: 20px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.label-text {
  //white-space: nowrap;
  overflow: hidden;
  line-height: 1.5;
  //text-overflow: ellipsis;
}
.keep-together {
  word-break: keep-all;
  white-space: nowrap;
  display: inline-block;
}
/* 对话框内容样式 */
.dialog-content {
  padding: 15px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 15px;
}

.selection-input {
  width: 100%;
  margin-bottom: 20px;
}

.description {
  display: flex;
  align-items: center;
  background-color: #f0f7ff;
  border-radius: 4px;
  padding: 12px 15px;
  margin-bottom: 20px;
  color: #1e88e5;
  font-size: 14px;
}

.description i {
  font-size: 18px;
  margin-right: 10px;
}

/* 确认区域样式 */
.confirmation-section {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.warning-banner {
  display: flex;
  align-items: flex-start;
  background-color: #fdf6ec;
  border-radius: 4px;
  padding: 15px;
  margin-bottom: 20px;
  border-left: 4px solid #e6a23c;
}

.warning-banner i {
  font-size: 24px;
  color: #e6a23c;
  margin-right: 15px;
  margin-top: 3px;
}

.warning-title {
  font-size: 15px;
  font-weight: 600;
  color: #e6a23c;
  margin-bottom: 5px;
}

.warning-content {
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
}

.highlight {
  color: #e6a23c;
  font-weight: 600;
}

.final-check {
  margin-bottom: 20px;
  padding-left: 10px;
}

.selected-option-preview {
  background-color: #f5f7fa;
  border-radius: 4px;
  padding: 12px 15px;
  margin-bottom: 20px;
  font-size: 14px;
  border-left: 3px solid #1e88e5;
}

.preview-value {
  font-weight: 600;
  color: #1e88e5;
  margin-left: 8px;
}
/* 对话框操作按钮样式 */
.dialog-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
  gap: 10px;
}

.final-confirm-button {

  border: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.final-confirm-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(30, 136, 229, 0.3);
}

</style>