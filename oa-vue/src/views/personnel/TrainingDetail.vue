<template>
  <div class="container">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/personnel/training' }">
          <div>人员培训</div>
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `${$route.fullPath}`, query: $route.query}">
          <div style="font-weight: bolder; color: #41b883">培训详情</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content-training">
      <div>
        <el-card>
          <div
              style="width: 100%; height: 240px; padding: 20px 20px; display: flex; flex-direction: row; justify-content: space-between; background-repeat: no-repeat; background-size: cover"
              :style="{backgroundImage: `url(${bg_train})`}">
            <el-row>
              <img :src="assets.ic_infinitely"
                   style="width: 240px; height: 200px; background-color: #f0f0f0; border-radius: 20px"/>
              <div style="display: flex; flex-direction: column; margin-left: 24px; justify-content: space-between">
            <span style="color: #ffffff; font-size: 22px; font-weight: normal; vertical-align: top">{{
                `${data.trainName}(${data.branchName})`
              }}</span>
                <div style="display: flex; flex-direction: column;">
                  <el-row>
                <span style="font-size: 18px; font-weight: bold; color: #f0f0f0">
                  当前阶段:
                </span>
                    <span v-if="data.cyclical"
                          style="font-size: 18px; font-weight: bold; color: #f0f0f0; margin-left: 8px">
                  {{ `${data.cyclical.cyclicalName}(第${data.cyclical.cyclicalIndex}阶段)` }}
                </span>
                  </el-row>
                  <el-rate
                      v-model="data.rate"
                      size="large"
                      disabled
                      show-score
                      allow-half
                      :text-color="'#ffffff'"
                      score-template="{value} 分"
                      style="--el-rate-fill-color: #fadb14"
                  />
                  <el-row>
                    <div
                        style="display: flex; flex-direction: column; padding-right: 32px; justify-content: center; align-items: start; color: #ffffff">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{ data.mentors }} 位</span>

                      <span
                          style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">导师数量</span>
                    </div>
                    <div
                        style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{ data.members }} 位</span>

                      <span
                          style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">学员数量</span>
                    </div>
                    <div
                        style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                          data.startDate.toLocaleDateString()
                        }}</span>

                      <span
                          style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">开课时间</span>
                    </div>
                    <div
                        style="display: flex; flex-direction: column; padding: 0 32px; justify-content: center; align-items: start; color: #ffffff; border-left: 1px solid #b7b7b7">
                      <span style="font-size: 16px; line-height: 22px; margin-bottom: 2px">{{
                          data.endDate ? data.endDate.toLocaleDateString() : 'NAN'
                        }}</span>

                      <span
                          style="font-size: 12px; line-height: 18px; letter-spacing: 1px; opacity: 0.6;">结课时间</span>
                    </div>
                  </el-row>
                </div>
              </div>
            </el-row>
            <div style="display: flex; flex-direction: column; justify-content: start">
              <el-dropdown @command="handleCommand">
                <el-icon :color="'#ffffff'" size="24"
                         style="width: 40px; height: 40px; border-radius: 50%; background-color: #91beff">
                  <More/>
                </el-icon>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="addMember">
                      <img src="@/assets/img/ic_train_user_add.svg" style="width: 20px;"/>
                      添加成员
                    </el-dropdown-item>
                    <el-dropdown-item divided :disabled="true">
                      <img src="@/assets/img/ic_train_pause.svg" style="width: 20px;"/>
                      暂停培训
                    </el-dropdown-item>
                    <el-dropdown-item command="more">
                      <img src="@/assets/img/ic_train_more.svg" style="width: 20px;"/>
                      更多设置
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </div>

        </el-card>
        <AirTimeLine :data="timeline"></AirTimeLine>
        <CustomTitle title="培训导师">
        </CustomTitle>
        <el-card>
          <el-table :data="pageInfo_mentor.list">
            <el-table-column label="工号" prop="username"></el-table-column>
            <el-table-column label="姓名" prop="realName"></el-table-column>
            <el-table-column label="状态" prop="status">
              <template v-slot:default="scope">
                <el-tag v-if="scope.row.status === 1000" type="info">待加入</el-tag>
                <el-tag v-if="scope.row.status === 1001" type="primary">已加入</el-tag>
                <el-tag v-if="scope.row.status === 1002" type="danger">已退出</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="加入节点" prop="enterNode.cyclicalName"></el-table-column>
            <el-table-column label="退出节点" prop="exitNode"></el-table-column>
            <el-table-column label="学员" prop="members">
              <template v-slot:default="scope">
                <el-popover
                    placement="right"
                    width="400"
                >
                  <template #reference>
                    <el-button>{{ scope.row.members ? scope.row.members.length : 0 }}</el-button>
                  </template>
                  <el-table :data="scope.row.members">
                    <el-table-column label="工号" prop="username"></el-table-column>
                    <el-table-column label="姓名" prop="realName"></el-table-column>
                  </el-table>
                </el-popover>
              </template>
            </el-table-column>
          </el-table>
          <el-row style="width: 100%; display: flex; justify-content: end">
            <el-row class="pagination-container">
              <el-pagination
                  :current-page="form_mentor.page"
                  :page-size="form_mentor.limit"
                  :page-sizes="pageSizes"
                  :total="pageInfo_mentor.totalCount"
                  size="small"
                  layout="total, sizes, prev, pager, next, jumper"
                  @current-change="handleMentorCurrentChange"
                  @size-change="handleMentorSizeChange"
              />
            </el-row>
          </el-row>
        </el-card>

        <CustomTitle title="培训学员"/>
        <el-card>
          <el-table :data="pageInfo_member.list">
            <el-table-column label="工号" prop="username"></el-table-column>
            <el-table-column label="姓名" prop="realName"></el-table-column>
            <el-table-column label="状态" prop="status">
              <template v-slot:default="scope">
                <el-tag v-if="scope.row.status === 1000" type="info">待加入</el-tag>
                <el-tag v-if="scope.row.status === 1001" type="primary">已加入</el-tag>
                <el-tag v-if="scope.row.status === 1002" type="danger">已退出</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="加入节点" prop="enterNode.cyclicalName"></el-table-column>
            <el-table-column label="退出节点" prop="exitNode"></el-table-column>
            <el-table-column label="action"></el-table-column>
          </el-table>
          <el-row style="width: 100%; display: flex; justify-content: end">
            <el-row class="pagination-container">
              <el-pagination
                  :current-page="form_member.page"
                  :page-size="form_member.limit"
                  :page-sizes="pageSizes"
                  :total="pageInfo_member.totalCount"
                  size="small"
                  layout="total, sizes, prev, pager, next, jumper"
                  @current-change="handleMemberCurrentChange"
                  @size-change="handleMemberSizeChange"
              />
            </el-row>
          </el-row>
        </el-card>
        <CustomTitle title="学习反馈"/>
        <el-card>
          <el-row style="width: 100%; justify-content: space-between">
            <div style="display: flex; flex-direction: column; width: 0; flex-grow: 1">
              <el-row style="align-items: center; flex: 1; margin-bottom: 10px; gap: 10px;">
                <div style="flex-shrink: 0;">
                  <el-button
                      type="primary"
                      plain
                      :class="{'group-button-sec': true, 'active': selectCyclical === null }"
                      style="border: none; min-width: 50px;"
                      @click="handleCyclicalSelect(null)"
                  >全部
                  </el-button>
                </div>
                <!-- LOB Filter Buttons -->
                <div style="width: 0; flex-grow: 1">
                  <div
                      style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 100%; gap: 10px;"
                      @wheel.prevent="handleCyclicalWheel">
                    <div v-for="item in data.cyclicals"
                         :key="item.cyclicalId"
                         style="flex-shrink: 0;">
                      <el-tooltip
                          :content="`${item.cyclicalIndex}`"
                          placement="top"
                          :show-after="200"
                      >
                        <el-button
                            v-if="item.cyclicalIndex !== 0 && item. status != 1000"
                            type="primary"
                            plain
                            :class="{'group-button-sec': true, 'active': selectCyclical === item.cyclicalId }"
                            style="border: none; min-width: 50px; padding: 0 10px;"
                            @click="handleCyclicalSelect(item.cyclicalId)"
                        >
                          {{ item.cyclicalName }}
                        </el-button>
                      </el-tooltip>
                    </div>
                  </div>
                </div>
                <!-- Status Filter Buttons -->
              </el-row>
              <el-row style="align-items: center; flex: 1; margin-bottom: 10px; gap: 10px;">
                <div style="flex-shrink: 0;">
                  <el-button
                      type="primary"
                      plain
                      :class="{'group-button-sec': true, 'active': selectStatus === null }"
                      style="border: none; min-width: 50px;"
                      @click="handleStatusSelect(null)"
                  >全部
                  </el-button>
                </div>
                <div style="width: 0; flex-grow: 1">
                  <div
                      style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 100%; gap: 10px;"
                      @wheel.prevent="handleStatusWheel">
                    <div v-for="item in statusOptions"
                         :key="item.value"
                         style="flex-shrink: 0;">

                      <el-button
                          v-if="item.cyclicalIndex !== 0 && item. status != 1000"
                          type="primary"
                          plain
                          :class="{'group-button-sec': true, 'active': selectStatus === item.value }"
                          :style="`border: none; min-width: 50px; padding: 0 10px;`"
                          @click="handleStatusSelect(item.value)"
                      >
                        {{ item.label }}
                      </el-button>
                    </div>
                  </div>
                </div>
                <!-- Status Filter Buttons -->
              </el-row>
            </div>

            <el-row>
              <el-button type="warning" @click="showExportDialog()" style="width: 70px; height: 32px"
              >
                <el-icon>
                  <Download/>
                </el-icon>
                <span style="font-size: 13px; margin-left: 4px">导出</span>
              </el-button>
            </el-row>
          </el-row>
          <el-divider/>
          <el-row>
            <el-col :span="6" align="middle">
              <el-statistic title="本期参与学员数" :value="statistic.total"/>
            </el-col>
            <el-col :span="6" align="middle">
              <el-statistic :value="statistic.submited">
                <template #title>
                  <div style="display: inline-flex; align-items: center">
                    已提交反馈
                    <el-icon style="margin-left: 4px" :size="12">
                      <Male/>
                    </el-icon>
                  </div>
                </template>
              </el-statistic>
            </el-col>
            <el-col :span="6" align="middle">
              <el-statistic title="已评审反馈" :value="statistic.finished"/>
            </el-col>
            <el-col :span="6" align="middle">
              <el-popover
                  width="360"
                  :visible="timeouts.length"
                  popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;"
              >
                <template #reference>
                  <el-statistic title="逾期学员" :value="statistic.timeout">
                    <template #suffix>
                      <el-icon style="vertical-align: -0.125em">
                        <ChatLineRound/>
                      </el-icon>
                    </template>
                  </el-statistic>
                </template>
                <template #default>
                  <el-table :data="timeouts" fit style="width: 100%">
                    <el-table-column width="100" label="周期" property="cyclicalName"/>
                    <el-table-column width="100" label="工号" property="username"/>
                    <el-table-column width="100" label="姓名" property="realName"/>
                  </el-table>
                </template>
              </el-popover>
            </el-col>
          </el-row>
          <el-divider/>
          <el-table class="table-report" :data="pageInfo_report.list" fit stripe border
                    style="height: 500px">
            <template #empty>
              <el-empty style="height: 360px"></el-empty>
            </template>
            <el-table-column label="阶段" prop="cyclicalId">
              <template v-slot:default="scope">
                {{ `${scope.row.cyclicalName}(第${scope.row.cyclicalIndex}阶段)` }}
              </template>
            </el-table-column>
            <el-table-column label="学员" prop="author">
              <template v-slot:default="scope">
                {{ `${scope.row.author.realName}(${scope.row.author.username})` }}
              </template>
            </el-table-column>
            <el-table-column label="导师" prop="mentor">
              <template v-slot:default="scope">
                {{ `${scope.row.mentor.realName}(${scope.row.mentor.username})` }}
              </template>
            </el-table-column>
            <el-table-column label="行动计划完成情况" prop="completion" min-width="160">
              <template #header>
                <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
                  <el-icon :color="'#9ad77c'">
                    <Medal/>
                  </el-icon>
                  <span
                      style="color: #9ad77c;font-size: 14px; font-weight: bolder; font-style: italic;">行动计划完成情况</span>
                </el-row>
              </template>
            </el-table-column>
            <el-table-column label="遇到的问题和解决办法" prop="solution" min-width="160">
              <template #header>
                <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
                  <el-icon :color="'#ecb666'">
                    <QuestionFilled/>
                  </el-icon>
                  <span
                      style="color: #ecb666;font-size: 14px; font-weight: bolder; font-style: italic;">遇到的问题与解决办法</span>
                </el-row>
              </template>
            </el-table-column>
            <el-table-column label="导师指导意见" prop="evaluation" min-width="160">
              <template #header>
                <el-row style="width: 100%; height: 100%; align-items: center; justify-content: center;">
                  <el-icon :color="'#409eff'" size="14" style="margin-left: -14px">
                    <Guide/>
                  </el-icon>
                  <span style="color: #409eff;font-size: 14px; font-weight: bolder; font-style: italic;">导师指导</span>
                </el-row>
              </template>
              <template v-slot:default="scope">
                <el-col>
                  <el-row style="width: 100%;">
                    <el-text
                        style="margin-top: 4px; font-size: 13px; white-space: pre-line; text-align: start; align-content: center; width: 100%; min-height: 100px; border-radius: 20px; background-color: #ebeef5; padding: 8px 10px">
                      {{ scope.row.evaluation }}
                    </el-text>
                    <el-row style="width: 100%; justify-content: space-between; align-items: center; margin-top: 8px">
                      <el-row style="align-items: center">
                        <img src="@/assets/img/ic_train_mentor.svg" style="width: 24px; height: 24px"/>
                        <span style="font-size: 13px; margin-left: 4px; font-weight: bold"> {{
                            scope.row.reviewer?.realName
                          }}</span>
                      </el-row>
                      <span style="font-size: 13px; margin-left: 2px">{{ scope.row.reviewTime == null ? '暂未打卡' : CommonUtil.formatUTCDateString(scope.row.reviewTime)}}</span>
                    </el-row>
                  </el-row>
                </el-col>
              </template>
            </el-table-column>
            <el-table-column label="状态" prop="status" align="center" width="88">
              <template v-slot:default="scope">
                <el-tag v-if="scope.row.status === 1001" type="info">
                  待提交
                </el-tag>
                <el-tag v-else-if="scope.row.status === 1002" type="primary">
                  已提交(待评审)
                </el-tag>
                <el-tag v-else-if="scope.row.status === 1003" type="success">
                  已完成
                </el-tag>
                <el-tag v-else-if="scope.row.status === 1004" type="danger">
                  逾期
                </el-tag>
                <el-tag v-else-if="scope.row.status === 1005" type="warning">
                  补交
                </el-tag>
                <el-tag v-else-if="scope.row.status === 1006" type="warning">
                  已完成(补交)
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="提交时间" prop="createdTime" align="center">
              <template v-slot:default="scope">
                {{ scope.row.submitTime ? CommonUtil.formatUTCDateString(scope.row.submitTime) : 'NAN' }}
              </template>
            </el-table-column>
          </el-table>
          <el-row style="width: 100%; display: flex; justify-content: end;">
            <el-row class="pagination-container">
              <el-pagination
                  :current-page="form_report.page"
                  :page-size="form_report.limit"
                  :page-sizes="pageSizes"
                  :total="pageInfo_report.totalCount"
                  size="small"
                  layout="total, sizes, prev, pager, next, jumper"
                  @current-change="handleReportCurrentChange"
                  @size-change="handleReportSizeChange"
              />
            </el-row>
          </el-row>
        </el-card>
      </div>

    </div>
    <el-dialog v-model="visible_add_dialog" title="添加成员">
      <el-form>
        <el-form-item label="加入节点">
          <el-select v-model="form_add_member.mode" placeholder="请选择加入周期">
            <el-option label="当前周期" :value="1000"></el-option>
            <el-option label="下个周期" :value="1001"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-table :data="form_add_member.users" border stripe>
            <el-table-column label="学员" prop="memberId" fit align="center">
              <template v-slot:default="scope">
                <el-select v-model="scope.row.memberId" filterable>
                  <el-option
                      v-for="item in userOptions"
                      :key="item.userId"
                      :label="`${item.realName}(${item.username})`"
                      :value="item.userId"
                      :disabled="disabled_member('member', item.userId)"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="导师" prop="mentorId" fit align="center">
              <template v-slot:default="scope">
                <el-select v-model="scope.row.mentorId" filterable>
                  <el-option
                      v-for="item in userOptions"
                      :key="item.userId"
                      :label="`${item.realName}(${item.username})`"
                      :value="item.userId"
                      :disabled="disabled_member('mentor', item.userId)"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100" fit align="center">
              <template #header>
                <el-button size="small" type="success" @click="addRow">+</el-button>
              </template>
              <template v-slot:default="scope">
                <el-button size="small" type="danger" @click="delRow(scope.$index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>

      </el-form>

      <template #footer>
        <el-row class="dialog-footer"
                style="justify-content: space-between; width: 100%; padding-left: 30px; padding-right: 30px">
          <el-button @click="closeAddMemberDialog">取消</el-button>
          <el-button type="primary" @click="addMember">
            提交
          </el-button>
        </el-row>
      </template>
    </el-dialog>
    <el-dialog v-model="visible_more_dialog" :show-close="!edit" :close-on-click-modal="false" :close-on-press-escape="false"
               style="width: 720px">
      <template #title>
        <el-row style="width: 100%; justify-content: center; align-items: center;">
<!--          <el-row style="width: 100%; justify-content: center; align-items: center">-->
            <el-icon>
              <Tools/>
            </el-icon>
            <span style="font-size: 18px; font-weight: bold">设置</span>
<!--          </el-row>-->
          <el-icon v-if="!edit" @click="enableUpdate" size="24px" style="margin-left: 8px"><Edit /></el-icon>
<!--          <img v-else src="@/assets/img/ic_train_unedit.svg" style="width: 28px; margin-left: 8px" @click="quitUpdate"/>-->
        </el-row>
      </template>
      <template #default>
        <div v-if="data.cyclical" style="display: flex; flex-direction: column; align-items: center">
                  <span style="font-size: 16px; font-weight: bold; margin-top: 4px">
                  当前阶段: {{ data.cyclical.cyclicalName }}
        距离下一阶段开始还有<span style="color: #d13a3a">{{ countdown }}</span>
        </span>
          <el-row v-if="false">
            <el-button>
              立即进入下一阶段
            </el-button>
            <el-button>
              立即进入下一阶段
            </el-button>
          </el-row>
        </div>
        <el-form :model="data" label-width="auto">
          <el-form-item label="培训主题" prop="trainName">
            <el-text>{{ data.trainName }}</el-text>
          </el-form-item>

          <el-form-item label="培训负责人" prop="manager">
            <el-text>{{ `${data.manager.realName}(${data.manager.username})` }}</el-text>
          </el-form-item>
          <el-row style="width: 100%; justify-content: space-between">
            <el-form-item label="培训阶段周期" prop="auto">
              <el-select v-model="data.auto" :disabled="!edit" style="width: 220px">
                <el-option
                    v-for="item in trainCyClicalRangeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item v-if="data.auto === 1000" prop="time">
              <el-input-number v-model="data.time"  :disabled="!edit" placeholder="请输入自定义周期(天)"
                               style="width: 220px"></el-input-number>
            </el-form-item>
          </el-row>
          <el-row style="width: 100%; justify-content: space-between">
            <el-form-item label="开始日期" prop="startDate">
              <el-date-picker
                  v-model="data.startDate"
                  type="date"
                  placeholder="请选择开始日期"
                  disabled
                  style="width: 220px"
              />
            </el-form-item>
            <el-form-item label="结束日期" prop="endDate">
              <el-date-picker
                  v-model="data.endDate"
                  type="date"
                  :disabled="!edit"
                  placeholder="请选择结束日期"
                  :disabled-date="disabledEndDate"
                  style="width: 220px"
              />
            </el-form-item>
          </el-row>

        </el-form>

      </template>
      <template #footer>
        <el-row v-if="edit" style="width: 100%; justify-content: space-evenly">
          <el-button @click="quitUpdate">取消</el-button>
          <el-button type="primary" @click="update">确认</el-button>
        </el-row>
      </template>
    </el-dialog>
    <el-dialog
        v-model="visible_export_dialog"
        title="导出文件"
        width="480px"
        class="export-dialog"
        top="30vh"
        :close-on-click-modal="false"
    >
      <div class="form-container">
        <el-form :model="form_export" label-width="80px">
          <el-form-item label="培训阶段">
            <el-select v-model="form_export.cyclicalId" placeholder="请选择格式"
                       clearable
                       :empty-values="[null, '']"
                       :value-on-clear="undefined">
              <el-option label="全部" :value="undefined"/>
              <el-option v-for="item in data.cyclicals.filter(val => val.status !== 1000 && val.cyclicalIndex !== 0)"
                         :label="item.cyclicalName" :value="item.cyclicalId"/>
            </el-select>
          </el-form-item>

          <el-form-item label="参与学员">
            <el-select v-model="form_export.memberIds" multiple placeholder="请选择范围"
                       clearable
                       :empty-values="[null, []]"
                       :value-on-clear="[undefined]">
              <template #header>
                <el-checkbox
                    :model-value="form_export.memberIds.length === 1 && form_export.memberIds[0] === undefined"
                    @change="handleCheckAllMember"
                >
                  全部
                </el-checkbox>
              </template>
              <el-option v-show="false" label="全部" :value="undefined"/>
              <el-option v-for="item in memberOptions" :label="`${item.realName}(${item.username})`"
                         :value="item.memberId"
                         :disabled="form_export.memberIds.length === 1 && form_export.memberIds[0] === undefined"/>
            </el-select>
          </el-form-item>
        </el-form>
      </div>

      <template #footer>
        <el-button @click="visible_export_dialog = false">取消</el-button>
        <el-button type="primary" @click="handleExport">导出</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowRight,
  ChatLineRound,
  Download,
  Guide,
  Male,
  Medal,
  More,
  QuestionFilled,
  Tools
} from "@element-plus/icons-vue";
import {onMounted, onUnmounted, reactive, ref, watch} from "vue";
import {assets} from "@/utils/Constants";
import bg_train from '@/assets/img/bg_train.png';
import CustomTitle from "@/views/components/CustomTitle.vue";
import AirTimeLine, {type TimelineItem} from "@/views/personnel/components/TrainTimeLine.vue";
import {useRouter} from "vue-router";
import {
  addTrainUser,
  exportTrainReport,
  getTrainMemberOptions,
  infoTrainBranch, listTimeoutReport,
  listTrainCyclicals,
  listTrainMember,
  listTrainMentor,
  listTrainReport, statisticReport, updateTrain
} from "@/api/TrainApi";
import CommonUtil from "../../utils/CommonUtil";
import {getSampleUser} from "@/api/UserApi";
import {exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import {ElMessage, ElMessageBox} from "element-plus";

const countdown = ref<string>('')
let interval: NodeJS.Timeout | undefined = undefined

const $router = useRouter();

const trainId = ref<string>($router.currentRoute.value.params.trainingId as string);

const edit = ref(false)

const visible_add_dialog = ref<boolean>(false)

const visible_more_dialog = ref<boolean>(false)

const visible_export_dialog = ref<boolean>(false)

const statistic = reactive({
  total: 0,
  submited: 0,
  finished: 0,
  timeout: 0
})

const raw = ref<any | undefined>(undefined)

const data = reactive<{
  trainName: string,
  branchName: string,
  manager: any,
  auto: number | undefined,
  time: number | undefined,
  rate: number,
  cyclical: any | null,
  cyclicals: any[],
  mentors: number,
  members: number,
  startDate: Date,
  endDate: Date
}>({
  trainName: '',
  branchName: '',
  manager: {},
  auto: undefined,
  time: undefined,
  rate: 5,
  cyclical: null,
  cyclicals: [],
  mentors: 0,
  members: 0,
  startDate: new Date(),
  endDate: new Date()
})

const pageSizes = ref([10, 20, 30, 40, 50]);

const pageInfo_mentor = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});
const pageInfo_member = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});
const pageInfo_report = reactive<{
  totalCount: number;
  pageSize: number;
  totalPage: number;
  currPage: number;
  list: any[];
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});
const form_mentor = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})
const form_member = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})
const form_report = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
})

const form_add_member = reactive<{
  mode: number
  trbId: string | undefined
  users: any[]
}>({
  mode: 1000,
  trbId: undefined,
  users: []
})

const form_export = reactive<{
  cyclicalId: string | undefined,
  memberIds: (string[] | [undefined]),
}>({
  cyclicalId: undefined,
  memberIds: [undefined]
})


const userOptions = ref<
    {
      userId: string;
      username: string;
      realName: string;
    }[]
>([]);

const memberOptions = ref<
    any[]
>([]);

const trainCyClicalRangeOptions: any[] = [{
  label: '每天',
  value: 1001
},
  {
    label: '每周',
    value: 1002
  },
  {
    label: '每月',
    value: 1003
  },
  {
    label: '每年',
    value: 1004
  },
  {
    label: '自定义',
    value: 1000
  }]

const statusOptions = ref<any[]>([
  {
    label: '待提交',
    value: 1001,
    bgColor: `linear-gradient(135deg, #f9f9f9, #ffffff)`
  },
  {
    label: '已提交(待评审)',
    value: 1002,
    bgColor: '#ecf5ff'
  },
  {
    label: '已完成',
    value: 1003,
    bgColor: '#f0f9eb'
  },
  {
    label: '逾期',
    value: 1004,
    bgColor: '#f89191'
  },
  {
    label: '补交',
    value: 1005,
    bgColor: '#e7a848'
  },
  {
    label: '已完成(补交)',
    value: 1006,
    bgColor: '#f89191'
  }
])

const selectCyclical = ref<string | null>(null)
const selectStatus = ref<number | null>(null)

const timeline = ref<TimelineItem[]>([])

const timeouts = ref<any[]>([])

function handleMentorCurrentChange(val: number) {
  form_mentor.page = val;
  getMentor();
}

function handleMemberCurrentChange(val: number) {
  form_member.page = val;
  getMember();
}

function handleReportCurrentChange(val: number) {
  form_report.page = val;
  getReport();
}

function handleMentorSizeChange(val: number) {
  form_mentor.limit = val;
  getMentor();
}

function handleMemberSizeChange(val: number) {
  form_member.limit = val;
  getMember();
}

function handleReportSizeChange(val: number) {
  form_report.limit = val;
  getReport();
}

const showExportDialog = () => {
  CommonUtil.load(true)
  getTrainMemberOptions(trainId.value).then(res => {
    if (res.code === 200) {
      memberOptions.value = res.list;
      CommonUtil.load(false)
      visible_export_dialog.value = true
    }
  }).catch(err => {
    CommonUtil.load(false)
  });
}

const showAddMemberDialog = () => {
  CommonUtil.load(true)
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
      CommonUtil.load(false)
      form_add_member.trbId = trainId.value
      visible_add_dialog.value = true;
    }
  }).catch(err => {
    CommonUtil.load(false)
  });
}

const showMoreDialog = () => {
  visible_more_dialog.value = true;
}

const closeAddMemberDialog = () => {
  visible_add_dialog.value = false;

}

const addRow = () => {
  form_add_member.users.push({
    memberId: null,
    mentorId: null
  })
}

const delRow = (index: number) => {
  form_add_member.users.splice(index, 1)
}


const disabled_member = (type: 'member' | 'mentor', userId: string) => {
  if (type === 'member') {
    return form_add_member.users.some((val: any) => (val.memberId === userId) || (val.mentorId === userId))
  }
  if (type === 'mentor') {
    return form_add_member.users.some((val: any) => (val.memberId === userId))
  }
}

const addMember = () => {
  addTrainUser(form_add_member).then((res) => {
    if (res.code === 200) {
      ElMessage.success("添加成功")
      getMentor()
      getMember()
      closeAddMemberDialog()
    }
  })
}

const handleCommand = (command: string | number | object) => {
  switch (command) {
    case 'addMember': {
      showAddMemberDialog()
      break;
    }
    case 'more': {
      showMoreDialog()
    }
  }
}

const handleCheckAllMember = (val: boolean) => {
  form_export.memberIds = val ? [undefined] : []
}

const handleExport = () => {
  const temp: {
    cyclicalId: string | undefined,
    memberIds: string[] | [undefined] | undefined
  } = {
    cyclicalId: undefined,
    memberIds: undefined
  }
  if (form_export.cyclicalId) {
    temp.cyclicalId = form_export.cyclicalId
  }
  if (form_export.memberIds.length > 1 || (form_export.memberIds.length === 1 && form_export.memberIds[0] !== undefined)) {
    temp.memberIds = form_export.memberIds
  }
  exportTrainReport(trainId.value, temp).then(res => {
    if (res.code === 200) {
      exportExcel(TableConstants.TABLE_NAME_TRAIN_REPORT,
          [{
            sheet: TableConstants.TABLE_NAME_TRAIN_REPORT,
            tableData: [
              ...TableConstants.TABLE_HEADER_TRAIN_REPORT,
              ...res.list.map((val: any) => ([
                val.cyclicalName,
                val.author ? `${val.author.realName}(${val.author.username})` : '',
                val.completion ?? '',
                val.solution ?? '',
                val.evaluation ?? ''
              ]))
            ],
            tableWidth: [{wpx: 120}, {wpx: 160}, {wpx: 250}, {wpx: 250}, {wpx: 250}],
            headerWidth: TableConstants.TABLE_HEADER_TRAIN_REPORT.length,
            operationLine: {bg: undefined, scope: [1, 2]},
            merges: [{s: {r: 0, c: 0}, e: {r: 0, c: 4}}]
          }])
    }
  })
}


function getTrainDetail() {
  infoTrainBranch(trainId.value).then(res => {
    if (res.code === 200) {
      raw.value = res.train
      data.trainName = res.train.trainName
      data.branchName = res.train.branchName
      data.manager = res.train.manager
      data.auto = res.train.auto
      data.time = res.train.time
      data.rate = 5
      data.cyclical = res.train.cyclical
      data.cyclicals = res.train.cyclicals
      data.startDate = new Date(res.train.startDate)
      data.endDate = new Date(res.train.endDate)
      data.mentors = res.train.mentors
      data.members = res.train.members
      interval = setInterval(() => {
        const now = new Date()
        const target = new Date(data.cyclical.endDate)
        target.setDate(target.getDate() + 1)
        target.setHours(0, 0, 0, 0)
        const val = Math.ceil((target.getTime() - now.getTime()) / 1000)
        const minu = Math.ceil(val / 60)
        if (minu >= 1) {
          const hour = Math.ceil(val / 60 / 60)
          if (hour >= 1) {
            const day = Math.ceil(val / 60 / 60 / 24)
            if (day > 1) {
              countdown.value = `${day}天${hour % 24}小时${minu % 60}分钟${val % 60}秒`
            } else {
              countdown.value = `${hour}小时${minu % 60}分钟${val % 60}秒`
            }
          } else {
            countdown.value = `${minu}分钟${val % 60}秒`
          }
        } else {
          countdown.value = `${val}秒`
        }
      }, 1000)
    }
  })
}

function getCyclicals() {
  listTrainCyclicals(trainId.value).then(res => {
    if (res.code === 200) {
      timeline.value =
          res.list.map((val: any, index: number) => {
            const res: TimelineItem = {
              id: index + 1,
              date: new Date(val.startDate),
              title: val.cyclicalIndex === 0 ? `筹备阶段` : `${val.cyclicalName}(第${val.cyclicalIndex}阶段)`,
              content: val.cyclicalIndex === 0 ? `${(new Date(val.startDate)).toLocaleDateString()}, 培训创建, 开始筹备。` : `${(new Date(val.startDate)).toLocaleDateString()}, 第${val.cyclicalIndex}阶段开始。`,
              isShow: true,
              children: [],
              status: val.status
            }
            if (val.enterMentor && val.enterMentor.length) {
              res.children.push({
                name: '导师加入',
                content: `${val.enterMentor.length}名导师加入：\n - ${val.enterMentor.map((val: any) => `${val.realName}(${val.username})`).join('\n - ')}`
              })
            }
            if (val.enterMember && val.enterMember.length) {
              res.children.push({
                name: '学员加入',
                content: `${val.enterMember.length}名学员加入：\n - ${val.enterMember.map((val: any) => `${val.realName}(${val.username})`).join('\n - ')}`
              })
            }
            if (val.exitMentor && val.exitMentor.length) {
              res.children.push({
                name: '导师退出',
                content: `${val.exitMentor.length}名导师退出：\n${val.exitMentor.map((val: any) => `${val.realName}(${val.username})`).join('\n - ')}`
              })
            }
            if (val.exitMember && val.exitMember.length) {
              res.children.push({
                name: '学员退出',
                content: `${val.exitMember.length}名学员退出：\n${val.exitMember.map((val: any) => `${val.realName}(${val.username})`).join('\n - ')}`
              })
            }
            return res
          })
    }
  })
}

function getMentor() {
  listTrainMentor(trainId.value, form_mentor).then(res => {
    if (res.code === 200) {
      pageInfo_mentor.totalCount = res.page.totalCount;
      pageInfo_mentor.pageSize = res.page.pageSize;
      pageInfo_mentor.totalPage = res.page.totalPage;
      pageInfo_mentor.currPage = res.page.currPage;
      pageInfo_mentor.list = res.page.list;
    }
  })
}

function getMember() {
  listTrainMember(trainId.value, form_member).then(res => {
    if (res.code === 200) {
      pageInfo_member.totalCount = res.page.totalCount;
      pageInfo_member.pageSize = res.page.pageSize;
      pageInfo_member.totalPage = res.page.totalPage;
      pageInfo_member.currPage = res.page.currPage;
      pageInfo_member.list = res.page.list;
    }
  })
}

function getReport() {
  form_report.extra = []
  if (selectCyclical.value) {
    form_report.extra.push({
      field: 'cyclicalId',
      value: selectCyclical.value,
      type: 'equal'
    })
  }
  if (selectStatus.value) {
    form_report.extra.push({
      field: 'status',
      value: selectStatus.value,
      type: 'equal'
    })
  }
  listTrainReport(trainId.value, form_report).then(res => {
    if (res.code === 200) {
      pageInfo_report.totalCount = res.page.totalCount;
      pageInfo_report.pageSize = res.page.pageSize;
      pageInfo_report.totalPage = res.page.totalPage;
      pageInfo_report.currPage = res.page.currPage;
      pageInfo_report.list = res.page.list;
    }
  })
}

const handleCyclicalSelect = (val: string | null) => {
  selectCyclical.value = val
  getReport()
}

const handleCyclicalWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
};

const handleStatusSelect = (val: number | null) => {
  selectStatus.value = val
  getReport()
}

const handleStatusWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
};

const enableUpdate = () => {
  edit.value = true
}

const quitUpdate = () => {
  ElMessageBox.confirm(`取消将丢失已有数据`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    getTrainDetail()
    edit.value = false
  });
}

const disabledEndDate = (time: Date) => {
  time.setHours(0, 0, 0, 0)
  const endDate = new Date(raw.value.endDate);
  const current = new Date();
  endDate.setHours(0, 0, 0, 0)
  current.setHours(0, 0, 0, 0)
  const now = current.getTime();
  if (endDate.getTime() > now) {
    return time.getTime() < endDate.getTime();
  } else {
    return time.getTime() < now;
  }
}

function update() {
  updateTrain({
    trbId: trainId.value,
    branchName: undefined,
    manager: undefined,
    auto: data.auto,
    time: data.time,
    endDate: data.endDate
  }).then(res => {
    if (res.code === 200) {
      getTrainDetail()
      edit.value = false
      ElMessage.success("培训信息修改成功")
    }
  })
}

onMounted(() => {
  getTrainDetail()
  getCyclicals()
  getMentor()
  getMember()
  getReport()
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
  }
})

watch(() => selectCyclical.value, () => {
  statisticReport({trbId: trainId.value, cyclicalId: selectCyclical.value}).then(res => {
    if (res.code === 200) {
      statistic.total = res.statistic.total
      statistic.submited = res.statistic.submited
      statistic.finished = res.statistic.finished
      statistic.timeout = res.statistic.timeout
    }
  })
  listTimeoutReport({
    trbId: trainId.value,
    cyclicalId: selectCyclical.value
  }).then(res => {
    if (res.code === 200) {
      timeouts.value = res.list
    }
  })
}, {
  immediate: true
})
</script>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100%;
  display: flex;
  padding-left: 12px;
  padding-right: 12px;
  flex-direction: column;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding-top: 12px;
    background-color: #ffffff;

    .text-title {
      font-size: 16px;
      font-weight: bolder;
      color: #000000;
      text-align: start;
      width: 100%;

      .text-content {
        font-size: 15px;
        margin-left: 5px;
        font-weight: bold;
        text-align: start;
      }
    }
  }

  .content-training {
    width: 100%;
    height: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: scroll;
    padding-bottom: 20px;

    .train-item-content {
      display: flex;
      align-items: center;
      padding: 15px;

      .train-image {
        width: 150px;
        height: 150px;
        object-fit: cover;
        margin-right: 15px;
        transition: transform 0.3s ease;

        &:hover {
          transform: scale(1.1);
        }
      }

      .train-info {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .train-name {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .train-description {
          font-size: 14px;
          color: #666;
          margin-bottom: 15px;
        }

        .train-button {
          font-size: 14px;
          padding: 5px 20px;
          align-self: flex-start;
        }
      }
    }

    .table-report {
      --el-table-border-color: #d8d8d8
    }

    .pagination-container {
      width: 50%;
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      display: flex;
      flex-direction: row;
      justify-content: end;
    }

    .group-button {
      width: 70px;
      height: 28px;
      margin-right: 8px;
    }


    .group-button-sec {
      height: 25px;
      margin-right: 8px;
    }

    .active {
      background-color: #409eff; /* 选中按钮的背景颜色 */
      color: #fff; /* 选中按钮的文字颜色 */
      /* 其他样式 */
    }
  }
}
</style>