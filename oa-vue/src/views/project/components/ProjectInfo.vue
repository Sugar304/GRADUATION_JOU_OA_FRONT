<!--项目模块-项目管理-项目详情-->
<!--25/7/21项目模块-项目管理-项目详情  在新增/展示/修改页面增加加权工作量阈值（加权人月）字段-->
<template>
  <el-col class="content">

    <el-card class="main-card">
      <el-form
          ref="formRef"
          :model="_form"
          :rules="formRules"
          label-width="150px"
          v-loading="loading"
          style="display: flex; flex-wrap: wrap; justify-content: space-around ;  "
      >
        <div style="display: flex; flex-wrap: wrap; justify-content: space-around ; width: 80%;">
          <el-card
              class="box-card"
              style="width: 100%;"
          >
            <el-row style="width: 100%; justify-content: space-between; align-items: center">
              <el-row style="align-items: center">
                <span style="text-align: center">项目信息</span>
                <el-row style="margin-left: 20px">
                  <el-tag>创建人</el-tag>
                  <span>{{
                      _form.division.createdUser ? _form.division.createdUser.realName : '无信息'
                    }}</span>
                </el-row>
                <el-row style="margin-left: 20px">
                  <el-tag>创建时间</el-tag>
                  <span>{{ CommonUtil.formatUTCDateString(_form.division.createdTime) }}</span>
                </el-row>
              </el-row>
              <el-row style="align-items: center">
                <el-tooltip content="未归档" placement="top" effect="customized" v-if="_form.division.archive == null">
                  <el-image :src="assets.ic_unarchive" style="width: 32px; margin-right: 10px"
                            @click="updateArchive('archive')"></el-image>
                </el-tooltip>

                <el-tooltip content="已归档" placement="top" effect="customized"
                            v-else-if="_form.division.archive != null">
                  <el-image :src="assets.ic_archived" style="width: 40px; margin-right: 10px"
                            @click="updateArchive('unarchive')">
                  </el-image>
                </el-tooltip>
                <div style="width: 250px; display: flex; align-items: end">
                  <div v-if="!isEdit">
                    <el-button
                        type="primary"
                        plain
                        @click="editEnable()"
                    >点击编辑
                    </el-button>
                    <el-button
                        type="primary"
                        plain
                        @click="showDialog()"
                    >提交阶段性总结
                    </el-button>
                  </div>
                  <div v-else-if="isEdit">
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
                        @click="submit()"
                    >提交修改
                    </el-button>
                  </div>
                </div>
              </el-row>
              <el-dialog
                  v-model="dialogVisible_warning"
                  title="警告"
                  width="500"
              >
                <span>没有编辑权限，请联系管理员！</span>
                <template #footer>
                  <div class="dialog-footer">
                    <!-- <el-button @click="dialogVisible = false">取消</el-button> -->
                    <el-button
                        type="primary"
                        @click="dialogVisible_warning = false"
                    >
                      确认
                    </el-button>
                  </div>
                </template>
              </el-dialog>
            </el-row>
          </el-card>
          <!--          <AirTimeLine :data="timeline"></AirTimeLine>-->
          <CustomTitle title="基本信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >
            <el-row>
              <el-form-item
                  label="项目编号"
                  prop="projectSerial"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    v-model="_form.projectSerial"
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
                    v-model="_form.projectName"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-input>
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item
                  label="项目经理"
                  prop="division.divisionManager"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.divisionManager"
                    placeholder="请选择项目经理"
                    style="width: 350px"
                    :disabled="!enable"
                    filterable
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
                  label="项目类型"
                  prop="division.divisionType"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.divisionType"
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
            </el-row>
            <el-row>
              <el-form-item
                  label="项目状态"
                  prop="division.divisionStatus"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.divisionStatus"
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
                  label="成本业务线"
                  prop="lobId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.lobId"
                    placeholder="请选择成本业务线"
                    style="width: 350px"
                    :disabled="!enable"
                    filterable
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

            <el-row>
              <el-form-item
                  label="业务方向"
                  prop="lobId"
                  style="display: none;"
              >
                <el-input
                    v-model="lobName"
                    style="width: 350px"
                    :disabled="!enable"
                >
                </el-input>


              </el-form-item>
              <el-form-item
                  label="运管系统项目"
                  prop="division.tmpId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.tmpId"
                    style="width: 290px"
                    placeholder="请选择运管系统项目"
                    @change="handleTmpChange"
                    :disabled="!enable3"
                    filterable

                >
                  <el-option
                      v-for="item in transportManagementOptions"
                      :key="item.tmpId"
                      :label="item.tmpName"
                      :value="item.tmpId"
                  >
                  </el-option>
                </el-select>
                <el-button
                    type="primary"
                    :icon="enable3 ? Edit : View"
                    style="margin-left: 10px"
                    @click="showTmpChangeDialog"

                />
              </el-form-item>
              <el-form-item
                  label="交付主体"
                  prop="division.deptId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.deptId"
                    placeholder="请选择所属部门"
                    style="width: 350px"
                    :disabled="!enable"
                    clearable
                    filterable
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
          </el-card>
          <CustomTitle title="详细信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >
            <el-row>
              <el-form-item
                  label="客户"
                  prop="division.customerId"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <div style="display: flex; align-items: center; width: 350px">
                  <el-select
                      placeholder="请选择客户"
                      style="width: 310px"
                      v-model="_form.division.customerId"
                      :disabled="!enable"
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

              <!-- 新增销售字段 -->
              <el-form-item
                  label="销售"
                  prop="division.sale"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.sale"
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
            </el-row>
            <el-row>
              <el-form-item
                  label="合同状态"
                  prop="division.contractStatus"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.contractStatus"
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
                  v-if="showContractType"
                  label="合同类型"
                  prop="division.contractType"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.contractType"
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
            </el-row>
            <el-row>
              <el-form-item
                  label="项目开始时间"
                  prop="division.startTime"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-date-picker
                    v-model="_form.division.startTime"
                    placeholder="选择时间"
                    :picker-options="{
              selectableRange: '08:30:00-18:30:00',}"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-date-picker>
              </el-form-item>
              <el-form-item
                  label="项目结束时间"
                  prop="division.endTime"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-date-picker
                    v-model="_form.division.endTime"
                    placeholder="选择时间"
                    :picker-options="{
              selectableRange: '08:30:00-18:30:00',}"
                    style="width: 350px"
                    :disabled="!enable"
                ></el-date-picker>
              </el-form-item>
            </el-row>

            <el-row>
              <el-form-item
                  label="芯片平台"
                  prop="division.platform"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    placeholder="请选择芯片平台"
                    style="width: 350px ;"
                    v-model="_form.division.platform"
                    filterable
                    :disabled="!enable"
                    multiple
                >
                  <template #header>
                    <el-row style="width: 100%">
                      <el-input
                          v-model="hardwareForm"
                          class="option-input"
                          placeholder="输入添加的芯片平台名"
                          size="small"
                          style="width: 100%"
                          @keydown.enter="submitHardware"
                      >
                        <template #append>
                          <el-icon @click="submitHardware"><Select/></el-icon>
                        </template>
                      </el-input>
                    </el-row>
                  </template>
                  <el-option
                      v-for="item in platformOptions"
                      :key="item.hardwareId"
                      :label="item.hardware"
                      :value="item.hardwareId"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="OH版本" prop="division.oh"
                            style="display: flex;justify-content: space-between ; width: 50%;">
                <el-select
                    v-model="_form.division.oh"
                    placeholder="请选择OH版本"
                    style="width: 350px ;"
                    allow-create
                    filterable
                    :disabled="!enable"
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
            </el-row>
            <el-row>
              <el-form-item
                  label="OS方案"
                  prop="osProgram"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-select
                    v-model="_form.division.oh"
                    placeholder="请选择或输入OH版本"
                    style="width: 350px"
                    :disabled="!enable"
                    filterable
                    allow-create
                    default-first-option
                    @create="handleOhVersionCreate"
                >
                  <el-option
                      v-for="item in ohVersionOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item></el-form-item>
            </el-row>
          </el-card>

          <CustomTitle title="状态信息" color=""></CustomTitle>
          <el-card
              style="width: 100%;"
          >
            <el-row>
              <el-form-item
                  label="整体状态"
                  prop="division.exposure"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-tag :style="getExposureStyle(form.division.exposure)">
                  {{ getExposureText(form.division.exposure) }}
                </el-tag>
                <!--               res: {{res}}-->
                <el-tooltip v-if="enable">
                  <template #content>
                    <span>请通过提交阶段性总结更新</span><span style="color: #0E87F7">[整体状态]</span>
                  </template>
                  <el-icon :color="'#9d9d9d'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-form-item>

              <el-form-item v-if="_form.division.exposure !== 0"
                            label="风险类型"
                            prop="division.summary.exposureTypes"
              >

                <div class="scroll-row" style="display: flex; width: 350px; overflow-x: scroll; white-space: nowrap">
                  <el-tag v-for="type in form.division.summary.exposureType" style="margin-right: 5px">
                    {{ options_exposure_type.find(val => val.value === type)?.label }}
                  </el-tag>
                </div>
              </el-form-item>
              <el-form-item
                  v-if="_form.division.exposure !== 0"
                  label="风险描述"
                  prop="division.summary.exposureStatement"
                  style="display: flex;justify-content: space-between ; width: calc(50% + 500px); max-width: 100%"
              >
                <el-input
                    type="textarea"
                    v-model="_form.division.summary.exposureStatement"
                    style="width: 100%"
                    :disabled="true"
                    placeholder="请描述具体风险情况"
                ></el-input>
              </el-form-item>
            </el-row>

            <el-row>
              <el-form-item
                  label="立项工作量(人月)"
                  type="number"
                  style="display: flex;justify-content: space-between ; width: 100%;"
              >
                <el-input
                    size="large"
                    type="number"
                    :value="totalWorkLoad"
                    style="width: 350px"
                    disabled

                >
                  <template #append>人月</template>
                </el-input>
              </el-form-item>


              <el-form-item
                  v-if="enable"
                  label="工作量修正(人月)"
                  prop="division.currentWorkLoad"
                  type="number"
                  style="display: flex;justify-content: space-between ; width: 50%;"
              >
                <el-input
                    type="number"
                    v-model="_form.division.currentWorkLoad"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>人月</template>
                </el-input>
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item
                  label="项目工作量"
                  prop="division.presetWorkLoad"
                  type="number"
                  style="display: flex;justify-content: space-between ; width: 50%; max-width: 100%"

              >
                <div style="display: flex; align-items: center; gap: 10px;">
                  <el-input
                      size="large"
                      type="number"
                      v-model="_form.division.presetWorkLoad"
                      style="width: 290px"
                      :disabled="!enable2"
                      :formatter="(value: string) => Number(value).toFixed(4)"
                  >
                    <template #append>人月</template>
                  </el-input>
                  <el-button
                      type="primary"
                      style="margin-left: 5px"
                      @click="openPresetWorkLoadDialog"
                  >
                    <el-icon>
                      <Edit/>
                    </el-icon>  <!-- 使用 Element Plus 图标 -->
                  </el-button>
                </div>
              </el-form-item>
              <el-form-item
                  label="平台工作量"
                  prop="division.platformWorkLoad"
                  type="number"
                  style="display: flex;justify-content: space-between ;  width: 50%; max-width: 100%"
              >
                <div style="display: flex; align-items: center; gap: 40px;">
                  <el-input
                      size="large"
                      type="number"
                      v-model="_form.division.platformWorkLoad"
                      style="width: 350px"
                      :disabled="!enable"
                  >
                    <template #append>人月</template>
                  </el-input>
                </div>
              </el-form-item>

            </el-row>

            <el-row>
              <el-form-item
                  type="number"
                  prop="division.rawInvest"
                  style="display: flex; justify-content: space-between; width: 50%; align-items: center;"
              >
                <template #label>
                  <div style="display: flex; align-items: center;">
                    <el-tooltip raw-content effect="customized" placement="bottom-start">
                      <template #content>
                        <el-col>
                          <span style="font-size: 13px; font-weight: bolder; display: block">当前工作量: </span>
                          <el-row>
                            <span
                                style="font-size: 12px; margin-left: 4px"> - 当前工作量:（单位：人月）为项目参与人员单人工作量（单位：人月）的总和。</span>
                          </el-row>
                        </el-col>
                      </template>
                      <el-icon :color="'#797979'" style="margin-right: 5px;">
                        <InfoFilled/>
                      </el-icon>
                    </el-tooltip>
                    <span>当前工作量</span>
                  </div>
                </template>
                <el-input
                    type="number"
                    v-model="_form.division.rawInvest"
                    style="width: 350px"
                    :formatter="(value: string) => Number(value).toFixed(4)"
                    disabled
                >
                  <template #append>人月</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="加权当前工作量"
                  prop="division.invest"
                  type="number"
                  style="display: flex; justify-content: space-between; width: 50%; align-items: center;"
              >
                <template #label>
                  <div style="display: flex; align-items: center;">
                    <el-tooltip raw-content effect="customized" placement="bottom-start">
                      <template #content>
                        <el-col>
                          <span style="font-size: 13px; font-weight: bolder; display: block">加权当前工作量: </span>
                          <el-row>
                            <span style="font-size: 12px; margin-left: 4px"> - 加权当前工作量（单位：人月）为项目参与人员单人工作量（单位：人月）与其对应职级系数乘积的总和。</span>
                          </el-row>
                        </el-col>
                      </template>
                      <el-icon :color="'#797979'" style="margin-right: 5px;">
                        <InfoFilled/>
                      </el-icon>
                    </el-tooltip>
                    <span>加权当前工作量</span>
                  </div>
                </template>
                <el-input
                    type="number"
                    v-model="_form.division.invest"
                    style="width: 350px"
                    :formatter="(value: string) => Number(value).toFixed(4)"
                    disabled
                >
                  <template #append>加权人月</template>
                </el-input>
              </el-form-item>

            </el-row>

            <!--              新增字段项目工作量            -->

            <el-row>
              <el-form-item style="display: flex;justify-content: space-between ; width: 50%; margin-left: 0px">
                <template #label>
                  <div style="display: flex; align-items: center;">
                    <el-tooltip raw-content effect="customized" placement="bottom-start">
                      <template #content>
                        <el-col>
                          <span style="font-size: 13px; font-weight: bolder; display: block">切换运管项目功能: </span>
                          <el-row>
              <span
                  style="font-size: 12px; margin-left: 4px"> - 切换运管项目功能开启后，当加权当前工作量超过项目工作量时，运管系统项会自动变更</span>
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
                <el-switch v-model="_form.division.enableConvert" size="large" style="margin-left: 5%"
                           @change="handleSwitchChange"/>
              </el-form-item>


              <!--              <el-form-item-->
              <!--                  label="所属运管项目"-->
              <!--                  prop="division.presetTmp"-->
              <!--                  type="string"-->
              <!--                  style="display: flex;justify-content: space-between ; width: 50%;"-->
              <!--              >-->
              <!--                <div style="display: flex; align-items: center; width: 350px">-->
              <!--               <el-input-->
              <!--                   :value="selectedOptionLabel"-->
              <!--                   :readonly="true"-->
              <!--                   disabled-->
              <!--                   class="project-readonly-input">-->
              <!--               </el-input>-->

              <!--                </div>-->
              <!--&lt;!&ndash;                <el-switch v-model="isOpen" :disabled="!_form.division.enableConvert" size="large" style="margin-left: 4%" />&ndash;&gt;-->
              <!--&lt;!&ndash;                <el-button&ndash;&gt;-->
              <!--&lt;!&ndash;                    type="primary"&ndash;&gt;-->
              <!--&lt;!&ndash;                    :icon="isOpen ? Edit: View"&ndash;&gt;-->
              <!--&lt;!&ndash;                    @click="toggleEdit"&ndash;&gt;-->
              <!--&lt;!&ndash;                    style="margin-left: 4%"&ndash;&gt;-->
              <!--&lt;!&ndash;                    :disabled="!_form.division.enableConvert"&ndash;&gt;-->
              <!--&lt;!&ndash;                    :class="{'edit-active': isOpen}"&ndash;&gt;-->
              <!--&lt;!&ndash;                />&ndash;&gt;-->
              <!--              </el-form-item>-->


              <el-form-item
                  label="所属运管项目"
                  prop="division.presetTmp"
                  type="string"
                  style="display: flex;justify-content: space-between ; width: 50%; max-width: 100%;"
                  v-if="_form.division.enableConvert"
              >
                <div style="display: flex; align-items: center; gap:40px">
                  <el-select
                      v-model="_form.division.presetTmp"
                      placeholder="选择运管项目"
                      style="width: 350px"
                      clearable
                      disabled
                  >
                    <el-option
                        v-for="item in ExTmProjectlist"
                        :key="item.tmpId"
                        :label="item.tmpName"
                        :value="item.tmpId"
                    />
                  </el-select>
<!--                  <el-select-->
<!--                      v-model="_form.division.tmpId"-->
<!--                      style="width: 290px"-->
<!--                      placeholder="请选择运管系统项目"-->
<!--                      clearable-->
<!--                      filterable-->
<!--                  >-->
<!--                    <el-option-->
<!--                        v-for="item in ExTmProjectlist"-->
<!--                        :key="item.tmpId"-->
<!--                        :label="item.tmpName"-->
<!--                        :value="item.tmpId"-->
<!--                    >-->
<!--                    </el-option>-->
<!--                  </el-select>-->

                </div>
                <!--                <el-switch v-model="isOpen" :disabled="!_form.division.enableConvert" size="large" style="margin-left: 4%" />-->
                <!--                <el-button-->
                <!--                    type="primary"-->
                <!--                    :icon="isOpen ? Edit: View"-->
                <!--                    @click="toggleEdit"-->
                <!--                    style="margin-left: 4%"-->
                <!--                    :disabled="!_form.division.enableConvert"-->
                <!--                    :class="{'edit-active': isOpen}"-->
                <!--                />-->
              </el-form-item>

            </el-row>


            <el-row>
              <el-form-item
                  label="交付进度(%)"
                  prop="division.delivery"
                  type="number"
                  style="display: flex; justify-content: space-between; width: 50%;"
              >
                <el-input
                    type="number"
                    v-model="_form.division.delivery"
                    style="width: 350px"
                    :disabled="true"
                >
                  <template #append>%</template>
                </el-input>
                <el-tooltip v-if="enable">
                  <template #content>
                    <span>请通过提交阶段性总结更新</span><span style="color: #0E87F7">[交付进度]</span>
                  </template>
                  <el-icon :color="'#9d9d9d'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-form-item>

              <el-form-item
                  label="确收进度(%)"
                  prop="division.nre"
                  type="number"
                  style="display: flex;justify-content: space-between; width: 50%;"
              >
                <el-input
                    type="number"
                    v-model="_form.division.nre"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>%</template>
                </el-input>
              </el-form-item>

              <el-form-item
                  label="回款进度(%)"
                  prop="division.paymentProgress"
                  type="number"
                  style="display: flex;justify-content: space-between; width: 50%;"
              >
                <el-input
                    type="number"
                    v-model="_form.division.paymentProgress"
                    style="width: 350px"
                    :disabled="!enable"
                >
                  <template #append>%</template>
                </el-input>
              </el-form-item>
            </el-row>


            <el-form-item
                label="备注"
                prop="brief"
                style="display: flex;justify-content: space-between ; width: calc(50% + 500px); max-width: 100%"
            >
              <el-input
                  size="large"
                  type="textarea"
                  v-model="_form.division.brief"
                  style="width: 100%"
                  :disabled="!enable"
              ></el-input>
            </el-form-item>
            <el-form-item
                v-if="!isEdit"
                label="一句话进展"
                prop="division.summary"
                style="display: flex;justify-content: space-between ; width: calc(50% + 500px); max-width: 100%"
            >
              <el-input
                  type="textarea"
                  :model-value="_form.division.summary ? form.division.summary.summary : ''"
                  style="width: 100%"
                  disabled
              >
              </el-input>
            </el-form-item>
          </el-card>


          <!--             <el-form-item
          label="项目评估"
          prop="evaluateId"
        >
          <el-input
            size="large"
            v-model="_form.evaluateId"
            style="width: 350px"
            :disabled="!enable"
          ></el-input>
        </el-form-item> -->


        </div>
      </el-form>
    </el-card>
    <el-dialog v-model="dialogVisible_summary" width="600px" center :show-close="false" :close-on-click-modal="false"
               :close-on-press-escape="false" style="border-radius: 10px">
      <template #header="{ close, titleId, titleClass }">
        <h3 style="color:black;">项目总结 —— {{ (new Date()).toLocaleDateString() }}</h3>
      </template>
      <div style="font-weight: bold;margin-bottom: 10px;">项目进展</div>
      <el-input type="textarea" v-model="form_summary.summary" placeholder="请输入项目进展" rows="5"
                style="width: 100%;">
      </el-input>


      <el-col style="margin-top: 12px">
        <!--        <el-row style="align-items: center">-->
        <!--          <span style="font-size: 12px; font-weight: bold">::before 项目风险:</span>-->
        <!--          <el-radio-group v-model="exposure" style="margin-left: 8px">-->
        <!--            <el-radio :value="false" border>无风险</el-radio>-->
        <!--            <el-radio :value="true" border>有风险</el-radio>-->
        <!--          </el-radio-group>-->
        <!--        </el-row>-->

        <el-form ref="formRef_summary" :model="form_summary" :rules="formRules_summary">
          <el-form-item
              class="exposure-item"
              label="交付进度(%)"
              prop="delivery"
              type="number"
              style="display: flex; justify-content: space-between; width: 50%;"
              required
          >
            <el-input
                type="number"
                :max="100"
                :min="0"
                v-model="form_summary.delivery"
                style="width: 350px"
            >
              <template #append>%</template>
            </el-input>
          </el-form-item>
          <el-form-item prop="exposure" class="exposure-item" label="项目风险" required>
            <el-radio-group v-model="form_summary.exposure" style="margin-left: 8px">
              <el-radio class="radio-exposure-no" :value="false" border>无风险</el-radio>
              <el-radio class="radio-exposure-is" :value="true" border>有风险</el-radio>
            </el-radio-group>
          </el-form-item>

          <div v-if="form_summary.exposure" style="margin-top: 12px">
            <el-form-item prop="exposureType" class="exposure-item" label="风险类型" required>
              <el-select v-model="form_summary.exposureType" multiple clearable filterable collapse-tags
                         collapse-tags-tooltip
                         placeholder="请选择风险类型" style="min-width: 150px; width: 200px">
                <el-option v-for="item in options_exposure_type" :key="item.value" :value="item.value"
                           :label="item.label"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item prop="exposureLevel" class="exposure-item" label="风险等级" required>
              <el-radio-group v-model="form_summary.exposureLevel">
                <el-radio v-for="item in options_exposure_level" :value="item.value"
                          :style="{backgroundColor: item.color_bg, fontColor: item.color_font}"
                          style="padding-left: 12px; padding-right: 12px; border-radius: 20px">
                  <template #default>
                  <span :style="{color: item.color_font}">
                    {{ item.label }}
                  </span>
                  </template>
                </el-radio>
              </el-radio-group>

            </el-form-item>
            <el-form-item prop="exposureStatement" required>
              <el-input type="textarea" v-model="form_summary.exposureStatement" placeholder="请输入风险说明" rows="5"
                        style="width: 100%;">
              </el-input>
            </el-form-item>
            <div style="font-weight: bold;margin: 10px 0;">解决措施</div>
            <el-input type="textarea" v-model="form_summary.solution" placeholder="请输入解决措施" rows="5"
                      style="width: 100%;">
            </el-input>
          </div>
        </el-form>
      </el-col>
      <template #footer>
        <el-row class="dialog-footer"
                style="justify-content: space-between; width: 100%; padding-left: 30px; padding-right: 30px">
          <el-button @click="exitSummary">取消</el-button>
          <el-button type="primary" @click="submitSummary">
            提交
          </el-button>
        </el-row>
      </template>
    </el-dialog>

    <!-- 独立修改对话框 -->
    <el-dialog
        v-model="dialogVisible"
        title="修改项目工作量"
        width="30%"
    >
      <!--      测试数据-->
      <!--      {{ tempData }}-->
      <!--      -&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;&#45;-->
      <!--      {{_form}}-->

      <el-form :model="tempData" label-width="auto">
        <el-form-item label="项目工作量（人月）">
          <el-input
              type="number"
              v-model="tempData.presetWorkLoad"
              style="width: 100%"

          >
            <template #append>人月</template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
    <span class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmEdit">确认</el-button>
    </span>
      </template>
    </el-dialog>


    <AddCustomerDialog
        v-model:visible="addCustomerDialogVisible"
        @success="handleCustomerAdded"
    />
  </el-col>

  <el-dialog
      v-model="showConfirmDialog"
      title="确认切换运管项目"
      width="500px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      @close="closeConfirmDialog"

  >
    <div class="confirm-content">
      <p>您正在尝试切换到项目: <b><i>{{ selectedTmpName }}</i></b></p>
      <p>是否将历史工作量转移到新运管项目</p>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancelSwitch">取消操作</el-button>
        <el-button @click="confirmSwitch">确认切换</el-button>
        <el-button
            type="primary"
            @click="confirmSwitchChange"
            :disabled="countdownSeconds > 0"
        >
          确认切换并转移<span v-if="countdownSeconds > 0" class="countdown-text">
          ({{ countdownSeconds }}秒)
        </span>
        </el-button>


      </div>
    </template>
  </el-dialog>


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
            filterable
            clearable
        >
          <el-option
              v-for="item in ExTmProjectlist"
              :key="item.tmpId"
              :label="item.tmpName"
              :value="item.tmpId"
          />
        </el-select>

        <div class="description">
          <i class="el-icon-info"></i>
          <span>运管自动化映射功能：当加权当前工作量超过项目工作量时，运管项目会自动变更</span>
        </div>

        <div class="dialog-actions">
          <el-button @click="cancelSelection">取消</el-button>
          <el-button type="primary" @click="confirmSelection">确认选择</el-button>
        </div>
      </div>

      <!-- 确认区域 -->
      <div v-if="selectionConfirmed" class="confirmation-section">
        <div class="warning-banner">
          <i class="el-icon-warning-outline"></i>
          <div>
            <p class="warning-title">警告</p>
            <p class="warning-content">加权当前工作量已超过项目工作量，运管映射将<span class="highlight">立即更改</span>。
            </p>
          </div>
        </div>

        <div class="final-check">
          <el-checkbox
              v-model="acknowledged"
              :disabled="countdownSeconds2 > 0"
              class="custom-checkbox"
          >
      <span class="checkbox-label">
        我已理解并确认风险
        <span v-if="countdownSeconds2 > 0" class="countdown-text">
          ({{ countdownSeconds2 }}秒后可用)
        </span>
      </span>
          </el-checkbox>
          <div class="selected-option-preview">
            <span>已选择: </span>
            <span class="preview-value">{{ selectedOptionLabel }}</span>
          </div>

          <div class="dialog-actions">
            <el-button @click="goBackToSelection">返回修改</el-button>
            <el-button
                type="primary"
                :disabled="!acknowledged"
                @click="finalConfirm"
                class="final-confirm-button"
            >
              最终确认
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import {computed, onMounted, onUpdated, reactive, ref, watch, watchEffect} from "vue";
import {ElMessage, ElMessageBox, type FormInstance} from "element-plus";
import {
  addOH,
  archiveProject,
  getAllLob,
  getAllOh,
  getAllProjectType, getDeptOpts,
  saveSummary,
  updateContractStatus,
  updateDivisionStatus, updateEnableConvert, checkThreshold,
  updateProject, updateTmp
} from "@/api/ProjectApi";
import {getSaleSampleAll, getSampleUser} from "@/api/UserApi";
import ProjectInfoEntity from "@/model/entity/ProjectInfoEntity";
import {getSampleCustomer} from "@/api/CustomerApi";
import {add, getSampleHardWare} from "@/api/HardwareApi";
import {getSampleOSProgram} from "@/api/OSProgramApi";
import CommonUtil from "@/utils/CommonUtil";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {getSampleExTmProject} from "@/api/ExTmProjectApi";
import {InfoFilled, Plus} from '@element-plus/icons-vue';
import AddCustomerDialog from '@/views/components/AddCustomerDialog.vue'
import {assets} from "@/utils/Constants";
import {type TimelineItem} from "@/views/personnel/components/TrainTimeLine.vue";
import {getRoleId} from "@/api/RoleUserApi";
import {Edit, View} from '@element-plus/icons-vue';

const props = defineProps<{
  form: ProjectInfoEntity;
  enable: boolean;
}>();

const _form = reactive<ProjectInfoEntity>(props.form)

const originInfo = ref<ProjectInfoEntity>();

const formRef = ref<FormInstance | null>(null);

const formRef_summary = ref<FormInstance | null>(null);

const emit = defineEmits(['getData'])

const isEdit = ref<boolean>(false);

const enable = ref<boolean>(props.enable);
// 加权阈值修改专用
const enable2 = ref<boolean>(props.enable);

const enable3 = ref<boolean>(props.enable);

const dialogVisible_warning = ref<boolean>(false);

const dialogVisible_summary = ref<boolean>(false);

const loading = ref(false);

const tmProjectRef = ref<FormInstance | null>(null);

const dialogVisible_tmp = ref<boolean>(false);

const isOpen = ref<boolean>(false)
const showConfirmDialog = ref(false)
const countdownSeconds = ref(5)
// 倒计时计时器
let countdownTimer: number | null = null
const selectedTmpId = ref<string | null>(null)
// 选择的项目名称
const selectedTmpName = ref('')
// 是否显示对话框
const showSelectionDialog = ref(false)
// 计算倒计时百分比（用于进度条）
const countdownPercentage = computed(() => {
  return (5 - countdownSeconds2.value) * 20
})
const countdownSeconds2 = ref(5)
// 倒计时计时器
let countdownTimer2 = null
// 开始倒计时
const startCountdown2 = () => {
  countdownSeconds2.value = 5
  clearInterval(countdownTimer2)

  countdownTimer2 = setInterval(() => {
    countdownSeconds2.value--

    if (countdownSeconds2.value <= 0) {
      clearInterval(countdownTimer2)
      countdownTimer2 = null
    }
  }, 1000)
}
//选中id
// const getStoredSelectedProject = () => {
//   const stored = localStorage.getItem('selectedTmProject')
//   return stored ? JSON.parse(stored) : null
// }
//
// const setStoredSelectedProject = (tmpId) => {
//   localStorage.setItem('selectedTmProject', JSON.stringify(tmpId))
// }

// 选中的项目ID - 优先使用存储的值
const selectedOption = ref("141075328373231616")
// 选择是否已被确认
const selectionConfirmed = ref(false)
// 风险是否已被确认
const acknowledged = ref(false)
// 获取当前选择的选项标签
let selectedOptionLabel = computed(() => {
  const option = ExTmProjectlist.value.find(item => item.tmpId === selectedOption.value)
  return option?.tmpName
})
const originalSwitchState = ref(false)
const operationCompleted = ref(false)
const handleSwitchChange = (value) => {
  operationCompleted.value = false
  originalSwitchState.value = _form.division.enableConvert
  console.log(originalSwitchState.value)

  if (value) {
    showSelectionDialog.value = true
    selectionConfirmed.value = false
    acknowledged.value = false
    // const stored = getStoredSelectedProject()
    // if (stored) {
    //   selectedOption.value = stored.tmpId
    // }
  } else {
    ElMessage.info('已关闭运管自动化映射功能')
    selectedOption.value = '141075328373231616'
  }
}
// 确认选择的选项
const confirmSelection = async () => {
  startCountdown2()
  if (!selectedOption.value) {
    ElMessage.warning('请先选择一个项目类型')
    return
  }
  // const selected = ExTmProjectlist.value.find(item => item.tmpId === selectedOption.value)
  // if (selected) {
  //   setStoredSelectedProject(selected)
  // }
  // _form.division.presetTmp = selectedOption.value
  checkThreshold({
    projectId:props.form.projectId,
    presetWorkLoad:props.form.division.presetWorkLoad
  }).then(res => {
    if (res.code === 200) {
      console.log(res)
      if (res.enable) {
        selectionConfirmed.value = false
        operationCompleted.value = false
        showSelectionDialog.value = false
        updateEnableConvert({
          projectId: props.form.projectId,
          enableConvert: props.form.division.enableConvert,
          tmpId: selectedOption.value
        }).then(res => {
          if (res.code === 200) {
            setTimeout(() => {
              emit('getData')
            }, 100)
          }
        })

        // _form.division.presetTmp = selectedOption.value
        // show.value = true
      }else{
        selectionConfirmed.value = true
      }
    }
  })

}
// 返回选项选择
const goBackToSelection = () => {
  selectionConfirmed.value = false
}
// 取消选择
const cancelSelection = () => {
  showSelectionDialog.value = false
  selectedOption.value = '141075328373231616';
}

// 最终确认
const finalConfirm = async () => {
  updateEnableConvert({
    projectId: props.form.projectId,
    enableConvert: props.form.division.enableConvert,
    tmpId: selectedOption.value
  }).then(res => {
    if (res.code === 200) {
      ElMessage.success({
        message: `已启用${selectedOptionLabel.value}功能`,
        duration: 3000
      })
      showSelectionDialog.value = false
      selectionConfirmed.value = false
      acknowledged.value = false
    }
  })
  operationCompleted.value = true//最终确认的标志
  setTimeout(() => {
    emit('getData')
  }, 100)

}


const closeSelectionDialog = () => {
  if (!operationCompleted.value) {
    emit('getData')
  }
  operationCompleted.value = false
}
// 开始倒计时
const startCountdown = () => {
  countdownSeconds.value = 5

  if (countdownTimer) {
    clearInterval(countdownTimer)
  }

  countdownTimer = setInterval(() => {
    countdownSeconds.value--

    if (countdownSeconds.value <= 0) {
      clearInterval(countdownTimer as number)
      countdownTimer = null
    }
  }, 1000)
}

// 确认切换
const confirmSwitchChange = () => {
  if (selectedTmpId.value !== null) {
    // 实际执行切换操作
    _form.division.tmpId = selectedTmpId.value
    ElMessage.success(`已切换到项目: ${selectedTmpName.value}`)
  }

  // 关闭对话框
  showConfirmDialog.value = false
  enable3.value = false
  console.log(props.form.projectId, selectedTmpId)
  updateTmp({
    projectId: props.form.projectId,
    enable: 1,
    tmpId: selectedTmpId.value,
  }).then((res) => {
    console.log(res)
  })
  setTimeout(() => {
    emit('getData')
  }, 100)
}
// 取消切换
const cancelSwitch = () => {
  showConfirmDialog.value = false
  enable3.value = false
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
  ElMessage.info('操作已取消')
  emit('getData')
}
const confirmSwitch = () => {
  // 清除倒计时
  if (selectedTmpId.value !== null) {
    // 实际执行切换操作
    _form.division.tmpId = selectedTmpId.value
  }
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
  // 关闭对话框
  showConfirmDialog.value = false
  ElMessage.info('确认更换')
  enable3.value = false
  updateTmp({
    projectId: props.form.projectId,
    enable: 0,
    tmpId: selectedTmpId.value,
  }).then((res) => {
    console.log(res)
  })
  emit('getData')
}

// 手动打开对话框
const showTmpChangeDialog = () => {
  // 如果没有当前选择，则提示
  enable3.value = !enable3.value

  if (_form.division.tmpId === null) {
    ElMessage.warning('请先选择一个项目')
    return
  }

}

const closeConfirmDialog = () => {
  showConfirmDialog.value = false
  enable3.value = false
  emit('getData')
}
watch(enable3, (newValue) => {
  if (newValue) {
    // 只有当 enable3 变为 true 时才显示提示
    ElMessage.warning({
      message: '您已打开运管系统项目列表，请谨慎操作',
      duration: 2000,
    })
  }
})


const ExTmProjectlist = ref<
    {
      tmpId: string;
      tmpSerial: string;
      tmpName: string;
    }[]
>([]);
const form_summary = reactive<{
  summary: string,
  delivery: number,
  exposure: boolean,
  exposureType: number[],
  exposureLevel: number,
  exposureStatement: string,
  solution: string
}>({
  summary: _form.division.summary.summary,
  delivery: _form.division.delivery,
  exposure: _form.division.summary.exposure ?? false,
  exposureType: _form.division.summary.exposureType,
  exposureLevel: _form.division.summary.exposureLevel,
  exposureStatement: _form.division.summary.exposureStatement,
  solution: _form.division.summary.solution
})

const hardwareForm = ref<string>('')
const ohForm = ref<string>('')
const totalWorkLoad = computed(() => {
  const preset = Number(_form.division.presetWorkLoad) || 0;
  const platform = Number(_form.division.platformWorkLoad) || 0;
  return Number(preset + platform).toFixed(4)

});

const options_exposure_type = [
  {label: '人力资源风险', value: 1},
  {label: '技术风险', value: 2},
  {label: '进度风险', value: 3},
  {label: '成本风险', value: 4},
  {label: '范围风险', value: 5},
  {label: '质量风险', value: 6},
  {label: '沟通风险', value: 7},
  {label: '外部风险', value: 8}
]

const options_exposure_level = [
  {value: 1, label: "低风险", color_bg: 'rgba(253, 246, 236)', color_font: 'rgba(231, 166, 68)'},
  {value: 2, label: "中风险", color_bg: 'rgb(255,235,219)', color_font: 'rgba(251,139,27)'},
  {value: 3, label: "高风险", color_bg: 'rgba(254, 240, 240)', color_font: 'rgba(245, 108, 108)'}
]

const show = ref(false)
// 对话框相关
const dialogVisible = ref(false);
const tempData = reactive({
  projectId: '',
  presetWorkLoad: 0
});

// 打开对话框
const openPresetWorkLoadDialog = () => {
  // 将当前表单值赋给临时数据
  tempData.presetWorkLoad = Number(_form.division.presetWorkLoad).toFixed(4);
  tempData.projectId = _form.projectId;
  dialogVisible.value = true;
};


const submitP = async () => {
  let flag = true;
  let isSame = JSON.stringify(transformProjectInfoEntityToDto(_form)) === JSON.stringify(transformProjectInfoEntityToDto(originInfo.value as ProjectInfoEntity))
  if (!isSame) {
    // 创建一个深拷贝，避免数据被意外修改
    const formData = JSON.parse(JSON.stringify(_form));

    const projectWithIdDto = {
      ...transformProjectInfoEntityToDto(formData),
      division: {
        ...transformProjectInfoEntityToDto(formData).division,
      }
    };

    console.log("-------projectWithIdDto-------", projectWithIdDto);
    // isFirstRun.value = true
    // console.log("submit提交后isFirstRun：", isFirstRun.value)

    let updateRes = await updateProject(projectWithIdDto);
    if (updateRes.code == 200) {
      ElMessage({
        message: '项目工作量更新成功',
        type: 'success',
      });
    }
  }
}
const confirmEdit = async () => {
  // 更新表单数据
  dialogVisible.value = false;
  const res = await checkThreshold(tempData)
  console.log(res)
  if (res.enable == true) {
    console.log("meiwenti")
    _form.division.presetWorkLoad = tempData.presetWorkLoad;
    submitP()
    setTimeout(() => {
      emit('getData')
    }, 100)
  }
  if (res.enable === false) {
    // 弹出警告框，询问用户是否继续
    try {
      await ElMessageBox.confirm(
          '当前操作可能存在风险（加权当前工作量大于项目工作量），是否继续修改？', // 提示信息
          '警告', // 标题
          {
            confirmButtonText: '继续',
            cancelButtonText: '取消',
            type: 'warning', // 警告样式
          }
      );
      // 用户点击“继续”，执行修改逻辑
      console.log("用户选择继续修改");
      _form.division.presetWorkLoad = tempData.presetWorkLoad;
      // 这里可以添加额外的逻辑，比如重新提交或标记状态
      submitP()
      setTimeout(() => {
        emit('getData')
      }, 100)


    } catch (error) {
      // 用户点击“取消”，不做任何操作
      console.log("用户取消修改");
    }
  } else {
    console.warn("未知的 enable 值:", res.enable);
  }

};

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
const validateQuantity_work = (rule: any, value: string, callback: any) => {
  const numberValue = Number(value);
  if (isNaN(numberValue)) {
    return callback(new Error('工作量必须是数字'));
  } else {
    return callback();
  }
};

const validateExposureLevel = (rule: any, value: number, callback: (err?: Error) => void) => {
  if (!options_exposure_level.map(val => val.value).includes(value)) {
    callback(new Error("请选择项目风险状态"));
  } else {
    callback();
  }
};

const formRules = ref<any>({
  'division.divisionStatus': [{required: true, message: "请选择项目状态", trigger: "blur"}],
  'lobId': [{required: true, message: "请输入业务成本线", trigger: "blur"}],
  'projectSerial': [{required: true, message: "请输入项目编号", trigger: "blur"}],
  'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
  'division.tmpId': [{required: true, message: "请输入运管系统项目", trigger: "blur"}],
  'division.divisionType': [{required: true, message: "请输入项目类型", trigger: "blur"}],
  'division.divisionManager': [{required: true, message: "请选择项目经理", trigger: "blur"}],
  'division.customerId': [{required: true, message: "请选择客户", trigger: "blur"}],
  'division.totalWorkLoad': [{validator: validateQuantity_work, trigger: 'blur'}],
  'division.currentWorkLoad': [{validator: validateQuantity_work, trigger: 'blur'}],
  'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
  'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}],
  'division.contractStatus': [{required: true, message: "请选择合同状态", trigger: "blur"}],
  'division.contractType': [{required: true, message: "请选择合同类型", trigger: "blur"}],
  // 'division.sale': [{required: true, message: "请添加销售名称", trigger: "blur"}],
  'division.paymentProgress': [{required: true, message: "", trigger: "blur"}],
  'division.startTime': [{required: true, message: "请输入项目开始时间", trigger: "blur"}],
  // 'division.platformWorkLoad': [{required: true, message: "请输入平台工作量", trigger: "blur"}],

})

const formRules_summary = ref<any>({
  'summary': [{required: true, message: "请输入项目总结", trigger: "blur"}],
  'delivery': [{required: true, message: "请输入交付进度", trigger: "blur"}],
  'exposure': [{required: true, message: "请选择风险状态", trigger: "blur"}],
  'exposureType': [{required: true, message: "请选择风险类型", trigger: "blur"}],
  'exposureLevel': [{required: true, message: "请选择风险等级", validator: validateExposureLevel, trigger: "blur"}],
  'exposureStatement': [{required: true, message: "请输入风险描述", trigger: "blur"}],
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

const projectTypeOptions = ref<
    {
      projectTypeId: number;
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

const deptOptions = ref<{
  deptId: string;
  deptName: string;
}[]>([]);

const customerOptions = ref<
    {
      customerId: string;
      customerName: string;
      brief: string;
    }[]
>([]);

const exposureOptions = ref<
    { id: number; value: string, color_bg: string, color_font: string }[]
>([
  {id: 0, value: "正常", color_bg: 'rgba(240, 249, 235)', color_font: 'rgba(103, 194, 58)'},
  {id: 1, value: "低风险", color_bg: 'rgba(253, 246, 236)', color_font: 'rgba(231, 166, 68)'},
  {id: 2, value: "中风险", color_bg: 'rgb(255,235,219)', color_font: 'rgba(251,139,27)'},
  {id: 3, value: "高风险", color_bg: 'rgba(254, 240, 240)', color_font: 'rgba(245, 108, 108)'},
])

const platformOptions = ref<
    {
      hardwareId: string;
      hardware: string;
      chip: string;
    }[]
>([]);

const ohOptions = ref<
    string[]
>([])

const osProgramOptions = ref<
    {
      programId: string;
      programName: string;
      brief: string;
    }[]
>([])

// 添加OH版本选项
const ohVersionOptions = ref([
  {value: '3.2', label: '3.2'},
  {value: '4.1', label: '4.1'},
  {value: '5.0', label: '5.0'}
]);

// 添加OH版本创建新选项的处理函数
const handleOhVersionCreate = (val: string) => {
  ohVersionOptions.value.push({
    value: val,
    label: val
  });
  _form.division.oh = val;
};

const statusOptions = reactive([
  // { statusNum: -1, status: "已废弃" },
  // {statusNum: 1, status: "已立项"},
  {statusNum: 2, status: "评估中"},
  {statusNum: 3, status: "已评估"},
  {statusNum: 4, status: "待启动"},
  {statusNum: 5, status: "执行"},
  {statusNum: 6, status: "暂停"},
  {statusNum: 7, status: "完成"},
  {statusNum: 8, status: "预研中"},
  {statusNum: 9, status: "维保"},
  {statusNum: -1, status: "废弃"},
  {statusNum: 1, status: "未立项"},
]);

const dialogVisible_customer = ref<boolean>(false);

const lobName = computed(() => {
  const lob = lobOptions.value.find(lob => lob.lobId === _form.lobId);
  return lob ? lob.lobName : '';
});
function getExTmProject() {
  getSampleExTmProject({}).then(res => {
    console.log(res)
    ExTmProjectlist.value = res.list
  })
}

const permission = ref<boolean>(false)

function editEnable() {
  if (!enable.value) {
    // 获取权限
    // dialogVisible.value = !dialogVisible.value;
  }
  isEdit.value = !isEdit.value;
  enable.value = !enable.value;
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
    isEdit.value = !isEdit.value;
    enable.value = !enable.value;
    emit('getData')
  })
}

function showDialog() {
  form_summary.summary = _form.division?.summary?.summary ?? '';
  form_summary.delivery = _form.division?.summary?.delivery ?? 0;
  form_summary.exposure = _form.division?.summary?.exposure ?? false;
  form_summary.exposureLevel = _form.division?.summary?.exposureLevel ?? 0;
  form_summary.exposureType = _form.division?.summary?.exposureType ?? [];
  form_summary.exposureStatement = _form.division?.summary?.exposureStatement ?? '';
  form_summary.solution = _form.division?.summary?.solution ?? '';
  dialogVisible_summary.value = true;
}

function getExposureText(exposure: number) {
  // 使用 find 方法查找匹配的对象
  const exposureOption = exposureOptions.value.find(option => option.id === exposure);
  // 返回匹配对象的 value 属性，如果没有找到则返回空字符串
  return exposureOption ? exposureOption.value : '';
}

function getExposureStyle(exposure: number) {
  let res = {
    backgroundColor: '#ffffff',
    color: '#ffffff'
  }
  for (let e of exposureOptions.value) {
    if (e.id === exposure) {
      res.backgroundColor = e.color_bg
      res.color = e.color_font
    }
  }
  return res
}

function exitSummary() {
  ElMessageBox.confirm('退出编辑将丢失已有数据?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    dialogVisible_summary.value = false;
  })
}

function submitHardware() {
  let submitForm = {
    hardware: hardwareForm.value
  }
  add(submitForm).then((res) => {
    if (res.code == 200) {
      getSampleHardWare({}).then((res) => {
        if (res.code === 200) {
          platformOptions.value = res.list;
          hardwareForm.value = ''
        }
      });
      ElMessage.success('添加标签成功')
      loading.value = false;
    } else {
      ElMessage.error('添加标签失败')
      loading.value = false;
    }
  })
}

function submitOH() {
  let submitForm = {
    oh: ohForm.value
  }
  addOH(submitForm).then((res) => {
    if (res.code == 200) {
      getAllOh({}).then((res) => {
        if (res.code === 200) {
          ohOptions.value = res.list;
          ohForm.value = ''
        }
      })
      ElMessage.success('添加标签成功')
      loading.value = false;
    } else {
      ElMessage.error('添加标签失败')
      loading.value = false;
    }
  })
}

function updateArchive(type: string) {
  if (!permission.value) {
    ElMessage.warning('您的权限不足!')
    return
  }

  console.log(_form)
  console.log(_form.division)
  console.log(type)

  if (_form.division.divisionStatus != 7 && _form.division.divisionStatus != -1 && type === 'archive') {
    ElMessage.warning('项目未处于完成/废弃状态，无法归档！')
  } else {
    ElMessageBox.confirm(`确定${type === 'archive' ? '归档' : '取消归档'}该项目?`, '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      let templateForm = {
        type: type,
        divisionId: _form.division.divisionId
      }
      archiveProject(templateForm).then((res) => {
        if (res.code === 200) {
          if (type === 'archive') {
            ElMessage({
              type: 'success',
              message: '归档成功'
            })
          } else if (type === 'unarchive') {
            ElMessage({
              type: 'success',
              message: '取消归档成功'
            })
          }
          emit('getData')
        }
      })
    })
  }
}

async function submit() {
  const valid = await formRef.value?.validate();
  if (valid) {

    let flag = true;
    let isSame = JSON.stringify(transformProjectInfoEntityToDto(_form)) === JSON.stringify(transformProjectInfoEntityToDto(originInfo.value as ProjectInfoEntity))
    if (!isSame) {
      // 创建一个深拷贝，避免数据被意外修改
      const formData = JSON.parse(JSON.stringify(_form));
      const projectWithIdDto = {
        ...transformProjectInfoEntityToDto(formData),
        division: {
          ...transformProjectInfoEntityToDto(formData).division,
        }
      };
      console.log("-------projectWithIdDto-------", projectWithIdDto);
      // isFirstRun.value = true
      // console.log("submit提交后isFirstRun：", isFirstRun.value)
      try {
        const updateRes = await updateProject(projectWithIdDto);
        if (updateRes.code !== 200) {
          flag = false;
        }
      } catch (error) {
        flag = false;
      }
    }
    // setTimeout(async () => {
      if (_form.division.divisionStatus != originInfo.value?.division.divisionStatus) {
        let templateForm = {
          divisionId: _form.division.divisionId,
          divisionStatus: _form.division.divisionStatus
        }
        try {
          const res = await updateDivisionStatus(templateForm);
          console.log(res)
          if (res.code != 200) {
            flag = false;  // 如果返回的 code 不是 200，设置 flag 为 false
          }
        } catch (error) {
          flag = false;  // 如果请求失败，也设置 flag 为 false
        }
      }
      if (_form.division.contractStatus != originInfo.value?.division.contractStatus) {
        let templateForm = {
          divisionId: _form.division.divisionId,
          contractStatus: _form.division.contractStatus
        }
        try {
          const res = await updateContractStatus(templateForm);
          if (res.code != 200) {
            flag = false;  // 如果返回的 code 不是 200，设置 flag 为 false
          }
        } catch (error) {
          flag = false;  // 如果请求失败，也设置 flag 为 false
        }
      }
      // 如果 flag 为 true，表示请求都成功
      if (flag) {
        ElMessage.success({
          message: '修改项目成功'
        });
        isEdit.value = !isEdit.value;
        enable.value = !enable.value;
      }

      emit('getData')
    // }, 500)

  } else {
    ElMessage.error({
      message: "基本信息填写有误，请完善",
      duration: 2000
    });
    return false;
  }
}

async function submitSummary() {
  const flag = await formRef_summary.value?.validate()
  if (flag) {
    ElMessageBox.confirm(`确认提交${(new Date()).toLocaleDateString()}项目阶段性总结?`, '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning'
    }).then(() => {
      saveSummary({
        divisionId: _form.division.divisionId,
        summary: form_summary.summary,
        delivery: form_summary.delivery,
        exposure: form_summary.exposure,
        exposureType: form_summary.exposureType,
        exposureLevel: form_summary.exposureLevel,
        exposureStatement: form_summary.exposureStatement,
        solution: form_summary.solution
      }).then((res) => {
        dialogVisible_summary.value = false;
        if (res.code == 200) {
          ElMessage.success({
            message: '提交成功'
          })
        }
        emit('getData')
      })
    })
  } else {
    ElMessage.error({
      message: "请填写完整的总结内容",
      duration: 2000
    });
  }
}

function initData() {
  originInfo.value = JSON.parse(JSON.stringify(_form));
  loading.value = true;

  // 初始化lobDataList
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobDataList.value = res.list;
      lobOptions.value = res.list.map((val: any) => ({
        lobId: val.lobId,
        lobName: val.lobName
      }));
    }
  });

  getAllProjectType().then((res) => {
    if (res.code === 200) {
      projectTypeOptions.value = res.list;
    }
  });

  getSampleExTmProject({}).then((res) => {
    if (res.code === 200) {
      transportManagementOptions.value = res.list;
    }
  });

  let userFilter = [
    {
      type: 'or',
      value: [{
        field: 'status',
        type: 'in',
        value: [1, 2]
      }, {
        field: "userId",
        type: 'equal',
        value: _form.division.divisionManager
      }],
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

  // 获取销售数据
  getSaleSampleAll([]).then((res) => {
    if (res.code === 200) {
      saleOptions.value = res.list;
    }
  });

  getDeptOpts().then((res) => {
    if (res.code === 200) {
      deptOptions.value = res.list;
    }
  });

  const userStr = localStorage.getItem('STORAGE_USER')
  const userId = userStr ? JSON.parse(userStr).userId : null;

  getRoleId(userId).then((res) => {
    const roleIdList = res.roleIdList
    for (const roleId of roleIdList) {
      if (roleId == '0' || roleId == '7') {
        permission.value = true
        break
      }
    }
  })

  loading.value = false
}

function transformProjectInfoEntityToDto(projectInfoEntity: ProjectInfoEntity): any {
  if (!projectInfoEntity || !projectInfoEntity.division) {
    throw new Error('ProjectInfoEntity 或 divisions 数组不能为空');
  }
  const firstDivision = projectInfoEntity.division;
  // 转换平台数组为数字ID列表//const platformIds = firstDivision.platform.map(platform => platform);
  // 转换时间字符串为 Date 对象
  const startTime = firstDivision.startTime ? new Date(firstDivision.startTime) : null;
  const endTime = firstDivision.endTime ? new Date(firstDivision.endTime) : null;

  // 创建符合后端期望的对象
  return {
    projectId: projectInfoEntity.projectId,  // 转换为数字
    projectSerial: projectInfoEntity.projectSerial,
    projectName: projectInfoEntity.projectName,
    lobId: projectInfoEntity.lobId,  // 转换为数字
    division: {
      divisionId: firstDivision.divisionId, // 转换为数字
      divisionName: firstDivision.divisionName,
      divisionManager: firstDivision.divisionManager,  // 转换为数字
      deptId: firstDivision.deptId,
      customerId: firstDivision.customerId,  // 转换为数字
      tmpId: firstDivision.tmpId,
      projectType: firstDivision.divisionType,  // 假设 divisionType 是数字
      startTime,
      endTime,
      osProgram: firstDivision.osProgram,  // 转换为数字
      oh: firstDivision.oh,
      platform: firstDivision.platform, // 转换为数字数组
      evaluateId: null, // 这里假设 evaluateId 为 null，如果可用，替换为实际值
      totalWorkLoad: firstDivision.totalWorkLoad || 0, // 默认为 0
      currentWorkLoad: firstDivision.currentWorkLoad || 0, // 默认为 0
      delivery: firstDivision.delivery || 0, // 默认为 0
      nre: firstDivision.nre || 0, // 默认为 0
      exposure: firstDivision.exposure,
      brief: firstDivision.brief,
      contractType: firstDivision.contractType,
      sale: firstDivision.sale,
      paymentProgress: firstDivision.paymentProgress,
      // presetWorkLoad: firstDivision.presetWorkLoad || 0,
      presetWorkLoad: Number(firstDivision.presetWorkLoad).toFixed(4) || 0,
      platformWorkLoad: firstDivision.platformWorkLoad || 0,
      enableConvert: firstDivision.enableConvert,
      presetTmp: firstDivision.presetTmp,
      rawInvest: firstDivision.rawInvest || 0
    }
  };
}

function handleTmpChange(tmpId: string) {
  const selectedTmp = transportManagementOptions.value.find(tmp => tmp.tmpId === tmpId);
  if (selectedTmp) {
    _form.projectSerial = selectedTmp.tmpSerial;
    selectedTmpName.value = selectedTmp.tmpName
    selectedTmpId.value = selectedTmp.tmpId
    // 只在 lobId 为空时才设置
    if (!_form.lobId) {
      _form.lobId = selectedTmp.tmpId;
    }
  }
  showConfirmDialog.value = true
  startCountdown()
}

watch(() => _form.division.presetWorkLoad, (newValue, oldValue) => {
  if (newValue !== oldValue) {
    console.log('项目工作量已更新:', newValue);
    // 可以在这里添加额外的逻辑
  }
}, {deep: true});
watch(() => _form.division.divisionStatus, (newValue: number) => {
  if (_form.division.divisionStatus >= 5 && _form.division.divisionStatus != 6) {
    formRules.value = {
      'division.divisionStatus': [{required: true, message: "请选择项目状态", trigger: "blur"}],
      'lobId': [{required: true, message: "请输入业务成本线", trigger: "blur"}],
      'projectSerial': [{required: true, message: "请输入项目编号", trigger: "blur"}],
      'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
      'division.tmpId': [{required: true, message: "请输入运管系统项目", trigger: "blur"}],
      'division.divisionType': [{required: true, message: "请输入项目类型", trigger: "blur"}],
      'division.divisionManager': [{required: true, message: "请选择项目经理", trigger: "blur"}],
      'division.customerId': [{required: true, message: "请选择客户", trigger: "blur"}],
      'division.totalWorkLoad': [{validator: validateQuantity_work, trigger: 'blur'}],
      'division.currentWorkLoad': [{validator: validateQuantity_work, trigger: 'blur'}],
      'division.startTime': [{required: true, message: "请输入项目开始时间", trigger: "blur"}],
    }
  } else {
    formRules.value = {
      'projectName': [{required: true, message: "请输入项目名称", trigger: "blur"}],
      'division.divisionStatus': [{required: true, message: "请输入项目状态", trigger: "blur"}],
      'division.delivery': [{validator: validateQuantity_schedule, trigger: 'blur'}],
      'division.nre': [{validator: validateQuantity_schedule, trigger: 'blur'}],
      'division.startTime': [{required: true, message: "请输入项目开始时间", trigger: "blur"}],
    }
  }
}, {
  immediate: true
})

watch(() => _form.division.summary, (newValue: any) => {
  if (_form.division.summary) {
    form_summary.summary = _form.division?.summary?.summary ?? '';
    form_summary.delivery = _form.division?.summary?.delivery ?? 0;
    form_summary.exposure = _form.division?.summary?.exposure ?? false;
    form_summary.exposureLevel = _form.division?.summary?.exposureLevel ?? 0;
    form_summary.exposureType = _form.division?.summary?.exposureType ?? [];
    form_summary.exposureStatement = _form.division?.summary?.exposureStatement ?? '';
    form_summary.solution = _form.division?.summary?.solution ?? '';
  }
}, {
  immediate: true,
  deep: true
})

watch(() => props.form, () => {
  Object.assign(_form, props.form);
  initData();
}, {
  immediate: true
})


// let tmpIdLinShi: string;
//
// const isFirstRun = ref<boolean>(true);
// watch([() => _form.division.presetWorkLoad, () => _form.division.totalWorkLoad,], (newValue: any) => {
//   if (_form.division.presetWorkLoad > _form.division.totalWorkLoad) {
//     console.log("----------------", _form.division.presetWorkLoad, "超过", _form.division.totalWorkLoad)
//     // console.log(_form)
//     // "projectSerial": " V-2501-R-004",
//     if (!isFirstRun.value) {
//       _form.division.tmpId = "141075328373231616"
//       ElMessage.success("加权工作量阈值大于立项工作量，运营系统项目自动更改为“项目共通交付平台-交付中心”"); // 弹出提示框
//
//       console.log("加权工作量阈值大于立项工作量，运营系统项目自动更改为共通交付后isFirstRun.value：", isFirstRun.value)
//     }
//     isFirstRun.value = false
//   }
//
//   // if(_form.division.presetWorkLoad <= _form.division.totalWorkLoad){
//   //   _form.division.tmpId=tmpIdLinShi
//   // }
//
// }, {
//   immediate: true,
//   deep: true
// })
//
// watch(() => _form.division.tmpId, (newVal) => {
//   tmpIdLinShi = newVal;
//   console.log("tmpIdLinShi", tmpIdLinShi)
// });
//

// const isFirstRun = ref(true);
// watchEffect(()=>{
//   // // 室温达到50℃，或水位达到20cm，立刻联系服务器
//   // if(temp.value >= 50 || height.value >= 20){
//   //   console.log(document.getElementById('demo')?.innerText)
//   //   console.log('联系服务器')
//   // }
//   if (isFirstRun.value) {
//     isFirstRun.value = false;
//     return; // 跳过首次执行
//   }
//   if(_form.division.presetWorkLoad > _form.division.totalWorkLoad){
//     console.log("----------------",_form.division.presetWorkLoad,"超过", _form.division.totalWorkLoad)
//   }
//
// })

// 添加新的响应式变量
const addCustomerDialogVisible = ref<boolean>(false);

function showAddCustomerDialog() {
  addCustomerDialogVisible.value = true;
}

function closeAddCustomerDialog() {
  addCustomerDialogVisible.value = false;
}

const handleCustomerAdded = (newCustomer: {
  customerName: string
  contacts: string
  lob: string
  sale: string
  position: string
  contactInformation: string
  brief: string
}) => {
  getSampleCustomer({}).then((res) => {
    if (res.code === 200) {
      customerOptions.value = res.list;
      const newCustomerInList = customerOptions.value.find(
          customer => customer.customerName === newCustomer.customerName
      );
      if (newCustomerInList) {
        _form.division.customerId = newCustomerInList.customerId;
      }
    }
  });
}

// 添加iconStyle计算属性
const iconStyle = computed(() => {
  return {
    marginRight: '28px',
  }
});

// 添加缺失的lobDataList
const lobDataList = ref<any[]>([]);

// Add new options for contract status and type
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

// 计算是否显示合同类型
const showContractType = computed(() => {
  return ![0,3].includes(_form.division.contractStatus); // 当状态为"不涉及"或"预研"时不显示
});

// 处理合同状态变更
function handleContractStatusChange(value: number) {
  if ([0].includes(value)) {  // 当选择"不涉及"或"预研"时
    _form.division.contractType = 0; // 清空合同类型
  }
}

const saleOptions = ref<{
  userId: string;
  username: string;
  realName: string;
}[]>([]);

// 获取销售数据
const getSaleOptions = async () => {
  try {
    const response = await getSaleSampleAll([]);
    saleOptions.value = response.data;
  } catch (error) {
    console.error('获取销售数据失败:', error);
  }
};


// function flash(){
//   if(_form.division.presetWorkLoad <= _form.division.totalWorkLoad){
//     isFirstRun.value=false
//     console.log("进入详情页面时的_form.division.presetWorkLoad：",_form.division.presetWorkLoad,"进入详情页面时的_form.division.totalWorkLoad：",_form.division.totalWorkLoad,"isFirstRun.value已自动跟新为：",isFirstRun.value)
//   }
// }
// 在组件挂载时获取销售数据
onMounted(() => {
  // ... existing mounted code ...
  getSaleOptions();
  getExTmProject()

  //flash();
  console.log("在组件挂载时_form.division.tmpId:", _form.division.presetWorkLoad, _form.division.platformWorkLoad)
  console.log(_form.division.platformWorkLoad)

});
// onUpdated(
//     ()=>{
//       console.log("在组件gengxin时_form.division.tmpId:",_form.division.tmpId)
//       tmpIdLinShi=_form.division.tmpId
//     }
// )


</script>

<style scoped lang="scss">
:deep(.el-input-group__append) {
  //width: 13px;
}

:deep(.el-switch__label.is-active) {
  color: #A0CFFF;
}

@keyframes scroll {
  0% {
    transform: translateX(0); /* 从左侧开始 */
  }
  100% {
    transform: translateX(-100%); /* 滚动到完全消失 */
  }
}

.scroll-row::-webkit-scrollbar {
  display: none;
}

.scroll-row {
  -ms-overflow-style: none; /* IE 和 Edge */
  scrollbar-width: none; /* Firefox */
  -webkit-overflow-scrolling: touch
}

.exposure-item {
  :deep(.el-form-item__label) {
    font-size: 13px;
    font-weight: bold;
  }
}

.radio-exposure-is.is-bordered.is-checked {

  border-color: #fd7624;

  :deep(.el-radio__label) {
    color: #fd7624 !important;
  }

  :deep(.el-radio__input.is-checked) {
    --el-radio-input-border-color-hover: #fd7624;

    .el-radio__inner {
      background: #fd7624;
      border-color: #fd7624;
    }
  }
}

//
//.radio-exposure-is {
//  :deep(.el-radio__label) {
//    color: #ff0000;
//  }
//}
.el-radio__input.is-checked {
  + .el-radio__label {
    color: #fd7624 !important;
  }

  .el-radio__inner {
    background: #fd7624 !important;
    border-color: #fd7624 !important;
  }
}

.image-container::after {
  content: "WATERMARK";
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
  background: rgba(0, 0, 0, 0.3);
  padding: 5px 10px;
  border-radius: 5px;
  pointer-events: none;
}

/* 悬浮时放大 */
.image-container:hover .watermark-image {
  transform: scale(1.1);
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

.edit-active {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.3);
  animation: pulse 1.5s infinite;
}

.confirm-content {
  text-align: center;
  padding: 20px;
}

.confirm-content p {
  margin-bottom: 15px;
  font-size: 16px;
}

.countdown {
  margin: 20px auto;
  display: flex;
  justify-content: center;
}

.countdown-text {
  font-size: 14px;
  font-weight: bold;
}

.dialog-footer {
  display: flex;
  justify-content: center;
}

//.custom-warning-message {
//  background-color: #fffbe6;
//  border: 1px solid #ffe58f;
//  color: #faad14;
//  font-size: 14px;
//  padding: 10px 15px;
//  border-radius: 4px;
//  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
//  animation: slideIn 0.3s ease-out;
//}
.main-card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e4e7ed;
}

.enhanced-switch-dialog-container {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Microsoft YaHei', sans-serif;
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
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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