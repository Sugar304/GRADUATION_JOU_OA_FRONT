<template>
  <el-col id="container-project" class="container-project">

    <div class="content">
      <div style="width: 100%; display: flex; flex-direction: column; align-items: center">
        <!-- 合并的饼图卡片 -->
        <el-card
            style="width: 93%; height:540px; border-radius: 8px; background-color: white; display: flex; flex-direction: row; margin-bottom: 30px;"
            shadow="never"
        >
          <div class="card-header" style="width: 100%;">
            <!-- 修改标题的字体大小和粗细 -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 18px; font-weight: 600;">交付部项目成本占比</span>

              <div style="max-width: 600px; margin-left: 0px">
                <!--    {{date}}-->
                <el-date-picker
                    v-model="date"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    style="width:300px"
                ></el-date-picker>

                  <el-button
                      type="primary"
                      @click="searchDate()"
                      style="width: 70px; height: 32px;margin-left: 10px"
                  >
                    <el-icon>
                      <Search/>
                    </el-icon>
                    <span style="font-size: 13px; margin-left: 4px">搜索</span>
                  </el-button>
              </div>

              <el-row style="align-items: center">
                <el-button
                    type="primary"
                    size="small"
                    @click="showCombinedDialog('17')"

                >
                  查看人员投入详情
                </el-button>
                <el-tooltip raw-content effect="customized" placement="bottom-start">
                  <template #content>
                    <el-col>
                      <span style="font-size: 13px; font-weight: bolder; display: block">交付部项目成本占比: </span>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 统计周期: </span>
                        <span style="font-size: 12px; margin-left: 4px">{{ startDate }} 至 {{
                            lastSaturday
                          }}</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 空闲成本占比: </span>
                        <span style="font-size: 12px; margin-left: 4px"><span
                            style="color: #0E87F7">[无项目或空闲]</span>项目成本投入（人力*职级系数）与总计成本投入（人力*职级系数）之比</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 非商业项目成本占比: </span>
                        <span
                            style="font-size: 12px; margin-left: 4px">合同状态为不涉及的项目，周期内成本投入（人力*职级系数）与总成本投入（人力*职级系数）投入之比</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 评估项目成本占比: </span>
                        <span
                            style="font-size: 12px; margin-left: 4px">项目状态为评估中的项目，周期内成本投入（人力*职级系数）与总成本投入（人力*职级系数）之比</span>
                      </el-row>

                    </el-col>
                  </template>
                  <el-icon :color="'#797979'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-row>
            </div>

            <div style="font-size: 12px; margin-top: -10px; color: #777777; font-weight: 600">



        <el-row>
          {{ startDate }} -
          {{ lastSaturday }}
        </el-row>

            </div>
            <div class="overview-cards"
                 style="display: flex; gap: 5px; flex-direction: column">
              <el-row class="info-item" style="margin-left: 2px">
                <span>上周总投入（人天）：</span>
                <span>{{ totalInvest.toFixed(2) }}</span>
              </el-row>
              <!-- 空闲总投入占比卡片 -->
              <el-row style="display: flex; flex-direction: row; justify-content: space-between;">
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 8px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">空闲成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost[0]"

                      >
                        {{ costList[0] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost[0]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList[0]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost(0)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost(0)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>空闲投入（人天）：</span>
                          <span>{{ specialInvest.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="pieChartOption"
                            element="evaluation-pie-chart"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>

                <!-- 非客户合同项目占比卡片 -->
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 6px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">非商业项目成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost[1]"

                      >
                        {{ costList[1] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost[1]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList[1]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost(1)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost(1)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>非商业项目投入（人天）：</span>
                          <span>{{ nonContractCount.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="nonContractPieOption"
                            element="non-contract-pie-chart"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>
                <!-- 评估中占比卡片 -->
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 8px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">评估项目成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost[2]"

                      >
                        {{ costList[2] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost[2]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList[2]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost(2)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost(2)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>评估项目投入（人天）：</span>
                          <span>{{ divisionStatusInvest.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="evaluationPieOption"
                            element="overview-pie-chart"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>
              </el-row>
            </div>
          </div>
        </el-card>

        <el-card
            style="width: 93%; height:540px; border-radius: 8px; background-color: white; display: flex; flex-direction: row; margin-bottom: 30px;"
            shadow="never"
        >
          <div class="card-header" style="width: 100%;">
            <!-- 修改标题的字体大小和粗细 -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 18px; font-weight: 600;">研发部项目成本占比</span>
              <el-row style="align-items: center">
                <el-button
                    type="primary"
                    size="small"
                    @click="showCombinedDialog('148390452020776960')"

                >
                  查看人员投入详情
                </el-button>
                <el-tooltip raw-content effect="customized" placement="bottom-start">
                  <template #content>
                    <el-col>
                      <span style="font-size: 13px; font-weight: bolder; display: block">研发部项目成本占比: </span>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 统计周期: </span>
                        <span style="font-size: 12px; margin-left: 4px">{{ startDate }} 至 {{
                            lastSaturday
                          }}</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 空闲成本占比: </span>
                        <span style="font-size: 12px; margin-left: 4px"><span
                            style="color: #0E87F7">[无项目或空闲]</span>项目成本投入（人力*职级系数）与总计成本投入（人力*职级系数）之比</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 非商业项目成本占比: </span>
                        <span
                            style="font-size: 12px; margin-left: 4px">合同状态为不涉及的项目，周期内成本投入（人力*职级系数）与总成本投入（人力*职级系数）投入之比</span>
                      </el-row>
                      <el-row>
                        <span style="font-size: 12px; font-weight: bold; display: block"> - 评估项目成本占比: </span>
                        <span
                            style="font-size: 12px; margin-left: 4px">项目状态为评估中的项目，周期内成本投入（人力*职级系数）与总成本投入（人力*职级系数）之比</span>
                      </el-row>

                    </el-col>
                  </template>
                  <el-icon :color="'#797979'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-row>
            </div>

            <div style="font-size: 12px; margin-top: -10px; color: #777777; font-weight: 600">{{ startDate }} -
              {{ lastSaturday }}
            </div>
            <div class="overview-cards"
                 style="display: flex; gap: 5px; flex-direction: column">
              <el-row class="info-item" style="margin-left: 2px">
                <span>上周总投入（人天）：</span>
                <span>{{ totalInvestResearch.toFixed(2) }}</span>
              </el-row>
              <!-- 空闲总投入占比卡片 -->
              <el-row style="display: flex; flex-direction: row; justify-content: space-between;">
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 8px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">空闲成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost2[0]"

                      >
                        {{ costList2[0] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost2[0]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList2[0]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost2(0)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost2(0)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>空闲投入（人天）：</span>
                          <span>{{ specialInvestResearch.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="pieChartOptionResearch"
                            element="evaluation-pie-chart-research"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>

                <!-- 非客户合同项目占比卡片 -->
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 6px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">非商业项目成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost2[1]"

                      >
                        {{ costList2[1] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost2[1]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList2[1]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost2(1)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost2(1)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>非商业项目投入（人天）：</span>
                          <span>{{ nonContractCountResearch.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="nonContractPieOptionResearch"
                            element="non-contract-pie-chart-research"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>
                <!-- 评估中占比卡片 -->
                <el-card class="overview-card" shadow="hover"
                         style="width: 31.5%; height:380px; border-radius: 8px; background-color: white;">
                  <template #header>
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: center">
                      <span style="width: 50%; height: 30px">评估项目成本占比</span>
                      <span
                          style="width: 25%; cursor: pointer; color: #409EFF;"
                          v-if="showCost2[2]"

                      >
                        {{ costList2[2] }}%
                    </span>
                      <!--                      <el-row-->
                      <!--                          style="width: 50%; display: flex; justify-content: space-between; align-items: center"-->
                      <!--                          v-else-if="!showCost2[2]"-->
                      <!--                      >-->
                      <!--                        <el-input-->
                      <!--                            type="number"-->
                      <!--                            v-model="costList2[2]"-->
                      <!--                            style="width: 65%"-->
                      <!--                            placeholder="请输入数值"-->
                      <!--                        >-->
                      <!--                          <template #suffix>%</template>-->
                      <!--                        </el-input>-->
                      <!--                        <div style="width: 30%; display: flex; gap: 4px">-->
                      <!--                          <el-button-->
                      <!--                              type="primary"-->
                      <!--                              @click="submitCost2(2)"-->
                      <!--                              :icon="Check"-->
                      <!--                              style="padding: 8px"-->
                      <!--                          />-->
                      <!--                          <el-button-->
                      <!--                              @click="cancelCost2(2)"-->
                      <!--                              :icon="Close"-->
                      <!--                              style="padding: 8px; margin-left: 1px"-->
                      <!--                          />-->
                      <!--                        </div>-->
                      <!--                      </el-row>-->
                    </div>
                  </template>
                  <div class="card-content">
                    <div class="chart-info">
                      <!-- 左侧文字信息 -->
                      <div class="info-section">
                        <div class="info-item">
                          <span>评估项目投入（人天）：</span>
                          <span>{{ divisionStatusInvestResearch.toFixed(2) }}</span>
                        </div>
                      </div>
                      <!-- 右侧饼图 -->
                      <div class="pie-chart">
                        <ECharts
                            :option="evaluationPieOptionResearch"
                            element="overview-pie-chart-Research"
                            height="200px"
                            width="200px"
                        />
                      </div>
                    </div>
                  </div>
                </el-card>
              </el-row>
            </div>
          </div>
        </el-card>
        <!-- 合并的对话框 -->
        <el-dialog
            v-model="costRatioDialogVisible"
            title="成本占比详情"
            width="80%"
        >
          <div class="dialog-toolbar">
            <el-button type="primary" @click="handleExport">导出数据</el-button>
          </div>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="空闲" name="idle">
              <el-table :data="idleTableData" style="width: 100%">
                <el-table-column prop="date" label="日期"/>
                <el-table-column prop="realName" label="姓名"/>
                <el-table-column prop="projectDivisionName" label="项目名称"/>
                <el-table-column prop="invest" label="投入工时(人天)"/>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="非商业项目" name="nonCommercial">
              <el-table :data="nonCommercialTableData" style="width: 100%">
                <el-table-column prop="date" label="日期"/>
                <el-table-column prop="realName" label="姓名"/>
                <el-table-column prop="projectDivisionName" label="项目名称"/>
                <el-table-column prop="invest" label="投入工时(人天)"/>
              </el-table>
            </el-tab-pane>
            <el-tab-pane label="评估中项目" name="divisionStatus">
              <el-table :data="divisionStatusTableData" style="width: 100%">
                <el-table-column prop="date" label="日期"/>
                <el-table-column prop="realName" label="姓名"/>
                <el-table-column prop="projectDivisionName" label="项目名称"/>
                <el-table-column prop="invest" label="投入工时(人天)"/>
              </el-table>
            </el-tab-pane>
          </el-tabs>
        </el-dialog>

        <!-- 商业项目-->
        <el-card
            style="width: 93%; height:300px; border-radius: 8px; background-color: white; display: flex; flex-direction: row; margin-bottom: 30px; justify-content: center"
            shadow="never">
          <div style="width: 100%;justify-content: space-around;height: 55px;margin-top: 10px">
            <el-col>
              <el-row style="width: 100%; justify-content: space-between">
                <span style="font-size: 18px; font-weight: 600;">交付部项目投入占比</span>
                <el-tooltip raw-content effect="customized" placement="bottom-start">
                  <template #content>
                    <el-col>
                      <el-col>
                        <span style="font-size: 13px; font-weight: bolder; display: block">交付部项目投入占比: </span>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - 商业项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">商业项目<span style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - 非商业项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">不涉及合同签署的项目<span
                              style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - POC项目(售前)项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">POC与售前类型的项目<span style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <span style="font-size: 13px; font-weight: bolder; display: block"> 剩余工作量增减：<span
                            style="font-size: 12px;">与上周相比剩余工作量增减情况</span></span>

                        <span style="font-size: 13px; font-weight: bolder; display: block"> 剩余工作量占比：<span
                            style="font-size: 12px;">项目剩余工作量与总剩余工作量占比</span></span>

                      </el-col>
                    </el-col>
                  </template>
                  <el-icon :color="'#797979'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-row>
              <el-row style=" display: flex;justify-content: center;font-weight: bold; margin-top: 20px">
                <el-col :span="4"
                        style=" display: flex;justify-content: center; font-size: 15px;color: #303133;font-weight: bold;">
                  项目类型
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总项目数量
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总立项工作量(人月)
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总剩余工作量(人月)
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  剩余工作量增减
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  剩余工作量占比(%)
                </el-col>
              </el-row>
            </el-col>
          </div>
          <el-row style=" display: flex;justify-content: center">
            <el-divider style="height: 2px;margin-bottom: 15px; width: 98%;"></el-divider>
          </el-row>
          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">商业项目</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view[0] ? project_contractstatus_view[0].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[0] ? project_contractstatus_view[0].totalWorkLoad : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view[0] ? (project_contractstatus_view[0].totalWorkLoad - project_contractstatus_view[0].currentWorkLoad - project_contractstatus_view[0].totalInvest) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[0] ? project_contractstatus_view[0].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  project_contractstatus_view[0] ? KeepTwoDecimalPlaces((project_contractstatus_view[0].totalWorkLoad -
                          project_contractstatus_view[0].currentWorkLoad - project_contractstatus_view[0].totalInvest) /
                      ((project_contractstatus_view[0].totalWorkLoad - project_contractstatus_view[0].currentWorkLoad - project_contractstatus_view[0].totalInvest)
                          + (project_contractstatus_view[1].totalWorkLoad - project_contractstatus_view[1].currentWorkLoad - project_contractstatus_view[1].totalInvest)
                          + (project_contractstatus_view[2].totalWorkLoad - project_contractstatus_view[2].currentWorkLoad - project_contractstatus_view[2].totalInvest))) : 0
                }}%
              </el-col>
            </el-row>
          </div>

          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">非商业项目</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view[1] ? project_contractstatus_view[1].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[1] ? project_contractstatus_view[1].totalWorkLoad : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view[1] ? (project_contractstatus_view[1].totalWorkLoad - project_contractstatus_view[1].currentWorkLoad - project_contractstatus_view[1].totalInvest) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[1] ? project_contractstatus_view[1].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  project_contractstatus_view[1] ? KeepTwoDecimalPlaces((project_contractstatus_view[1].totalWorkLoad -
                          project_contractstatus_view[1].currentWorkLoad - project_contractstatus_view[1].totalInvest) /
                      ((project_contractstatus_view[0].totalWorkLoad - project_contractstatus_view[0].currentWorkLoad - project_contractstatus_view[0].totalInvest)
                          + (project_contractstatus_view[1].totalWorkLoad - project_contractstatus_view[1].currentWorkLoad - project_contractstatus_view[1].totalInvest)
                          + (project_contractstatus_view[2].totalWorkLoad - project_contractstatus_view[2].currentWorkLoad - project_contractstatus_view[2].totalInvest))) : 0
                }}%
              </el-col>
            </el-row>
          </div>
          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">POC项目(售前)</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view[2] ? project_contractstatus_view[2].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[2] ? project_contractstatus_view[2].totalWorkLoad : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view[2] ? (project_contractstatus_view[2].totalWorkLoad - project_contractstatus_view[2].currentWorkLoad - project_contractstatus_view[2].totalInvest) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view[2] ? project_contractstatus_view[2].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  project_contractstatus_view[2] ? KeepTwoDecimalPlaces((project_contractstatus_view[2].totalWorkLoad -
                          project_contractstatus_view[2].currentWorkLoad - project_contractstatus_view[2].totalInvest) /
                      ((project_contractstatus_view[0].totalWorkLoad - project_contractstatus_view[0].currentWorkLoad - project_contractstatus_view[0].totalInvest)
                          + (project_contractstatus_view[1].totalWorkLoad - project_contractstatus_view[1].currentWorkLoad - project_contractstatus_view[1].totalInvest)
                          + (project_contractstatus_view[2].totalWorkLoad - project_contractstatus_view[2].currentWorkLoad - project_contractstatus_view[2].totalInvest))) : 0
                }}%
              </el-col>
            </el-row>
          </div>
        </el-card>

        <el-card
            style="width: 93%; height:300px; border-radius: 8px; background-color: white; display: flex; flex-direction: row; margin-bottom: 30px; justify-content: center"
            shadow="never">
          <div style="width: 100%;justify-content: space-around;height: 55px;margin-top: 10px">
            <el-col>
              <el-row style="width: 100%; justify-content: space-between">
                <span style="font-size: 18px; font-weight: 600;">研发部项目投入占比</span>
                <el-tooltip raw-content effect="customized" placement="bottom-start">
                  <template #content>
                    <el-col>
                      <el-col>
                        <span style="font-size: 13px; font-weight: bolder; display: block">研发部项目投入占比: </span>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - 商业项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">商业项目<span style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - 非商业项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">不涉及合同签署的项目<span
                              style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <el-row>
                          <span style="font-size: 12px; font-weight: bold; display: block"> - POC项目(售前)项目: </span>
                          <span style="font-size: 12px; margin-left: 4px">POC与售前类型的项目<span style="color: #0E87F7">(状态: 待启动, 执行, 预研中, 维保)</span>人力详情</span>
                        </el-row>
                        <span style="font-size: 13px; font-weight: bolder; display: block"> 剩余工作量增减：<span
                            style="font-size: 12px;">与上周相比剩余工作量增减情况</span></span>

                        <span style="font-size: 13px; font-weight: bolder; display: block"> 剩余工作量占比：<span
                            style="font-size: 12px;">项目剩余工作量与总剩余工作量占比</span></span>

                      </el-col>
                    </el-col>
                  </template>
                  <el-icon :color="'#797979'" style="margin-left: 5px">
                    <InfoFilled/>
                  </el-icon>
                </el-tooltip>
              </el-row>
              <el-row style=" display: flex;justify-content: center;font-weight: bold; margin-top: 20px">
                <el-col :span="4"
                        style=" display: flex;justify-content: center; font-size: 15px;color: #303133;font-weight: bold;">
                  项目类型
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总项目数量
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总立项工作量(人月)
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  总剩余工作量(人月)
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  剩余工作量增减
                </el-col>
                <el-col :span="4"
                        style=" display: flex;justify-content: center;font-size: 15px;color: #303133;font-weight: bold">
                  剩余工作量占比(%)
                </el-col>
              </el-row>
            </el-col>
          </div>
          <el-row style=" display: flex;justify-content: center">
            <el-divider style="height: 2px;margin-bottom: 15px; width: 98%;"></el-divider>
          </el-row>
          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">商业项目</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view_research[0] ? project_contractstatus_view_research[0].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[0] ? project_contractstatus_view_research[0].totalWorkLoad : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[0] ? (project_contractstatus_view_research[0].totalWorkLoad - project_contractstatus_view_research[0].currentWorkLoad - project_contractstatus_view_research[0].totalInvest) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view_research[0] ? project_contractstatus_view_research[0].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  project_contractstatus_view_research[0] ? KeepTwoDecimalPlaces((project_contractstatus_view_research[0].totalWorkLoad -
                          project_contractstatus_view_research[0].currentWorkLoad - project_contractstatus_view_research[0].totalInvest) /
                      ((project_contractstatus_view_research[0].totalWorkLoad - project_contractstatus_view_research[0].currentWorkLoad - project_contractstatus_view_research[0].totalInvest)
                          + (project_contractstatus_view_research[1].totalWorkLoad - project_contractstatus_view_research[1].currentWorkLoad - project_contractstatus_view_research[1].totalInvest)
                          + (project_contractstatus_view_research[2].totalWorkLoad - project_contractstatus_view_research[2].currentWorkLoad - project_contractstatus_view_research[2].totalInvest))) : 0
                }}%
              </el-col>
            </el-row>
          </div>

          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">非商业项目</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view_research[1] ? project_contractstatus_view_research[1].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[1] ? project_contractstatus_view_research[1].totalWorkLoad : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[1] ? (project_contractstatus_view_research[1].totalWorkLoad - project_contractstatus_view_research[1].currentWorkLoad - project_contractstatus_view_research[1].totalInvest) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view_research[1] ? project_contractstatus_view_research[1].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
<!--                {{caluateRent1()}}%-->
                {{
                  project_contractstatus_view_research[1] ? KeepTwoDecimalPlaces((project_contractstatus_view_research[1].totalWorkLoad -
                          project_contractstatus_view_research[1].currentWorkLoad - project_contractstatus_view_research[1].totalInvest) /
                      ((project_contractstatus_view_research[0].totalWorkLoad - project_contractstatus_view_research[0].currentWorkLoad - project_contractstatus_view_research[0].totalInvest)
                          + (project_contractstatus_view_research[1].totalWorkLoad - project_contractstatus_view_research[1].currentWorkLoad - project_contractstatus_view_research[1].totalInvest)
                          + (project_contractstatus_view_research[2].totalWorkLoad - project_contractstatus_view_research[2].currentWorkLoad - project_contractstatus_view_research[2].totalInvest))) : 0
                }}%
              </el-col>
            </el-row>
          </div>
          <div style="width: 100%;justify-content: space-around;height: 55px">
            <el-row style=" display: flex;justify-content: center">
              <el-col :span="4" style=" display: flex;justify-content: center">POC项目(售前)</el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ project_contractstatus_view_research[2] ? project_contractstatus_view_research[2].num : 0 }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[2] ? project_contractstatus_view_research[2].totalWorkLoad : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{
                  round(project_contractstatus_view_research[2] ? (project_contractstatus_view_research[2].totalWorkLoad - project_contractstatus_view_research[2].currentWorkLoad - (project_contractstatus_view_research[2].totalInvest ?? 0)) : 0)
                }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{ round(project_contractstatus_view_research[2] ? project_contractstatus_view_research[2].workloadChange : 0) }}
              </el-col>
              <el-col :span="4"
                      style=" display: flex;justify-content: center;font-size: 16px;color:#409eff;font-weight: bold ">
                {{caluateRent()}}%
                <!--                {{-->
                <!--                  project_contractstatus_view_research[2] ? KeepTwoDecimalPlaces(round(project_contractstatus_view_research[2].totalWorkLoad - -->
                <!--                          project_contractstatus_view_research[2].currentWorkLoad - project_contractstatus_view_research[2].totalInvest) /-->
                <!--                      round((project_contractstatus_view_research[0].totalWorkLoad - project_contractstatus_view_research[0].currentWorkLoad - (project_contractstatus_view_research[0].totalInvest ?? 0))-->
                <!--                          + (project_contractstatus_view_research[1].totalWorkLoad - project_contractstatus_view_research[1].currentWorkLoad - (project_contractstatus_view_research[1].totalInvest ?? 0))-->
                <!--                          + (project_contractstatus_view_research[2].totalWorkLoad - project_contractstatus_view_research[2].currentWorkLoad - (project_contractstatus_view_research[2].totalInvest ?? 0)))) : 0-->
                <!--                }}%-->
              </el-col>
            </el-row>
          </div>
        </el-card>

        <el-card style="width: 93%; height:450px; border-radius: 8px; background-color: white; margin-bottom: 30px;"
                 shadow="never">

          <ECharts ref="chart_project_status" :option="options_project_status" :element=chart_options1
                   @chartFunction=charts_1_func :functionType=1
                   height="400px"
                   style="margin-top: 13px"
                   width="100%"></ECharts>
        </el-card>

        <el-card style="width: 93%; height:450px; border-radius: 8px; background-color: white; margin-bottom: 30px;"
                 shadow="never">

          <ECharts ref="chart_project_status_research" :option="options_project_status_research" :element=chart_options2
                   @chartFunction=charts_1_func :functionType=1
                   height="400px"
                   style="margin-top: 13px"
                   width="100%"></ECharts>
        </el-card>

        <el-card style="width: 93%; height:550px; border-radius: 8px; background-color: white; margin-bottom: 30px;"
                 shadow="never">
          <ECharts ref="chart_invest_human" :option="options_invest_human" element="chart_333" height="450px"
                   style="margin-top: 13px"
                   width="100%"></ECharts>
        </el-card>

        <el-card style="width: 93%; height:550px; border-radius: 8px; background-color: white; margin-bottom: 30px;"
                 shadow="never">
          <ECharts ref="chart_invest_human_research" :option="options_invest_human_research" element="chart_444"
                   height="450px" style="margin-top: 13px"
                   width="100%"></ECharts>
        </el-card>
      </div>

      <el-dialog
          v-model="dialogVisible"
          style="border-radius: 20px"
          title="Warning"
          width="640"
          center
      >
        <template #header="{ close, titleId, titleClass }">
          <div class="my-header" style="display: flex; flex-direction: row; justify-content: center">
            <h4 v-if="mode == AttendanceOverViewMode.INVEST_HUMAN" :id="titleId" :class="titleClass">
              请选择人力资源项目投入日期</h4>
            <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_MODULE" :id="titleId" :class="titleClass">
              请选择模块开发投入日期</h4>
            <h4 v-else-if="mode == AttendanceOverViewMode.INVEST_USER" :id="titleId" :class="titleClass">
              请选择人员工作饱和度日期</h4>

          </div>
        </template>
        <div style="width: 640px; display: flex; flex-direction: column; justify-content: center; align-items: center">
          <el-date-picker
              v-if="mode == AttendanceOverViewMode.INVEST_HUMAN"
              v-model="date_lob"
              :shortcuts="shortcuts"
              end-placeholder="End date"
              range-separator="To"
              size="large"
              start-placeholder="Start date"
              type="daterange"
              unlink-panels
              style="width: 500px"
          />
        </div>
        <template #footer>
          <div class="dialog-footer"
               style="display: flex; flex-direction: row; justify-content: space-between; padding-left: 33%; padding-right: 33%">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="hideDialog()">
              确定
            </el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 添加确认下载弹窗 -->
      <el-dialog
          v-model="confirmDialogVisible"
          title="确认下载"
          width="30%"
          :close-on-click-modal="false"
          :show-close="true"
      >
        <span>确认下载人员投入详情表单？</span>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="confirmDialogVisible = false">取消</el-button>
            <el-button type="primary" @click="confirmDownload">确认</el-button>
          </span>
        </template>
      </el-dialog>

    </div>
  </el-col>
</template>

<script setup lang="ts">

import {listLob,} from "@/api/LobApi";
import {computed, onMounted, reactive, ref, watch} from "vue";
import ECharts from "@/components/ReEcharts/index.vue";
import {
  countProjectInvest,
  exportInvestByProject,
  overviewLastWorkDayAttendance,
  overviewUserInvest
} from "@/api/AttendanceApi";
import {AttendanceOverViewMode} from "@/model/enum/AttendanceOverViewMode";
import {getCost, getLastWeekInvestView, getSampleProject, saveCost,getRealCost} from "@/api/ProjectApi";
import {useRouter} from "vue-router";
import {ElMessage} from "element-plus";
import * as echarts from "echarts";
import china_province from '@/assets/map/china_province.json'; // 直接导入 JSON 文件
import {prov_city, provinceToCoordinateMap} from "@/utils/Constants"; // 直接导入 JSON 文件
import {buildTable_Project_Cost_Ratio, exportExcel} from "@/utils/ExcelUtil";
import {Check, Close, InfoFilled} from '@element-plus/icons-vue'
import CommonUtil from "@/utils/CommonUtil";

const $router = useRouter();
const date = ref<Date[]>([]);
const lobDataList = ref<any[]>([])
const caluateRent = () => {
  const project_contractst = project_contractstatus_view_research.value;
  if (project_contractst && project_contractst.length) {
    const val = ((project_contractst[0].totalWorkLoad - project_contractst[0].currentWorkLoad - (project_contractst[0].totalInvest ?? 0))
        + (project_contractst[1].totalWorkLoad - project_contractst[1].currentWorkLoad - (project_contractst[1].totalInvest ?? 0))
        + (project_contractst[2].totalWorkLoad - project_contractst[2].currentWorkLoad - (project_contractst[2].totalInvest ?? 0)));
    console.log("===========111=====" + val, project_contractstatus_view_research.value);
    console.log("===========222=====" + (project_contractst[0].totalWorkLoad - project_contractst[0].currentWorkLoad - (project_contractst[0].totalInvest ?? 0)))
    console.log("===========333=====" + (project_contractst[1].totalWorkLoad - project_contractst[1].currentWorkLoad - (project_contractst[1].totalInvest ?? 0)))
    console.log("===========444=====" + (project_contractst[2].totalWorkLoad - project_contractst[2].currentWorkLoad - (project_contractst[2].totalInvest ?? 0)))

    return KeepTwoDecimalPlaces((project_contractst[2].totalWorkLoad -
        project_contractst[2].currentWorkLoad - project_contractst[2].totalInvest) / val
    )
  }
  return 0
}


const chart_options1 = ref<string>('chart_options1_');
const chart_options2 = ref<string>('chart_options2_');

const date_lob = ref<Date[]>([])
const dates = ref<Date[]>([])
const chart_project_status = ref<any>(null);

const showTooltip_1 = ref<boolean>(false);

const showTooltip_2 = ref<boolean>(false);

const showTooltip_3 = ref<boolean>(false);

const chart1_current = ref<number>(1)

const dialogVisible = ref(false)

const mode = ref<AttendanceOverViewMode | null>(null)

const shortcuts = ref<any[]>([])

const props = defineProps<{
  lobId: string;
  lobName: string;
}>();


const riskLevels = ref<string[]>(['正常', '低风险', '中风险', '高风险']); // 风险级别

const riskForm = reactive<any>([]);

const form = reactive<any>([])

const templateForm = ref({
  extra: []
})

const statusOptions = reactive([
  {value: 2, status: "评估中"},
  {value: 3, status: "已评估"},
  {value: 4, status: "待启动"},
  {value: 5, status: "执行"},
  {value: 8, status: "预研中"},
  {value: 6, status: "暂停"},
  {value: 9, status: "维保"},
  {value: 7, status: "完成"},
]);

const statusDescriptionCount: { [key: string]: number } = {};
const statusDescriptionCountResearch: { [key: string]: number } = {};

const lastWeekMonday = ref('');
const lastWeekSunday = ref('');
const startDate = ref('');
const lastSaturday = ref('');
function getLastWeekDateRange() {
  const now = new Date();
  const dayOfWeek = now.getDay();

  // 计算到上周一的偏移天数
  const daysToLastMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1 + 7;

  const lastMonday = new Date(now);
  lastMonday.setDate(now.getDate() - daysToLastMonday);

  const lastSunday = new Date(lastMonday);
  lastSunday.setDate(lastMonday.getDate() + 6);

  // 格式化为 YYYY-MM-DD
  // const formatDate = (date :any) => {
  //   return date.toISOString().split('T')[0];
  // };
  return [lastMonday,lastSunday]
  // return [formatDate(lastMonday), formatDate(lastSunday)];
}
// 获取上周周一和周日的日期
const getLastWeekDates = () => {
  const today = new Date(); // 当前日期

  // 辅助函数：获取最近的周六
  const getLastSaturday = (date: any) => {
    const dayOfWeek = date.getDay(); // 0 (周日) 到 6 (周六)
    let daysToLastSaturday;

    // 关键修改：周日时计算下一周的周六
    if (dayOfWeek === 0) { // 周日
      daysToLastSaturday = -1; //
    } else {
      daysToLastSaturday = dayOfWeek === 6 ? 0 : -1 - dayOfWeek;
    }
    // const daysToLastSaturday = dayOfWeek === 6 ? 0 : -1 - dayOfWeek; // 计算到最近周六的天数差
    const lastSaturdayDate = new Date(date);
    lastSaturdayDate.setDate(date.getDate() + daysToLastSaturday);
    return lastSaturdayDate;
  };

  // 获取最近的周六
  const lastSaturdayDate = getLastSaturday(today);
  lastSaturdayDate.setHours(23, 59, 59, 999); // 设置时间为 23:59:59.999

  // 计算周六往前推6天，得到起始日期
  const startDateValue = new Date(lastSaturdayDate);
  startDateValue.setDate(lastSaturdayDate.getDate() - 6);
  startDateValue.setHours(0, 0, 0, 0); // 设置时间为 00:00:00

  // 格式化日期
  const formatDate = (date: any) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  // 更新响应式变量
  startDate.value = formatDate(startDateValue); // 起始日期
  lastSaturday.value = formatDate(lastSaturdayDate); // 最近的周六

};


class projectInfo {
  num: number
  invest: number
  totalInvest: number
  totalWorkLoad: number
  currentWorkLoad: number

  constructor(
      num: number,
      invest: number,
      totalInvest: number,
      totalWorkLoad: number,
      currentWorkLoad: number
  ) {
    this.num = num;
    this.invest = invest;
    this.totalInvest = totalInvest;
    this.totalWorkLoad = totalWorkLoad;
    this.currentWorkLoad = currentWorkLoad;
  }
}

const project_contractstatus_view = ref<projectInfo[]>([]);
const project_contractstatus_view_research = ref<projectInfo[]>([]);

function KeepTwoDecimalPlaces(number: any): string {
  // 使用 toFixed 保留两位小数，并将结果转换回数值类型
  if (isNaN(number)) {
    return '0.00';
  }
  return (number * 100).toFixed(2);
}


const options_project_status = reactive<any>({
  title: {
    text: `交付部项目状态分布图`
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: { // 使用axisLabel来设置轴标签的样式
      fontSize: 15, // 设置字体大小
      color: '#303133',
    }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  yAxis: {
    type: 'value',
    interval: 5,
    axisLabel: { // 使用axisLabel来设置轴标签的样式
      fontSize: 15, // 设置字体大小
    }
  },
  series: [
    {
      data: [],
      type: 'bar',
      showBackground: true,
      // center: ['50%', '60%'],
      backgroundStyle: {
        color: 'rgba(180, 180, 180, 0.2)'
      },
      label: {
        show: true,
        position: 'top',  // 设置标签显示在柱形的顶部
        fontSize: 15, // 设置字体大小
      },
    }
  ],
  toolbox: {
    feature: {
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
})

const options_project_status_research = reactive<any>({
  title: {
    text: `研发部项目状态分布图`
  },
  xAxis: {
    type: 'category',
    data: [],
    axisLabel: { // 使用axisLabel来设置轴标签的样式
      fontSize: 15, // 设置字体大小
      color: '#303133',
    }
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  yAxis: {
    type: 'value',
    interval: 5,
    axisLabel: { // 使用axisLabel来设置轴标签的样式
      fontSize: 15, // 设置字体大小
    }
  },
  series: [
    {
      data: [],
      type: 'bar',
      showBackground: true,
      // center: ['50%', '60%'],
      backgroundStyle: {
        color: 'rgba(180, 180, 180, 0.2)'
      },
      label: {
        show: true,
        position: 'top',  // 设置标签显示在柱形的顶部
        fontSize: 15, // 设置字体大小
      },
    }
  ],
  toolbox: {
    feature: {
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
})


echarts.registerMap('china', china_province);

// 模拟数据：城市名称和对应的人数
const data_map = [
  {name: '江苏省', value: 1000, city: "南京市"},
  {name: '江苏省', value: 1500, city: "镇江市"},
  {name: '陕西省', value: 300, city: "西安市"},
];

const provinceDataArray = reactive<any>([]);


// 初始的 options2_example_1 配置
const options2_example_1 = reactive({
  title: {
    text: '风险预测图-成本进度/交付进度',
    top: '1%'
  },
  legend: {
    right: '10%',
    top: '3%',
    data: ['未确认', '已确认']  // 这里先设置为默认的分类
  },
  grid: {
    left: '8%',
    top: '10%'
  },
  xAxis: {
    type: 'category',
    boundaryGap: true, // 确保第一个数据点与 x 轴起始位置对齐
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    axisLabel: {
      interval: 0  // 显示所有的标签，或者根据实际需求设置合适的间隔
    }
  },
  yAxis: {
    type: 'category',
    data: riskLevels.value, // 风险等级数据
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    scale: false,
    axisLabel: {
      formatter: function (value: any) {
        // 根据传入的风险等级返回相应的区间
        if (value === '低风险') {
          return '低风险\n(20-35%)';
        } else if (value === '中风险') {
          return '中风险\n(35-50%)';
        } else if (value === '高风险') {
          return '高风险\n(>50%)';
        } else if (value === '正常') {
          return '正常\n(0-20%)';
        }
        return value;
      }
    }
  },
  series: [
    {
      name: '未确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let strArr = data[2].match(/=(\d+(\.\d+)?)/);
        let currentSize = strArr ? Number(strArr[1]) * 2 : 50;
        if (currentSize < 30) {
          currentSize = 30;
        }
        if (currentSize > 120) {
          currentSize = 120;
        }
        return currentSize;  // 根据风险等级调整散点大小
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let strArr = param.data[2].match(/(-?\d+)([-+*/])?(-?\d+)=(\-?\d+)/);
          // 检查 match 是否成功
          if (strArr && strArr[1]) {
            // 如果匹配成功，返回相应值
            return `{projectName|${param.data[0]}}\n{leftAligned|成本：${strArr[1]}%}\n{leftAligned|交付：${strArr[3]}}%\n{leftAligned|差值：${strArr[4]}}%`;
          } else {
            // 如果没有匹配到，返回一个默认值或提示
            return `{projectName|${param.data[0]}}\n成本：未知\n${param.data[2]}`;
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          projectName: {
            align: 'left',  // 仍然左对齐
            padding: [0, 0, 0, 200],  // 增加左边距，向右移动
          },
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(120, 36, 50, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(253,139,143)'},
            {offset: 1, color: 'rgb(209,64,88)'}
          ],
          global: false
        }
      }
    },
    {
      name: '已确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let strArr = data[2].match(/(-?\d+)([-+*/])?(-?\d+)=(\-?\d+)/);
        let currentSize = strArr ? Math.abs(Number(strArr[1])) * 2 : 50;
        if (currentSize < 30) {
          currentSize = 30;
        }
        if (currentSize > 120) {
          currentSize = 120;
        }
        return currentSize;  // 根据风险等级调整散点大小
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let strArr = param.data[2].match(/(-?\d+)([-+*/])?(-?\d+)=(\-?\d+)/);
          // 检查 match 是否成功
          if (strArr && strArr[1]) {
            // 如果匹配成功，返回相应值
            return `{leftAligned|${param.data[0]}}\n{leftAligned|成本：${strArr[1]}%}\n{leftAligned|交付：${strArr[3]}}%\n{leftAligned|差值：${strArr[4]}}%`;
          } else {
            // 如果没有匹配到，返回一个默认值或提示
            return `{leftAligned|${param.data[0]}}\n成本：未知\n${param.data[2]}`;
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(25, 100, 150, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(129, 227, 238)'},
            {offset: 1, color: 'rgb(25, 183, 207)'}
          ],
          global: false
        }
      }
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      show: true,
      xAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 70 // TODO 计算初始距离
    },
    {
      type: 'slider',
      show: true,
      yAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 100
    },
    {
      type: 'inside',
      xAxisIndex: [0],
      moveOnMouseMove: true,
      start: 0,
      end: 100,
    },
    // {
    //   type: 'inside',
    //   moveOnMouseMove: true,
    //   yAxisIndex: [0],
    //   start: 0,
    //   end: 100,
    // }
  ]
});

const options2_example_2 = reactive({
  title: {
    text: '风险预测图-开发停滞',
    top: '1%'
  },
  legend: {
    right: '10%',
    top: '3%',
    data: ['未确认', '已确认']  // 这里先设置为默认的分类
  },
  grid: {
    left: '8%',
    top: '10%'
  },
  xAxis: {
    type: 'category',
    boundaryGap: true, // 确保第一个数据点与 x 轴起始位置对齐
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    axisLabel: {
      interval: 0  // 显示所有的标签，或者根据实际需求设置合适的间隔
    }
  },
  yAxis: {
    type: 'category',
    data: riskLevels.value, // 风险等级数据
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    scale: false,
    axisLabel: {
      formatter: function (value: any) {
        // 根据传入的风险等级返回相应的区间
        if (value === '低风险') {
          return '低风险\n(7-10天)';
        } else if (value === '中风险') {
          return '中风险\n(10-14天)';
        } else if (value === '高风险') {
          return '高风险\n(>14天)';
        } else if (value === '正常') {
          return '正常\n(0-7天)';
        }
        return value;
      }
    }
  },
  series: [
    {
      name: '未确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let optionData = data[2];
        let currentSize = optionData ? Number(optionData) : 50;
        if (currentSize >= 0 && currentSize <= 7) {
          currentSize = 30;
        } else if (currentSize > 7 && currentSize <= 10) {
          currentSize = currentSize * 8;
        } else if (currentSize > 10 && currentSize < 14) {
          currentSize = currentSize * 8;
        } else if (currentSize > 14) {
          currentSize = 120;
        } else {
          currentSize = 30;
        }
        return currentSize;
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let currentStatusId = param.data[7];
          let currentStatus = statusOptions.find((item: any) => item.value === currentStatusId)?.status ?? "未知状态";
          if (currentStatusId) {
            return `{leftAligned|${param.data[0]}}\n{leftAligned|项目状态:${currentStatus}}\n{leftAligned|停滞时间:${param.data[2]}天}`
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(120, 36, 50, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(253,139,143)'},
            {offset: 1, color: 'rgb(209,64,88)'}
          ],
          global: false
        }
      }
    },
    {
      name: '已确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let optionData = data[2];
        let currentSize = optionData ? Number(optionData) : 50;
        if (currentSize >= 0 && currentSize <= 7) {
          currentSize = 30;
        } else if (currentSize > 7 && currentSize <= 10) {
          currentSize = currentSize * 8;
        } else if (currentSize > 10 && currentSize < 14) {
          currentSize = currentSize * 8;
        } else if (currentSize > 14) {
          currentSize = 120;
        } else {
          currentSize = 30;
        }
        return currentSize;
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let currentStatusId = param.data[7];
          let currentStatus = statusOptions.find((item: any) => item.value === currentStatusId)?.status ?? "未知状态";
          if (currentStatusId) {
            return `{leftAligned|${param.data[0]}}\n{leftAligned|项目状态:${currentStatus}}\n{leftAligned|停滞时间:${param.data[2]}天}`
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(25, 100, 150, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(129, 227, 238)'},
            {offset: 1, color: 'rgb(25, 183, 207)'}
          ],
          global: false
        }
      }
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      show: true,
      xAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 70 // TODO 计算初始距离
    },
    {
      type: 'slider',
      show: true,
      yAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 100
    },
    {
      type: 'inside',
      xAxisIndex: [0],
      moveOnMouseMove: true,
      start: 0,
      end: 100,
    },
  ]
});

const options2_example_3 = reactive({
  title: {
    text: '风险预测图-NRE确收进度',
    top: '1%'
  },
  legend: {
    right: '10%',
    top: '3%',
    data: ['未确认', '已确认']  // 这里先设置为默认的分类
  },
  grid: {
    left: '8%',
    top: '10%'
  },
  xAxis: {
    type: 'category',
    boundaryGap: true, // 确保第一个数据点与 x 轴起始位置对齐
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    axisLabel: {
      interval: 0  // 显示所有的标签，或者根据实际需求设置合适的间隔
    }
  },
  yAxis: {
    type: 'category',
    data: riskLevels.value, // 风险等级数据
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    scale: false,
    axisLabel: {
      formatter: function (value: any) {
        // 根据传入的风险等级返回相应的区间
        if (value === '低风险') {
          return '低风险\n(80-90%)';
        } else if (value === '中风险') {
          return '中风险\n(70-80%)';
        } else if (value === '高风险') {
          return '高风险\n(<70%)';
        } else if (value === '正常') {
          return '正常\n(>90%)';
        }
        return value;
      }
    }
  },
  series: [
    {
      name: '未确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let optionData = data[2];
        let currentSize = optionData ? Number(optionData) : 50;
        if (currentSize >= 0 && currentSize <= 7) {
          currentSize = 30;
        } else if (currentSize > 7 && currentSize <= 10) {
          currentSize = currentSize * 8;
        } else if (currentSize > 10 && currentSize < 14) {
          currentSize = currentSize * 8;
        } else if (currentSize > 14) {
          currentSize = 120;
        } else {
          currentSize = 30;
        }
        return currentSize;
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let currentStatusId = param.data[7];
          let currentStatus = statusOptions.find((item: any) => item.value === currentStatusId)?.status ?? "未知状态";
          if (currentStatusId) {
            return `{leftAligned|${param.data[0]}}\n{leftAligned|项目状态:${currentStatus}}\n{leftAligned|交付进度:${param.data[8]}%}\n{leftAligned|NRE:${param.data[2]}%}`
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(120, 36, 50, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(253,139,143)'},
            {offset: 1, color: 'rgb(209,64,88)'}
          ],
          global: false
        }
      }
    },
    {
      name: '已确认',
      data: [] as any[],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        let optionData = data[2];
        let currentSize = optionData ? Number(optionData) : 50;
        if (currentSize >= 0 && currentSize <= 7) {
          currentSize = 30;
        } else if (currentSize > 7 && currentSize <= 10) {
          currentSize = currentSize * 8;
        } else if (currentSize > 10 && currentSize < 14) {
          currentSize = currentSize * 8;
        } else if (currentSize > 14) {
          currentSize = 120;
        } else {
          currentSize = 30;
        }
        return currentSize;
      },
      label: {
        show: true,
        formatter: function (param: any) {
          let currentStatusId = param.data[7];
          let currentStatus = statusOptions.find((item: any) => item.value === currentStatusId)?.status ?? "未知状态";
          if (currentStatusId) {
            return `{leftAligned|${param.data[0]}}\n{leftAligned|项目状态:${currentStatus}}\n{leftAligned|停滞时间:${param.data[2]}天}`
          }
        },
        position: 'inside',
        fontSize: '13px',
        color: 'rgba(0,0,0,0.8)',
        rich: {
          leftAligned: {
            align: 'left',  // 保证其他文本左对齐
            padding: [0, 0, 0, 200],  // 可以调整左边距
          }
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(25, 100, 150, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(253,139,143)'},
            {offset: 1, color: 'rgb(209,64,88)'}
          ],
          global: false
        }
      }
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      show: true,
      xAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 70 // TODO 计算初始距离
    },
    {
      type: 'slider',
      show: true,
      yAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 100
    },
    {
      type: 'inside',
      xAxisIndex: [0],
      moveOnMouseMove: true,
      start: 0,
      end: 100,
    },
  ]
});

const options2_example_4 = reactive({
  title: {
    text: '风险预测图-交付',
    top: '1%'
  },
  legend: {
    right: '10%',
    top: '3%',
    data: ['未确认', '已确认']  // 这里先设置为默认的分类
  },
  grid: {
    left: '8%',
    top: '10%'
  },
  xAxis: {
    type: 'category',
    boundaryGap: false, // 确保第一个数据点与 x 轴起始位置对齐
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    }
  },
  yAxis: {
    type: 'category',
    data: riskLevels.value, // 风险等级数据
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    },
    scale: false,
    axisLabel: {
      formatter: function (value: any) {
        return value;
      }
    }
  },
  series: [
    {
      name: '未确认',
      data: [],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        return 80;  // 根据风险等级调整散点大小
      },
      emphasis: {
        itemStyle: {
          color: 'rgb(0, 255, 0)', // 改变点击后的颜色
          shadowBlur: 20,
          shadowColor: 'rgba(25, 100, 150, 0.8)',
          shadowOffsetY: 10
        },
        label: {
          show: true,
          fontSize: '14px',
          color: 'rgba(0,0,0,1)',
          fontWeight: 'bold',
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(120, 36, 50, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(253,139,143)'},
            {offset: 1, color: 'rgb(209,64,88)'}
          ],
          global: false
        }
      }
    },
    {
      name: '已确认',
      data: [],  // 在此处填充数据
      type: 'scatter',
      symbolSize: function (data: any) {
        return data[2] * 5;  // 根据风险等级调整散点大小
      },
      emphasis: {
        focus: 'series',
        label: {
          show: true,
          formatter: function (param: any) {
            return param.data[0];  // 显示项目名称
          },
          position: 'top'
        }
      },
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(25, 100, 150, 0.5)',
        shadowOffsetY: 5,
        color: {
          type: 'radial',
          x: 0.4,
          y: 0.3,
          r: 1,
          colorStops: [
            {offset: 0, color: 'rgb(129, 227, 238)'},
            {offset: 1, color: 'rgb(25, 183, 207)'}
          ],
          global: false
        }
      }
    }
  ],
  dataZoom: [
    {
      type: 'slider',
      show: true,
      xAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 30 // TODO 计算初始距离
    },
    {
      type: 'slider',
      show: true,
      yAxisIndex: [0],
      filterMode: 'none',
      start: 0,
      end: 100
    },
    {
      type: 'inside',
      xAxisIndex: [0],
      moveOnMouseMove: true,
      start: 0,
      end: 100,
    }
  ]
});

const options_invest_human = reactive({
  title: {
    text: '交付部项目人力分布图-top10',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  legend: {
    type: 'scroll',
    orient: 'vertical',
    itemWidth: 5,
    right: 0,
    top: 40,
    bottom: 20,
    textStyle: {
      width: 130, // 设置图例文字区域的宽度
      overflow: 'truncate' // 当文字超出宽度时显示省略号
    }
  },
  toolbox: {
    show: true,
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_HUMAN)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  tooltip: {
    trigger: 'item',
    // formatter: '{b}</br>总投入: {c} ({d}%)'
    formatter: function (params: any) {
      let valueArr = params.data
      return `${valueArr.name}-${valueArr.lob}</br>总投入：${valueArr.value}人天`
    }
  },
  series: [
    {
      name: 'Module Chart',
      type: 'pie',
      radius: [20, 180],
      center: ['40%', '65%'],
      roseType: 'area',
      itemStyle: {
        borderRadius: 8
      },
      data: [],
      label: {
        show: true,
        position: 'outside',
        formatter: function (params: any) {
          let valueArr = params.data
          return `${valueArr.name} - ${valueArr.value}人天`
        }
      },
      zoom: 1.25
    }
  ]
})

const options_invest_human_research = reactive({
  title: {
    text: '研发部项目人力分布图-top10',
    subtext: '',
    left: 0, // 主标题水平居中
    top: 0, // 主标题距离顶部的距离
    textStyle: {
      fontSize: 18, // 主标题字体大小
      fontWeight: 'bold', // 主标题字体粗细
      color: '#333' // 主标题字体颜色
    },
    subtextStyle: {
      fontSize: 12, // 副标题字体大小
      color: '#666' // 副标题字体颜色
    }
  },
  legend: {
    type: 'scroll',
    orient: 'vertical',
    itemWidth: 5,
    right: 0,
    top: 40,
    bottom: 20,
    textStyle: {
      width: 130, // 设置图例文字区域的宽度
      overflow: 'truncate' // 当文字超出宽度时显示省略号
    }
  },
  toolbox: {
    show: true,
    feature: {
      mySetDate: {
        show: true,
        icon: 'path://M2,2 L2,22 L22,22 L22,2 Z M4,4 L4,20 L20,20 L20,4 Z M6,6 L6,10 M10,6 L10,10 M14,6 L14,10 M6,12 L20,12 M6,16 L20,16',
        title: '选择日期',
        onclick: function () {
          setDate(AttendanceOverViewMode.INVEST_HUMAN)
        }
      },
      dataView: {show: true, title: '数据视图', readOnly: false},
      restore: {show: true, title: '刷新'},
      saveAsImage: {show: true, title: '保存图片'}
    }
  },
  tooltip: {
    trigger: 'item',
    // formatter: '{b}</br>总投入: {c} ({d}%)'
    formatter: function (params: any) {
      let valueArr = params.data
      return `${valueArr.name}-${valueArr.lob}</br>总投入：${valueArr.value}人天`
    }
  },
  series: [
    {
      name: 'Module Chart',
      type: 'pie',
      radius: [20, 180],
      center: ['40%', '65%'],
      roseType: 'area',
      itemStyle: {
        borderRadius: 8
      },
      data: [],
      label: {
        show: true,
        position: 'outside',
        formatter: function (params: any) {
          let valueArr = params.data
          return `${valueArr.name} - ${valueArr.value}人天`
        }
      },
      zoom: 1.25
    }
  ]
})


function showLobByYear() {
}

interface DataValue {
  text: string;
  value: () => Date[];
}
// 定义日期范围的元组类型
type DateTuple = [string, string];

// 定义报告数据结构

function setDate(type: AttendanceOverViewMode) {
  mode.value = type
  shortcuts.value = []
  const date = new Date()

  for (let i = date.getMonth(); i >= -1; i--) {
    const dataArr: DataValue = {
      text: '',
      value: () => {
        return []
      },
    }
    if (i == date.getMonth()) {
      dataArr.text = '本月';
      dataArr.value = () => {
        const date = new Date()
        const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
        const end = new Date(date.getFullYear(), date.getMonth(), date.getDate())
        return [start, end]
      }
    } else if (i == -1) {
      dataArr.text = '本年度';
      dataArr.value = () => {
        const date = new Date()
        const start = new Date(date.getFullYear(), 0, 1, 0, 0, 0, 0)
        const end = new Date(date.getFullYear(), date.getMonth(), date.getDate())
        return [start, end]
      }
    } else {
      dataArr.text = `${(new Date()).getFullYear()}年${i + 1}月`;
      dataArr.value = () => {
        const date = new Date()
        const start = new Date(date.getFullYear(), i, 1, 0, 0, 0, 0)
        const end = new Date(date.getFullYear(), (i == date.getMonth()) ? i : (i + 1), (i == date.getMonth()) ? date.getDate() : 0, 0, 0, 0, 0)
        return [start, end]
      }
    }
    shortcuts.value.push(dataArr)
  }
  dialogVisible.value = true

}

function getProjectNums(projects: any) {
  // 定义一个对象来存储每个 divisionStatus 的计数
  const statusCount: { [key: number]: number } = {};

  // 遍历项目数组
  projects.forEach((project: any) => {
    const status = project.divisionStatus as number;
    // 如果 statuslix == 0，增加 status == 1 的计数
    if (project.statuslix === 0) {
      statusCount[1] = (statusCount[1] || 0) + 1;  // 增加 status == 1 的计数
    }

    // 对 status == 1 的排除计数，其它正常计数
    if (status !== 1) {
      if (statusCount[status]) {
        statusCount[status]++;
      } else {
        statusCount[status] = 1;
      }
    }
  });

  for (const option of statusOptions) {
    const status = option.value; // 保持 status 为数字类型
    statusDescriptionCount[option.status] = statusCount[status] || 0;
  }

  // 获取x轴的数组
  options_project_status.xAxis.data = Object.keys(statusDescriptionCount);

  // 获取series.data
  options_project_status.series[0].data = Object.values(statusDescriptionCount);
}

function getProjectNums2(projects: any) {
  // 定义一个对象来存储每个 divisionStatus 的计数
  const statusCount: { [key: number]: number } = {};

  // 遍历项目数组
  projects.forEach((project: any) => {
    const status = project.divisionStatus as number;
    // 如果 statuslix == 0，增加 status == 1 的计数
    if (project.statuslix === 0) {
      statusCount[1] = (statusCount[1] || 0) + 1;  // 增加 status == 1 的计数
    }

    // 对 status == 1 的排除计数，其它正常计数
    if (status !== 1) {
      if (statusCount[status]) {
        statusCount[status]++;
      } else {
        statusCount[status] = 1;
      }
    }
  });

  for (const option of statusOptions) {
    const status = option.value; // 保持 status 为数字类型
    statusDescriptionCountResearch[option.status] = statusCount[status] || 0;
  }

  // 获取x轴的数组
  options_project_status_research.xAxis.data = Object.keys(statusDescriptionCountResearch);

  // 获取series.data
  options_project_status_research.series[0].data = Object.values(statusDescriptionCountResearch);
}

function charts_1_func(clickedData: any) {
  let routerStatus = (statusOptions.find((item) => item.status == clickedData.name))?.value;
  $router.push({
    path: `/home/project`,
    query: {
      lob: props.lobId,
      status: routerStatus,
    }
  })
}

const costList = ref<number[]>([]);
const costList2 = ref<number[]>([]);

const showCost = ref<boolean[]>([false, false, false]);
const showCost2 = ref<boolean[]>([true, true, true]);

const costTypeOptions = ref<string[]>(["idleCost", "nonCustomer", "evaluating"]);

function cancelCost(value: number) {
  showCost.value[value] = true;
  showCost.value = JSON.parse(JSON.stringify(showCost.value));
  getCostInfo()
}

function cancelCost2(value: number) {
  showCost2.value[value] = true;
  showCost2.value = JSON.parse(JSON.stringify(showCost2.value));
  getCostInfo2()
}

function submitCost(value: number) {
  let currentValue = Number(costList.value[value])
  if (currentValue < 0 || currentValue > 100) {
    ElMessage({
      type: 'error',
      message: `请输入正确的数字`
    })
    return
  }
  let templateForm = {
    type: costTypeOptions.value[value],
    recordValue: costList.value[value],
    lobId: props.lobId,
    deptId: '17'
  }
  saveCost(templateForm).then((res) => {
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: `保存成功`
      })
      getCostInfo()
      showCost.value[value] = true;

    }
  })
}

function submitCost2(value: number) {
  let currentValue = Number(costList2.value[value])
  if (currentValue < 0 || currentValue > 100) {
    ElMessage({
      type: 'error',
      message: `请输入正确的数字`
    })
    return
  }
  let templateForm = {
    type: costTypeOptions.value[value],
    recordValue: costList2.value[value],
    lobId: props.lobId,
    deptId: '148390452020776960'
  }
  saveCost(templateForm).then((res) => {
    if (res.code == 200) {
      ElMessage({
        type: 'success',
        message: `保存成功`
      })
      getCostInfo2()
      showCost2.value[value] = true;

    }
  })
}

function getCostInfo() {
  for (let i = 0; i < costTypeOptions.value.length; i++) {
    let tempSearchData = {type: costTypeOptions.value[i], lobId: props.lobId, deptId: '17',dates: [startDate.value, lastSaturday.value]}
    // getCost(tempSearchData).then((res) => {
    //   if (res.code == 200) {
    //     if (res.cost != null) {
    //       costList.value[i] = res.cost.recordValue
    //       showCost.value[i] = true
    //     } else {
    //       costList.value[i] = 0
    //       showCost.value[i] = true
    //     }
    //   }
    // })

    console.log(project_contractstatus_view.value,project_contractstatus_view_research.value,'litt')
    // console.log("================" + (project_contractstatus_view_research.value[0].totalWorkLoad - project_contractstatus_view_research.value[0].currentWorkLoad - (project_contractstatus_view_research.value[0].totalInvest ?? 0)))
    // console.log("================" + (project_contractstatus_view_research.value[1].totalWorkLoad - project_contractstatus_view_research.value[1].currentWorkLoad - (project_contractstatus_view_research.value[1].totalInvest ?? 0)))
    // console.log("================" + (project_contractstatus_view_research.value[2].totalWorkLoad - project_contractstatus_view_research.value[2].currentWorkLoad - (project_contractstatus_view_research.value[2].totalInvest ?? 0)))

    getRealCost(tempSearchData).then((res)=>{
      console.log(res)
      if (res.code == 200) {
        if (res.cost.totalCost != 0) {
          costList.value[i] = parseFloat((res.cost.currentCost/res.cost.totalCost)*100).toFixed(2)
          console.log(costList.value[i],'ef')
          showCost.value[i] = true
        } else {
          costList.value[i] = 0
          showCost.value[i] = true
        }
      }
    })
  }
}

function getCostInfo2() {
  for (let i = 0; i < costTypeOptions.value.length; i++) {
    let tempSearchData = {type: costTypeOptions.value[i], lobId: props.lobId, deptId: '148390452020776960',dates: [startDate.value, lastSaturday.value]}
    // getCost(tempSearchData).then((res) => {
    //   if (res.code == 200) {
    //     if (res.cost != null) {
    //       costList2.value[i] = res.cost.recordValue
    //       showCost2.value[i] = true
    //     } else {
    //       costList2.value[i] = 0
    //       showCost2.value[i] = true
    //     }
    //   }
    // })
    getRealCost(tempSearchData).then((res)=>{
      console.log(res)
      if (res.code == 200) {
        if (res.cost.totalCost != 0) {
          costList2.value[i] = parseFloat((res.cost.currentCost/res.cost.totalCost)*100).toFixed(2)
          showCost2.value[i] = true

        }  else {
          costList2.value[i] = 0
          showCost2.value[i] = true
        }
      }
    })
  }
}

function hideDialog() {
  if (mode.value) {
    getData()
  }
  dialogVisible.value = false
}


function searchDate() {

  startDate.value=`${date.value[0].getFullYear()}-${(date.value[0].getMonth() + 1).toString().padStart(2, '0')}-${date.value[0].getDate().toString().padStart(2, '0')}`
  lastSaturday.value=`${date.value[1].getFullYear()}-${(date.value[1].getMonth() + 1).toString().padStart(2, '0')}-${date.value[1].getDate().toString().padStart(2, '0')}`

  initData()
  getCostInfo()
  getCostInfo2()

}


function getData() {
  let endTime_lob = new Date(date_lob.value[1]);
  endTime_lob.setHours(23, 59, 59, 999);

  getCostInfo();
  getCostInfo2();
  countProjectInvest({lobId: props.lobId, dates: date_lob.value, deptId: 17}).then(res => {
    if (res.code === 200) {
      options_invest_human.title.subtext = `${CommonUtil.formatDate(date_lob.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_lob.value[1], '/').slice(0, -8)}`
      const topNine = res.list.slice(0, 10); // 获取前九个记录
      const remaining = res.list.slice(10); // 获取剩余的记录

      // 计算剩余记录的 invest 总和
      const remainingInvestSum = remaining.reduce((sum: any, item: any) => {
        return sum + (item.invest || 0);
      }, 0);

      // 生成前九个记录的转换数据
      const topNineData = topNine.map((item: any) => ({
        value: item.invest || 0,
        name: item.projectName,
        lob: item.lob?.lobName || "N/A"
      }));

      // 生成"其他"项
      const otherItem = {
        value: remainingInvestSum,
        name: "其他",
        lob: "其他"
      };

      options_invest_human.series[0].data = [...topNineData, otherItem];
    }
  })

  countProjectInvest({lobId: props.lobId, dates: date_lob.value, deptId: 148390452020776960}).then(res => {
    if (res.code === 200) {
      options_invest_human_research.title.subtext = `${CommonUtil.formatDate(date_lob.value[0], '/').slice(0, -8)} - ${CommonUtil.formatDate(date_lob.value[1], '/').slice(0, -8)}`

      const topNine = res.list.slice(0, 10); // 获取前九个记录
      const remaining = res.list.slice(10); // 获取剩余的记录

      // 计算剩余记录的 invest 总和
      const remainingInvestSum = remaining.reduce((sum: any, item: any) => {
        return sum + (item.invest || 0);
      }, 0);

      // 生成前九个记录的转换数据
      const topNineData = topNine.map((item: any) => ({
        value: item.invest || 0,
        name: item.projectName,
        lob: item.lob?.lobName || "N/A"
      }));

      // 生成"其他"项
      const otherItem = {
        value: remainingInvestSum,
        name: "其他",
        lob: "其他"
      };

      options_invest_human_research.series[0].data = [...topNineData, otherItem];
    }
  })

  getThree()
}

const queryOptions: string[] = ["BUSINESS", "NON-BUSINESS", "POC"]

// function getLastWeekDateRange(): DateTuple {
//   const now = new Date();
//   const dayOfWeek = now.getDay();
//
//   // 计算到上周一的偏移天数
//   const daysToLastMonday = dayOfWeek === 0 ? 6 : (dayOfWeek - 1) + 7;
//
//   // 创建上周一和上周日的日期对象
//   const lastMonday = new Date(now);
//   lastMonday.setDate(now.getDate() - daysToLastMonday);
//
//   const lastSunday = new Date(lastMonday);
//   lastSunday.setDate(lastMonday.getDate() + 6);
//
//   // 格式化为 YYYY-MM-DD
//   const format = (d: Date) => `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
//
//   return [format(lastMonday), format(lastSunday)];
// }
dates.value=getLastWeekDateRange()
function getThree() {
  for (let i = 0; i < queryOptions.length; i++) {
    let currentLob: string | null = props.lobId;
    let templateForm = {
      commercialProjectType: queryOptions[i],
      lobId: currentLob,
      deptId: "17",
      dates:dates.value

    }
    let templateForm2 = {
      commercialProjectType: queryOptions[i],
      lobId: currentLob,
      deptId: "148390452020776960",
      dates:dates.value
    }

    getLastWeekInvestView(templateForm).then((res) => {
      project_contractstatus_view.value = res.list;
      console.log('API响应:', res);
      console.log('littt')

    })
    getLastWeekInvestView(templateForm2).then((res) => {
      project_contractstatus_view_research.value = res.list;
      console.log('API响应:', res);
      console.log('litttt')
    })
  }
}

function round(num: number): number {
  return Math.round(num);
}


function getDivisionByDivisionId(divisionId: string) {
  return form.find((item: any) => item.divisionId === divisionId)
}

// 提取字符串中等号后的数值的绝对值
function extractValue(riskValue: string): number {
  // 正则提取等号后的数值，并计算其绝对值
  const match = riskValue.match(/=(\-?\d+)/);  // 匹配 "=" 后面的数字，可能是负数
  if (match && match[1]) {
    return Number(match[1]);  // 转为数值，不计算绝对值
  }
  return 0;  // 如果无法匹配，则返回0
}

function generateDate() {
  // 清空原有数据，防止重复添加
  options2_example_1.series[0].data = [];
  options2_example_1.series[1].data = [];

  options2_example_2.series[0].data = [];
  options2_example_2.series[1].data = [];

  options2_example_3.series[0].data = [];
  options2_example_3.series[1].data = [];

  options2_example_4.series[0].data = [];
  options2_example_4.series[1].data = [];

  riskForm.forEach((item: any) => {
    if (item.risk == 0) {
      const itemData = [
        item.projectName,           // 项目名称
        riskLevels.value[item.riskLevel] || '未知',
        // value,
        item.riskValue,
        item.divisionId,
        item.isIdentified,
        item.relId,
        item.brief
      ];

      if (item.isIdentified === 0) {
        // 未识别的项目，放到 series[0].data 中
        options2_example_1.series[0].data.push(itemData);
      } else {
        // 已识别的项目，放到 series[1].data 中
        options2_example_1.series[1].data.push(itemData);
      }

      // 排序：按照 item.riskValue 中等号后的数值的绝对值进行排序
      options2_example_1.series[0].data.sort((a, b) => {
        const aValue = extractValue(a[2]);  // 提取a[2]中的数值
        const bValue = extractValue(b[2]);  // 提取b[2]中的数值
        return bValue - aValue;  // 按照绝对值降序排序
      });

      options2_example_1.series[1].data.sort((a, b) => {
        const aValue = extractValue(a[2]);  // 提取a[2]中的数值
        const bValue = extractValue(b[2]);  // 提取b[2]中的数值
        return bValue - aValue;  // 按照绝对值降序排序
      });

      const projectCount = options2_example_1.series[0].data.length + options2_example_1.series[1].data.length;
      if (projectCount <= 5) {
        options2_example_1.dataZoom[0].end = 200;
      } else {
        options2_example_1.dataZoom[0].end = Math.floor(430 / projectCount);
      }
    }


    if (item.risk == 1) {

      let projectStatus = getDivisionByDivisionId(item.divisionId).divisionStatus
      const itemData = [
        item.projectName,           // 项目名称
        riskLevels.value[item.riskLevel] || '未知',
        // value,
        item.riskValue,
        item.divisionId,
        item.isIdentified,
        item.relId,
        item.brief,
        projectStatus
      ];

      if (item.isIdentified === 0) {
        // 未识别的项目，放到 series[0].data 中
        let currentRiskValue = Number(itemData[2])
        if ((![2, 5, 9, 8, -1].includes(projectStatus)) && currentRiskValue > 7) {
          itemData[1] = '正常'
        }
        options2_example_2.series[0].data.push(itemData);
      } else {
        // 已识别的项目，放到 series[1].data 中
        options2_example_2.series[1].data.push(itemData);
      }

      options2_example_2.series[0].data.sort((a, b) => b[2] - a[2]);
      options2_example_2.series[1].data.sort((a, b) => b[2] - a[2]);

      const projectCount = options2_example_2.series[0].data.length + options2_example_2.series[1].data.length;
      if (projectCount <= 5) {
        options2_example_2.dataZoom[0].end = 200;
      } else {
        options2_example_2.dataZoom[0].end = Math.floor(430 / projectCount);
      }
    }

    if (item.risk == 2) {
      let project = getDivisionByDivisionId(item.divisionId)

      const itemData = [
        item.projectName,           // 项目名称
        riskLevels.value[item.riskLevel] || '未知',
        // value,
        item.riskValue,
        item.divisionId,
        item.isIdentified,
        item.relId,
        item.brief,
        project.divisionStatus,
        project.delivery,

      ];

      if (item.isIdentified === 0) {
        // 未识别的项目，放到 series[0].data 中
        options2_example_3.series[0].data.push(itemData);
      } else {
        // 已识别的项目，放到 series[1].data 中
        options2_example_3.series[1].data.push(itemData);
      }

      options2_example_3.series[0].data.sort((a, b) => b[2] - a[2]);
      options2_example_3.series[1].data.sort((a, b) => b[2] - a[2]);

      const projectCount = options2_example_3.series[0].data.length + options2_example_3.series[1].data.length;
      if (projectCount <= 5) {
        options2_example_3.dataZoom[0].end = 200;
      } else {
        options2_example_3.dataZoom[0].end = Math.floor(430 / projectCount);
      }
    }

  });
}

// 辅助函数：根据 divisionId 和风险类型 type 获取 level
function getRiskLevelForDivision(divisionInfo: any, riskType: string) {
  let funRes: {
    value: any;
    level: number;
  } = {
    value: -1,
    level: 0
  }
  switch (riskType) {
    case 'INVEST_PLAN':
      const investPlan = divisionInfo.invest_plan;
      let cost: number = 0;
      let gapValue: number = 0;
      if (divisionInfo.currentWorkLoad && divisionInfo.totalWorkLoad) {
        cost = Math.round((divisionInfo.currentWorkLoad / divisionInfo.totalWorkLoad) * 100) / 100;
        gapValue = parseFloat((cost - Math.round(divisionInfo.delivery) / 100).toFixed(2));
        funRes.value = `${Math.round(cost * 100)}-${Math.round(divisionInfo.delivery)}=${(Math.round(gapValue * 100) / 100) * 100}`;
      } else {
        funRes.value = '信息不足'; // 或者其他默认值或提示
      }
      gapValue = Math.abs(gapValue)
      if (gapValue < 0.2) {
        funRes.level = 0;  // invest_plan < 0.5 时风险等级为 0
      } else if (gapValue >= 0.2 && gapValue < 0.35) {
        funRes.level = 1;  // 0.5 <= invest_plan < 0.65 时风险等级为 1
      } else if (gapValue >= 0.35 && gapValue < 0.5) {
        funRes.level = 2;  // 0.65 <= invest_plan < 0.8 时风险等级为 2
      } else if (gapValue >= 0.5) {
        funRes.level = 3;  // invest_plan >= 0.8 时风险等级为 3
      }
      return funRes;

    case 'DEADTIME':
      // 处理 DEADTIME 的风险等级
      const deadDays = divisionInfo.deadDays;
      funRes.value = deadDays;
      if (deadDays >= 0 && deadDays <= 7) {
        funRes.level = 0;  // 3 <= deadDays < 7
      } else if (deadDays > 7 && deadDays <= 10) {
        funRes.level = 1;  // 7 <= deadDays < 14
      } else if (deadDays > 10 && deadDays <= 14) {
        funRes.level = 2;  // deadDays >= 14
      } else if (deadDays > 14) {
        funRes.level = 3;
      }
      return funRes;

      /**
       * 根据交付进度来计算风险等级
       */
    case 'NRE':
      funRes.value = divisionInfo.nre;
      // 处理 NRE 的风险等级
      const customerName = divisionInfo.customerName;
      const divisionStatus = divisionInfo.divisionStatus;
      const currentWorkLoad = divisionInfo.currentWorkLoad;
      const currentDelivery = divisionInfo.delivery; // 交付进度
      if (customerName === '内部研发') {
        funRes.level = 0;  // '内部研发' 客户名的情况下风险等级为 0
      } else if (divisionStatus == 7) {
        // divisionStatus 大于 4 时，根据 currentWorkLoad 判断风险等级
        if (currentDelivery >= 50) {
          if (divisionInfo.nre > 90) {
            funRes.level = 0;
          } else if (divisionInfo.nre >= 80 && divisionInfo.nre < 90) {
            funRes.level = 1;
          } else if (divisionInfo.nre >= 70 && divisionInfo.nre < 80) {
            funRes.level = 2;  // 70 <= currentWorkLoad < 90
          } else if (divisionInfo.nre < 70) {
            funRes.level = 3;  // currentWorkLoad >= 90
          } else {
            funRes.level = 3;
          }
        } else {
          funRes.level = 0;
        }
      } else {
        funRes.level = 0;
      }
      return funRes;  // 如果没有满足的条件，则返回 '未知'

    case 'SIGN_RISK':
      funRes.value = divisionInfo.exposure;
      funRes.level = divisionInfo.exposure;
      return funRes;
  }
}

// 将原来的 cityToProvinceMap 反转为 { cityName: provinceName }
// 使用 reduce 方法创建一个更加优化的映射
const optimizedCityToProvinceMap: { [city: string]: string } = prov_city.reduce((map, {provName, cityName}) => {
  map[cityName] = provName;  // 通过城市名查找省份
  return map;
}, {} as { [city: string]: string });

const optimizedProvinceToCoordinateMap = provinceToCoordinateMap.reduce((map, {provName, cp}) => {
  map[provName] = cp;
  return map;
}, {} as { [province: string]: number[] });

async function getMyData() {
  // 重置templateForm
  templateForm.value.extra = [];

  // 只有当lobId不为'-1'时才添加lobId过滤条件
  if (props.lobId !== '-1') {
    templateForm.value.extra.push({
      type: "equal",
      field: "lobId",
      value: props.lobId,
    } as never);
  }

  // 添加未归档项目过滤
  templateForm.value.extra.push({
    type: "isnull",
    field: "archive",
    value: '',
  } as never);

  try {
    const res = await getSampleProject({deptId: '17', ...templateForm.value});
    const res2 = await getSampleProject({deptId: '148390452020776960', ...templateForm.value});
    if (res.code === 200) {
      getProjectNums(res.list);
    }
    if (res2.code === 200) {
      getProjectNums2(res2.list);
    }
  } catch (error) {
    console.error('获取项目数据失败:', error);
    ElMessage.error('获取项目数据失败');
  }
}

// 添加lobId的watch监听
watch(() => props.lobId, (newVal) => {
  console.log("lobId的watch监听被触发")
  getMyData();
}, {immediate: true});

onMounted(() => {
  console.log('第一个onMounted改week的')
  const date = new Date()

  const week_start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() - 6)
  const week_end = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay())
  date_lob.value = [week_start, week_end]



  getLastWeekDates();

  getData();



  if (props.lobId === '-1') {
    // 获取总项目数的逻辑
    // 可以调用相应的 API
  }
})

const totalInvest = ref(0);
const totalInvestResearch = ref(0);
const specialInvest = ref(0);
const specialInvestResearch = ref(0);
const divisionStatusInvest = ref(0);
const divisionStatusInvestResearch = ref(0);


// 饼图配置
const pieChartOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          console.log('totalInvest.value:', totalInvest.value, 'specialInvest.value:', specialInvest.value)
          const percentage = totalInvest.value ?
              ((specialInvest.value / totalInvest.value) * 100).toFixed(1) :
              '0.0'
          return `${percentage}%\n空闲投入占比`
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: specialInvest.value,
          name: '空闲投入（人天）',
          itemStyle: {color: '#409EFF'}
        },
        {
          value: totalInvest.value - specialInvest.value,
          name: '常规投入（人天）',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
}))

const pieChartOptionResearch = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const percentage = totalInvestResearch.value ?
              ((specialInvestResearch.value / totalInvestResearch.value) * 100).toFixed(1) :
              '0.0'
          return `${percentage}%\n空闲投入占比`
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: specialInvestResearch.value,
          name: '空闲投入（人天）',
          itemStyle: {color: '#409EFF'}
        },
        {
          value: totalInvestResearch.value - specialInvestResearch.value,
          name: '常规投入（人天）',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
}))

const nonContractCount = ref<number>(0);
const nonContractCountResearch = ref<number>(0);

// 新增饼图配置
const nonContractPieOption = reactive({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      name: '非商业项目人员占比',
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const percentage = totalInvest.value ?
              ((nonContractCount.value / totalInvest.value) * 100).toFixed(1) :
              '0.0';
          return `${percentage}%\n非商业\n项目投入占比`;
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: Number(nonContractCount.value),
          name: '非商业项目投入',
          itemStyle: {color: '#409EFF'}
        },
        {
          value: Number(totalInvest.value - nonContractCount.value),
          name: '其他投入',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
});
const nonContractPieOptionResearch = reactive({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      name: '非商业项目人员占比',
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const percentage = totalInvestResearch.value ?
              ((nonContractCountResearch.value / totalInvestResearch.value) * 100).toFixed(1) :
              '0.0';
          return `${percentage}%\n非商业\n项目投入占比`;
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: Number(nonContractCountResearch.value),
          name: '非商业项目投入',
          itemStyle: {color: '#409EFF'}
        },
        {
          value: Number(totalInvestResearch.value - nonContractCountResearch.value),
          name: '其他投入',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
});

// 添加数据监听以更新饼图
watch([totalInvest, nonContractCount], () => {
  nonContractPieOption.series[0].data = [
    {
      value: Number(nonContractCount.value),
      name: '非商业项目投入',
      itemStyle: {color: '#409EFF'}
    },
    {
      value: Number(totalInvest.value - nonContractCount.value),
      name: '其他投入',
      itemStyle: {color: '#E4E7ED'}
    }
  ];
}, {deep: true});
watch([totalInvestResearch, nonContractCountResearch], () => {
  nonContractPieOptionResearch.series[0].data = [
    {
      value: Number(nonContractCountResearch.value),
      name: '非商业项目投入',
      itemStyle: {color: '#409EFF'}
    },
    {
      value: Number(totalInvestResearch.value - nonContractCountResearch.value),
      name: '其他投入',
      itemStyle: {color: '#E4E7ED'}
    }
  ];
}, {deep: true});

// 2. 修改现有的数据获取方法，添加非合同项目数据的处理
const initData = async () => {
  try {

    const res = await overviewUserInvest({lobId: props.lobId, deptId: '17',dates: [startDate.value, lastSaturday.value]});
    const res2 = await overviewUserInvest({lobId: props.lobId, deptId: '148390452020776960',dates: [startDate.value, lastSaturday.value]});

    if (res.code === 200 && res.overview) {
      totalInvest.value = res.overview.totalInvest;
      specialInvest.value = res.overview.freeInvest;
      nonContractCount.value = res.overview.contractStatusInvest;
      divisionStatusInvest.value = res.overview.divisionStatusInvest;
    }

    if (res2.code === 200 && res2.overview) {
      totalInvestResearch.value = res2.overview.totalInvest;
      specialInvestResearch.value = res2.overview.freeInvest;
      nonContractCountResearch.value = res2.overview.contractStatusInvest;
      divisionStatusInvestResearch.value = res2.overview.divisionStatusInvest;
    }

    // await getLastWorkDayData();
    // await getLastWorkDayData2();
  } catch (err) {
    console.error(err);
  }
};

// 添加获取上周工作日数据的方法
const getLastWorkDayData = async () => {
  try {
    const res = await overviewLastWorkDayAttendance({lobId: props.lobId, deptId: 17});
    if (res.code === 200) {
      totalInvest.value = res.overview || 0;
      console.log("res.overview:", res.overview);
    }
  } catch (error) {
    console.error('获取上周工作日数据失败:', error);
    ElMessage.error('获取数据失败');
  }
};

// 添加获取上周工作日数据的方法
const getLastWorkDayData2 = async () => {
  try {
    const res = await overviewLastWorkDayAttendance({lobId: props.lobId, deptId: 148390452020776960});
    if (res.code === 200) {
      totalInvestResearch.value = res.overview || 0;
      console.log("res.overview:", res.overview);
    }
  } catch (error) {
    console.error('获取上周工作日数据失败:', error);
    ElMessage.error('获取数据失败');
  }
};

// watch 监听
watch(() => props.lobId, (newVal) => {
  console.log('lobId changed:', newVal);
  initData();
  //getLastWeekDates();
  getData();
});

// 修改 onMounted
onMounted(() => {
  console.log('第二个onMounted')
  const date = new Date();
  const week_start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() - 6);
  const week_end = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay());
  date_lob.value = [week_start, week_end];

  getData();
  initData();
  getLastWeekDates();

  listLob().then((res) => {
    if (res.code == 200) {
      lobDataList.value = res.list;
      if (props.lobId != '-2') {
        getMyData()
      }
    }
  })
  getMyData();
});

// 新增的响应式变量
const costRatioDialogVisible = ref(false);
const activeTab = ref('idle');
const idleTableData = ref<any[]>([]);
const nonCommercialTableData = ref<any[]>([]);
const divisionStatusTableData = ref<any[]>([]);

let deptId = '17';
// 显示合并的对话框
const showCombinedDialog = async (id: string) => {
  deptId = id;
  confirmDialogVisible.value = true; // 显示确认弹窗而不是直接下载
};

// 添加确认下载函数
const confirmDownload = async () => {
  try {
    confirmDialogVisible.value = false; // 关闭确认弹窗
    const lobIdNum = props.lobId === '-1' ? -1 : String(props.lobId);
    const lobId = props.lobId; // 直接使用string类型的lobId\
    idleTableData.value = (await exportInvestByProject('FREE', lobId, deptId, [startDate.value, lastSaturday.value])).list
    nonCommercialTableData.value = (await exportInvestByProject('NON COMMERCIAL', lobId, deptId, [startDate.value, lastSaturday.value])).list
    divisionStatusTableData.value = (await exportInvestByProject('EVALUATION', lobId, deptId, [startDate.value, lastSaturday.value])).list

    handleExport();
  } catch (error) {
    console.error('获取数据失败:', error);
    ElMessage.error('获取数据失败');
  }
};

// 修改导出函数
const handleExport = () => {
  try {
    if (idleTableData.value.length === 0 &&
        nonCommercialTableData.value.length === 0 &&
        divisionStatusTableData.value.length === 0) {
      ElMessage.warning('没有可导出的数据');
      return;
    }

    const TABLE_HEADER = [['类型', '工号', '姓名', '项目', '投入工时(人天)', '总计工时(人天)']];
    const fileName = `成本占比详情_${new Date().toLocaleDateString().replace(/\//g, '-')}`;

    // 准备三个sheet的数据
    const sheets = [
      {
        sheet: '空闲',
        ...buildTable_Project_Cost_Ratio(TABLE_HEADER, idleTableData.value.map(item => ({
          title: '空闲',
          ...item
        }))),
        headerWidth: TABLE_HEADER[0].length,
        headerColor: [{
          color: "D3D3D3",
          scope: [[0, 0], [0, 5]]
        }]
      },
      {
        sheet: '非商业项目',
        ...buildTable_Project_Cost_Ratio(TABLE_HEADER, nonCommercialTableData.value.map(item => ({
          title: '非商业项目',
          ...item
        }))),
        headerWidth: TABLE_HEADER[0].length,
        headerColor: [{
          color: "D3D3D3",
          scope: [[0, 0], [0, 5]]
        }]
      },
      {
        sheet: '评估项目',
        ...buildTable_Project_Cost_Ratio(TABLE_HEADER, divisionStatusTableData.value.map(item => ({
          title: '评估项目',
          ...item,
        }))),
        headerWidth: TABLE_HEADER[0].length,
        headerColor: [{
          color: "D3D3D3",
          scope: [[0, 0], [0, 5]]
        }]
      }
    ]

    exportExcel(fileName, sheets);
    ElMessage.success('导出成功');
  } catch (error) {
    console.error('导出错误:', error);
    ElMessage.error('导出失败');
  }
};

// 修改对话框模板

const evaluationPieOption = reactive({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      name: '评估中项目占比',
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const percentage = totalInvest.value ?
              ((divisionStatusInvest.value / totalInvest.value) * 100).toFixed(1) :
              '0.0';
          return `${percentage}%\n评估项目投入占比`; // 修改标签文本
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: divisionStatusInvest.value,
          name: '评估中项目', // 修改名称
          itemStyle: {color: '#409EFF'}
        },
        {
          value: totalInvest.value - divisionStatusInvest.value,
          name: '其他投入',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
});

const evaluationPieOptionResearch = reactive({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c} ({d}%)'
  },
  legend: {
    show: false
  },
  series: [
    {
      name: '评估中项目占比',
      type: 'pie',
      radius: ['60%', '80%'],
      avoidLabelOverlap: false,
      label: {
        show: true,
        position: 'center',
        formatter: () => {
          const percentage = totalInvestResearch.value ?
              ((divisionStatusInvestResearch.value / totalInvestResearch.value) * 100).toFixed(1) :
              '0.0';
          return `${percentage}%\n评估项目投入占比`; // 修改标签文本
        },
        fontSize: 16,
        lineHeight: 20
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      data: [
        {
          value: divisionStatusInvestResearch.value,
          name: '评估中项目', // 修改名称
          itemStyle: {color: '#409EFF'}
        },
        {
          value: totalInvest.value - divisionStatusInvestResearch.value,
          name: '其他投入',
          itemStyle: {color: '#E4E7ED'}
        }
      ]
    }
  ]
});

// 确保在数据更新时更新饼图数据
watch([totalInvest, divisionStatusInvest], () => {
  evaluationPieOption.series[0].data = [
    {
      value: divisionStatusInvest.value,
      name: '评估中项目',
      itemStyle: {color: '#409EFF'}
    },
    {
      value: totalInvest.value - divisionStatusInvest.value,
      name: '其他投入',
      itemStyle: {color: '#E4E7ED'}
    }
  ];
}, {deep: true});
watch([totalInvestResearch, divisionStatusInvestResearch], () => {
  evaluationPieOptionResearch.series[0].data = [
    {
      value: divisionStatusInvestResearch.value,
      name: '评估中项目',
      itemStyle: {color: '#409EFF'}
    },
    {
      value: totalInvestResearch.value - divisionStatusInvestResearch.value,
      name: '其他投入',
      itemStyle: {color: '#E4E7ED'}
    }
  ];
}, {deep: true});

// 添加确认弹窗的响应式变量
const confirmDialogVisible = ref(false);

</script>

<style scoped lang="scss">

.container-project {
  //min-height: 85%;
  width: 100%;
  height: 100%;
  background-color: rgba(247, 247, 247, 0.32);

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    //padding: 20px;
    display: flex;
    flex-direction: column;
    //background-color: #ffffff;

    /* 父容器，用于包含 ECharts 和弹窗 */
    .chart-container {
      position: relative; /* 确保内部绝对定位的元素（弹窗）能够相对该容器定位 */
      width: 100%; /* 使容器宽度填充父容器 */
      height: 530px; /* 确保容器高度合适 */
      margin-top: 30px;
    }

    /* 弹窗的样式 */
    .tooltip-popup {
      position: absolute; /* 绝对定位，使其浮动在容器内 */
      top: 50px; /* 距离容器顶部 10px */
      width: 200px;
      right: 10px; /* 距离容器右侧 10px */
      background-color: rgba(255, 255, 255, 0.8); /* 弹窗背景色，带透明度 */
      padding: 10px; /* 弹窗内边距 */
      border-radius: 6px; /* 边框圆角 */
      box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2); /* 阴影效果，使弹窗突出 */
      z-index: 2000; /* 确保弹窗在最上层 */
      max-width: 200px; /* 最大宽度限制 */
      display: flex;
      flex-direction: column; /* 弹窗内容垂直排列 */
      justify-content: center;
      align-items: flex-start;
    }

    /* 弹窗内容样式 */
    .tooltip-content {
      font-size: 14px; /* 字体大小 */
      color: #333; /* 字体颜色 */
      margin-bottom: 10px; /* 内容与按钮之间的间距 */
    }
  }
}

.overview-card {
  margin-bottom: 20px;
  //margin-top: 20px; // 添加这行来增加顶部边距

  .card-header {
    display: flex;
    align-items: center;
    font-weight: bold;
  }

  .card-content {
    .info-item {
      margin: 8px 0;
      display: flex;
      align-items: center;

      span:first-child {
        color: #606266;
        margin-right: 8px;
      }

      span:last-child {
        color: #409EFF;
        font-weight: bold;
        font-size: 16px;
      }
    }
  }
}

.type-selector {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
}

.card-content {
  width: 100%;
}

.chart-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.info-section {
  flex: 1;
  padding: 20px;
}

.info-group {
  margin-bottom: 20px;
}

.info-title {
  font-weight: bold;
  margin-bottom: 10px;
  color: #606266;
}

.info-item {
  margin: 8px 0;
  color: #606266;

  span:first-child {
    color: #606266;
    margin-right: 8px;
    font-size: 16px;
  }

  span:last-child {
    color: #409EFF;
    font-weight: bold;
    font-size: 16px;
  }
}

.charts-container {
  display: flex;
  gap: 20px;
  padding-right: 20px;
}

.pie-chart {
  flex-shrink: 0;
}

.overview-cards {
  margin: 0 auto;
  width: 100%;
}

.card-content {
  width: 100%;
}

.chart-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.info-section {
  flex: 1;
  padding: 20px;
}

.pie-chart {
  flex-shrink: 0;
}

.card-header {
  padding: 10px;
}

.dialog-toolbar {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}

.chart-container {
  width: 100%;
  height: 400px; // 确保有足够的高度
}

.chart-info {
  display: flex;
  flex-direction: column; // 改为纵向排列
  width: 100%;
}

.info-section {
  width: 100%;
  padding: 10px 20px; // 调整padding
}

.charts-container {
  display: flex;
  flex-direction: column; // 改为纵向排列
  gap: 10px;
  padding: 0 20px;
}

.pie-chart {
  width: 100%;
  height: 300px; // 调整饼图高度
  display: flex;
  justify-content: center;
}

.cost-input-section {
  padding: 20px;
  margin-bottom: 20px;
}

.cost-card {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    span {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }

  .card-body {
    padding: 10px 0;
  }

  .cost-display {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 80px;

    .cost-value {
      font-size: 28px;
      font-weight: bold;
      color: #409EFF;
    }
  }

  .cost-input {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;

    .button-group {
      display: flex;
      gap: 10px;
    }
  }
}

::v-deep(.el-card__body) {
  width: 100%;
}

// 添加悬停效果
.el-card.cost-card {
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

// 确保输入框内的百分号对齐
:deep(.el-input-number) {
  .el-input__suffix {
    color: #606266;
    font-size: 14px;
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
