<template>
  <el-col id="container-project" class="container-project">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }">
          主页
        </el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/tmp' }">
          <div style="font-weight: bolder; color: #41b883">运营项目管理</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <div class="content">
      <!-- 搜索筛选 -->
      <el-form
          :inline="true"
          style="display: flex; align-items: start; flex-direction: row;justify-content: space-between;"
          @submit.native.prevent
      >
        <el-row>
          <el-button
              type="primary"
              plain
              :class="{'group-button': true, 'active': selectedLob === undefined }"
              style="border: none;margin-right: 18px;margin-top: 10px"
              @click="handleDataLob()"
          >全部
          </el-button>
          <el-row style="align-items: center">
            <el-form-item style="flex-shrink: 0;">
              <div style="display: flex; overflow-x: hidden; white-space: nowrap; padding: 5px 0; width: 700px;"
                   @wheel.prevent="handleWheel">
                <div style="display: inline;" v-for="(item,index) in lobOptions">

                  <el-form-item>
                    <el-button
                        type="primary"
                        plain
                        :class="{'group-button': true, 'active': selectedLob === item.lobId }"
                        style="border: none; min-width: 50px; padding: 0 10px;"
                        @click="handleDataLob(item.lobId)"
                    > {{ item.lobName }}
                    </el-button>
                  </el-form-item>
                </div>
              </div>
            </el-form-item>
          </el-row>
        </el-row>

        <el-row style="justify-content: center; align-items: center;">
          <el-input
              v-model="searchName"
              placeholder="输入项目名/项目经理"
              clearable
              style="width: 260px; margin-right: 5px; max-width: 35%"
              @clear="clearSearch"
              @keyup.enter="getData()"
          ></el-input>
          <el-button
              type="primary"
              icon="Search"
              @click="getData()"
          >
          </el-button>
          <el-button
              type="primary"
              icon="Plus"
              @click="toAdd"
              style="width: 20%;"
          >新建项目
          </el-button>

          <el-row style="margin-left: 5px;">
            <!--            <el-upload-->

            <!--            >-->
            <el-button type="primary" @click="openDialog()">
              <el-image :src="assets.ic_import" style="width: 14px">
              </el-image>
              导入文件
            </el-button>
            <el-dialog
                class="upload-dialog"
                title="运管项目数据导入"
                v-model="dialogShow"
                @close="closeDialog()"
                style="width: 30%"
            >
              <div>
                <el-form
                    style=" margin-top: 30px;
            display: flex;
            flex-direction: column;
            align-items: center; "
                >
                  <el-form-item>
                    <el-text>请使用运管项目导入模版</el-text>
                  </el-form-item>
                  <el-form-item>
                    <el-button @click="exportTemplate()">导出模版</el-button>
                  </el-form-item>
                  <el-form-item>
                    <el-upload
                        class="upload-demo"
                        ref="uploadRef"
                        :auto-upload="false"
                        :show-file-list="false"
                        :on-change="handleChanges"
                        :on-exceed="handleExceed"
                        :on-remove="handleRemove"
                        :limit="1"
                        accept=".xlsx,.xls,.csv"
                        style="display: inline-block; width: 20%;"
                    >
                      <el-button>上传</el-button>
                    </el-upload>
                  </el-form-item>
                </el-form>
              </div>
            </el-dialog>

          </el-row>
        </el-row>
      </el-form>
      <!--列表-->
      <el-table
          :data="transformedData"
          fit
          v-loading="loading"
          :border=true
          size="small"
          element-loading-text="拼命加载中"
          table-layout="fixed"
          style="width: 100%; flex: 1;margin-top: 20px"
          :stripe=true
          :header-cell-style="{backgroundColor: '#fff', color: '#000000', fontSize: '12px', fontWeight: 'bolder'}"
          :scrollbar-always-on="true" :cell-border="true"
      >

        <el-table-column
            label="项目编号"
            align="center"
            min-width="180"
            prop="tmpSerial"
        ></el-table-column>

        <el-table-column
            label="项目名称"
            align="center"
            min-width="180"
            prop="tmpName"
        >
        </el-table-column>

        <el-table-column
            label="业务领域"
            align="center"
            min-width="180"
            prop="lob.lobName"
        ></el-table-column>

        <el-table-column
            label="业务销售负责人"
            align="center"
            min-width="150"
            prop="sale.realName"
        ></el-table-column>

        <el-table-column
            label="客户名称"
            align="center"
            min-width="150"
            prop="customer.customerName"
        ></el-table-column>

        <el-table-column
            label="项目类型"
            align="center"
            min-width="180"
            prop="projectType.projectTypeName"
        ></el-table-column>


        <el-table-column
            label="项目经理"
            align="center"
            min-width="150"
            prop="projectManager.realName"
        ></el-table-column>

        <el-table-column
            label="开始日期"
            align="center"
            min-width="180"
            prop="startTime"
        >
          <template v-slot:default="scope">
            <span>{{
                convertDateTimeToDate(scope.row.startTime)
              }}</span>
          </template>
        </el-table-column>
        <el-table-column
            label="结束日期"
            align="center"
            min-width="180"
            prop="endTime"
        >
          <template v-slot:default="scope">
            <span>{{
                convertDateTimeToDate(CommonUtil.formatUTCDateString(scope.row.endTime).slice(0, -9))
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="项目状态"
            align="center"
            min-width="80"
            prop="projectStatus"
        >
        </el-table-column>


        <el-table-column
            label="人月单价"
            align="center"
            min-width="80"
            prop="personMonthUnit"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.personMonthUnit)
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="项目金额税后"
            align="center"
            min-width="100"
            prop="amount"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.amountAfterTax)
              }}</span>
          </template>
        </el-table-column>


        <el-table-column
            label="人力成本"
            align="center"
            min-width="80"
            prop="manpowerCost"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.personMonthUnit)
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="采购成本"
            align="center"
            min-width="80"
            prop="procureCost"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.procureCost)
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="实施成本"
            align="center"
            min-width="80"
            prop="impleCost"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.impleCost)
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="分包成本"
            align="center"
            min-width="80"
            prop="subcontractCost"
        >
          <template #default="scope">
            <span>{{
                CommonUtil.formatMoney(scope.row.subcontractCost)
              }}</span>
          </template>
        </el-table-column>

        <el-table-column
            label="人月统计"
            align="center"
            min-width="80"
            prop="personMonth"
        >
        </el-table-column>

        <el-table-column
            align="center"
            prop="opeation"
            label="操作"
            min-width="100"
            fixed="right"
        >
          <template v-slot:default="scope">
            <el-button
                size="small"
                @click="toProjectDetail(scope.$index)"
                style="width: 40%"
            >详情
            </el-button>
            <!--            <el-button-->
            <!--                size="small"-->
            <!--                @click="deleteById(scope.row.tmpId)"-->
            <!--                style="width: 40%"-->
            <!--            >删除-->
            <!--            </el-button>-->
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <el-row class="pagination-container">
        <el-pagination
            :current-page="form.page"
            :page-size="form.limit"
            :page-sizes="pageSizes"
            :total="pageInfo.totalCount"
            size="small"
            layout="total, sizes, prev, pager, next, jumper"
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"
        />
      </el-row>
    </div>
    <el-dialog
        :title="`导入表格预览--(总计数据: ${previewTable.length})`"
        v-model="previewVisible"
        class="preview-dialog"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        style="width: 80%;"
    >
      <div class="scroll-container" style="display: flex; flex-direction: column; height: 70vh">
        <el-auto-resizer>
          <template #default="{ width, height }">
            <el-table-v2
                class="preview-table"
                :columns="columns"
                :data="previewTable"
                :width="width"
                :height="height"
                :border="true"
                fixed
                :row-class="getPreTableRowClass"
                :scrollbar-always-on="true"
                :estimated-row-height="50"
                :header-cell-style="{ backgroundColor: '#32a0cb', color: '#ffffff', fontSize: '13px', fontWeight: 'bolder' }"
            />
          </template>
        </el-auto-resizer>
<!--        <el-table-->
<!--            class="preview-table"-->
<!--            :data="previewTable"-->
<!--            highlight-current-row-->
<!--            fit-->
<!--            v-loading="loading"-->
<!--            :border="true"-->
<!--            size="small"-->
<!--            element-loading-text="拼命加载中"-->
<!--            table-layout="fixed"-->
<!--            style="width: 100%; margin-top: 20px; height: 0; flex: 1"-->
<!--            :header-cell-style="{backgroundColor: '#32a0cb', color: '#ffffff', fontSize: '13px', fontWeight: 'bolder'}"-->
<!--            :scrollbar-always-on="true"-->
<!--            :cell-border="true"-->
<!--            :row-class-name="getPreTableRowClass"-->
<!--            @selection-change="handleSelectionChange"-->
<!--        >-->
<!--          <el-table-column-->
<!--              align="center"-->
<!--              fixed-->
<!--              prop="selected"-->
<!--          >-->
<!--            <template #header>-->
<!--              <el-select>-->
<!--                <el-option>-->
<!--                  <el-tag style="margin-right: 8px" size="small">-->
<!--                    全部-->
<!--                  </el-tag>-->
<!--                </el-option>-->
<!--                <el-option>-->
<!--                    <el-tag :color="'#dbffc8'" style="margin-right: 8px" size="small">-->
<!--                      新增-->
<!--                    </el-tag>-->
<!--                </el-option>-->
<!--                <el-option>-->
<!--                  <el-tag :color="'#f8f592'" style="margin-right: 8px" size="small">-->
<!--                    修改-->
<!--                  </el-tag>-->
<!--                </el-option>-->
<!--                <el-option>-->
<!--                  <el-tag :color="'#8f8f8f'" style="margin-right: 8px" size="small">-->
<!--                    其他-->
<!--                  </el-tag>-->
<!--                </el-option>-->
<!--              </el-select>-->
<!--            </template>-->
<!--            <template #default="scope">-->
<!--              <el-checkbox v-model="scope.row.selected"></el-checkbox>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--          <el-table-column-->
<!--              label="项目编号"-->
<!--              align="center"-->
<!--              min-width="180"-->
<!--              prop="tmpSerial"-->
<!--              fixed-->
<!--          ></el-table-column>-->

<!--          <el-table-column-->
<!--              label="项目名称"-->
<!--              align="center"-->
<!--              min-width="180"-->
<!--              prop="tmpName"-->
<!--          >-->

<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.tmpName)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.tmpName[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.tmpName[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.tmpName[0] ?? '' }}</span>-->
<!--            </template>-->

<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="业务领域"-->
<!--              align="center"-->
<!--              min-width="180"-->
<!--              prop="lobName"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.tmpName)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.lobName[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.lobName[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.lobName ? scope.row.lobName[0] : '' }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="业务销售负责人"-->
<!--              align="center"-->
<!--              min-width="150"-->
<!--              prop="sale.realName"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.sale?.realName)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.sale?.realName[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.sale?.realName[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.sale?.realName ? scope.row.sale?.realName[0] : '' }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="客户名称"-->
<!--              align="center"-->
<!--              min-width="150"-->
<!--              prop="customer.customerName"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.customer?.customerName)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.customer?.customerName[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.customer?.customerName[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.customer?.customerName ? scope.row.customer?.customerName[0] : '' }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="项目经理"-->
<!--              align="center"-->
<!--              min-width="150"-->
<!--              prop="projectManagerName"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.projectManagerName)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.projectManagerName[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.projectManagerName[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.projectManagerName ? scope.row.projectManagerName[0] : '' }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="开始日期"-->
<!--              align="center"-->
<!--              min-width="180"-->
<!--              prop="startTime"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.startTime)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.startTime[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.startTime[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.startTime[0] }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="结束日期"-->
<!--              align="center"-->
<!--              min-width="180"-->
<!--              prop="endTime"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.endTime)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.endTime[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.endTime[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.endTime[0] }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="项目状态"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="projectStatus"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.projectStatus)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.projectStatus[0] ?? 'N/A' }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.projectStatus[1] ?? 'N/A' }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.projectStatus[0] }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="人月单价"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="personMonthUnit"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.personMonthUnit)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.personMonthUnit[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.personMonthUnit[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.personMonthUnit[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="项目金额税后"-->
<!--              align="center"-->
<!--              min-width="100"-->
<!--              prop="amount"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.amount)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.amount[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.amount[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.amount[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="人力成本"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="personMonthUnit"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.manpowerCost)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.personMonthUnit[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.personMonthUnit[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.personMonthUnit[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="采购成本"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="procureCost"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.procureCost)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.procureCost[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.procureCost[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.procureCost[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="实施成本"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="impleCost"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.impleCost)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.impleCost[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.impleCost[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.impleCost[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="分包成本"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="subcontractCost"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.subcontractCost)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ CommonUtil.formatMoney(scope.row.subcontractCost[0]) }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ CommonUtil.formatMoney(scope.row.subcontractCost[1]) }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ CommonUtil.formatMoney(scope.row.subcontractCost[0]) }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->

<!--          <el-table-column-->
<!--              label="人月统计"-->
<!--              align="center"-->
<!--              min-width="80"-->
<!--              prop="personMonth"-->
<!--          >-->
<!--            <template #default="scope">-->
<!--              <el-row v-if="scope.row.status === 1 && !isEqual(scope.row.personMonth)"-->
<!--                      style="justify-content: center; align-items: center">-->
<!--                <span style="color: #b9b9b9">{{ scope.row.personMonth[0] ?? 0 }}</span>-->
<!--                <el-icon :color="'#ffc100'" style="margin-left: 2px; margin-right: 2px">-->
<!--                  <CaretRight/>-->
<!--                </el-icon>-->
<!--                <span style="color: #0162f4">{{ scope.row.personMonth[1] ?? 0 }}</span>-->
<!--              </el-row>-->
<!--              <span v-else>{{ scope.row.personMonth[0] }}</span>-->
<!--            </template>-->
<!--          </el-table-column>-->
<!--        </el-table>-->
        <el-row style="display: flex; flex-direction: row; justify-content: end;">
          <el-button @click="closePreviewDialog()">取消</el-button>
          <el-button @click="submit()">确认</el-button>
        </el-row>
      </div>
    </el-dialog>

    <el-dialog v-if="container_project" v-model="dialogVisible" width="70%" :append-to="container_project">
      <template v-slot:header>
        <el-row style="justify-content: start; align-items: center">
          <span>项目成本比例导入</span>
          <el-upload
              ref="uploadRef"
              :file-list="files"
              :auto-upload="false"
              class="upload"
              :before-upload="beforeUpload"
              :on-change="handleChange"
              :on-exceed="handleExceed"
              :on-remove="handleRemove"
              :limit="1"
          >
            <el-button type="primary" size="small" style="margin-left: 10px">上传项目成本数据</el-button>
          </el-upload>
        </el-row>
      </template>
      <div style="width: 100%; height: 500px; display: flex; flex-direction: column">

        <el-card style="width: 100%; height: 60px; padding: 10px">
          <el-form>
            <el-row style="justify-content: space-between">
              <el-row>
                <el-form-item label="数据总数">
                  {{ tableData.length }}
                </el-form-item>
                <el-form-item label="ERROR" style="margin-left: 20px">
              <span style="color: #ff3f3f">
                {{ sum_error }}
              </span>
                </el-form-item>
              </el-row>
              <el-row>
                <el-form-item>
                  <el-button size="small" type="warning" @click="importProjectCost">
                    提交
                  </el-button>
                </el-form-item>
              </el-row>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="width: 100%; height: 0; flex: 1; margin-top: 5px">
          <el-table v-if="tableData.length"
                    ref="tableRef"
                    :data="tableData"
                    :row-class-name="getTableRowClass"
                    style="width: 100%; height: 100%">
            <el-table-column type="selection"/>
            <el-table-column prop="projectId" label="项目ID" :filters="filterOptions" :filter-method="filterData"/>
            <el-table-column prop="projectSerial" label="项目编号"/>
            <el-table-column prop="projectName" label="项目名称"/>
            <el-table-column prop="ratio" label="项目成本比例">
              <template v-slot:default="scope">
                {{ scope.row.ratio * 100 }} %
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </el-dialog>
  </el-col>
</template>


<script setup lang="tsx">
import {computed, h, nextTick, onMounted, reactive, ref, watch} from "vue";
import {type Column, type InputInstance, type CheckboxValueType, ElTableV2} from 'element-plus'
import {onBeforeRouteLeave, useRouter} from "vue-router";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import {listProjects, getAllLob, deleteDivision, importDelivery} from "@/api/ProjectApi";
import {
  ArrowRight, CaretRight,
} from "@element-plus/icons-vue";
import {
  ElButton, ElCheckbox,
  ElMessage,
  ElMessageBox, ElTable,
  genFileId, type TableColumnCtx,
  type UploadFile, type UploadFiles,
  type UploadInstance,
  type UploadProps,
  type UploadRawFile
} from "element-plus";
import CommonUtil from "@/utils/CommonUtil";
import {
  buildTable_Performance_Template,
  buildTable_Transport_Template, convertToSpecificDateTime,
  exportExcel,
  parseToArray
} from "@/utils/ExcelUtil";
import {deleteExTmProject, pageExTmProject, importData, preHandle} from "@/api/ExTmProjectApi";
import ExTmProjectEntity from "@/model/entity/ExTmProjectEntity";
import AddExTmProjectEntity from "@/model/entity/AddExTmProjectEntity";
import TableConstants from "@/model/constants/TableConstants";
import TransportTableConstants from "@/model/constants/TransportTableConstants"
import {assets} from "@/utils/Constants";

class CostRatio {
  projectId: string = '';
  projectSerial: string = '';
  projectName: string = '';
  ratio: number = 0
}

const previewTable = ref<any[]>([]);

const dialogShow = ref(false);

const selectedValue = ref('')

const $router = useRouter();

const container_project = ref<HTMLElement | null>(null)

const tableRef = ref<InstanceType<typeof ElTable>>()

const loading = ref(false);

const dialogVisible = ref(false)

const pageInfo = reactive<{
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

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 15,
  extra: [],
})

const lobOptions = ref<
    {
      lobId: string;
      lobSerial: string;
      lobName: string;
      deptId: string;
      lobDirection: string;
    }[]
>([]);

const filterOptions = ref<any[]>([
  {
    text: 'NORMAL',
    value: 'NORMAL'
  },
  {
    text: 'WARNING',
    value: 'WARNING'
  },
  {
    text: 'ERROR',
    value: 'ERROR'
  }
])

const pageSizes = ref([10, 20, 30, 40, 50]);

const searchName = ref<string>("");

const status = ref<number>(0);

const lob = ref<string>('');

const transformedData = ref<transportProjects[]>([])

const selectTmpSerials = ref<string[]>([])

const selectedLob = ref<any>(undefined); // 用于跟踪选中的 lob

const selectedStatus = ref<any>(undefined); // 用于跟踪选中的状态

const uploadRef = ref<UploadInstance>()

const files = ref<UploadFile[]>([])

const tableData = ref<any[]>([])

const sum_error = computed(() => {
  let num: number = 0
  tableData.value.forEach(item => {
    if (isNumber(item.ratio)) {
      num++
    }
  })
  return num
})

const calculatePercentage = (division: any) => {
  const {currentWorkLoad, totalWorkLoad} = division;
  if (typeof totalWorkLoad === 'number' && totalWorkLoad > 0) {
    return Number(((currentWorkLoad / totalWorkLoad) * 100).toFixed(2));
  }
  return 0;
};

const previewVisible = ref<boolean>(false);

class ProjectEntity {
  projectCode: string | null = null;
  projectName: string | null = null;
  businessUnit: string | null = null;
  departmentCode: string | null = null;
  departmentName: string | null = null;
  businessDirection: string | null = null;
  pmEmployeeId: string | null = null;
  pmName: string | null = null;
  projectCategory: string | null = null;
  projectStatus: string | null = null;
  startDate: string | null = null;
  endDate: string | null = null;
  finalDeliveryProgress: number | null = null;
  finalAcceptanceProgress: number | null = null;
  initAmountExTax: number | null = null;
  totalBudget: number | null = null;
  grossProfit: number | null = null;
  grossProfitMargin: number | null = null;
  profitBelowThresholdExplanation: string | null = null;
  internalLaborBudget: number | null = null;
  projectManMonth: number | null = null;
  averageCostPerManMonth: number | null = null;
  borrowedLaborBudget: number | null = null;
  outsourcedLaborBudget: number | null = null;
  implementationCostBudget: number | null = null;
  purchaseBudget: number | null = null;
  subcontractingBudget: number | null = null;
  otherCostsBudget: number | null = null;
  initiationDate: string | null = null;
  acceptanceDate: string | null = null;
  closureDate: string | null = null;
  subContractCode: string | null = null;
  subContractName: string | null = null;
  contractSigningStatus: string | null = null;
  contractSalesExTax: number | null = null;
  remarks: string | null = null;
  laborBudget: number | null = null;
  initiatorEmployeeId: string | null = null;
  initiatorName: string | null = null;
  processorEmployeeId: string | null = null;
  processorName: string | null = null;
  changeInitiatorEmployeeId: string | null = null;
  changeInitiatorName: string | null = null;
  changeProcessorEmployeeId: string | null = null;
  changeProcessorName: string | null = null;
  closureInitiatorEmployeeId: string | null = null;
  closureInitiatorName: string | null = null;
  closureProcessorEmployeeId: string | null = null;
  closureProcessorName: string | null = null;
}

class transportProjects {
  tmpId: string = '';
  tmpSerial: string | null = null;
  tmpName: string | null = null;
  lobName: string | null = null;
  projectManager: string | null = null;
  projectType: string | null = null;
  projectStatus: string | null = null;
  personMonthUnit: number | null = null; //人月单价
  amount: number | null = null; //立项金额税后
  manpower: number | null = null; //人力成本
  procureCost: number | null = null; //采购成本
  impleCost: number | null = null; //实施成本
  subcontractCost: number | null = null; //分包成本
  startTime: string = ''
  endTime: string = ''
  personMonth: string = ''
}

const columns: Column<any>[] = [
  {
    key: 'selected',
    title: '选择',
    width: 80,
    align: 'center',
    cellRenderer: ({rowData, column}) => {
      return h(ElCheckbox, {
        modelValue: rowData.selected,
        'onUpdate:modelValue': (val) => (rowData.selected = val),
      });
    }
  },
  {
    key: 'tmpSerial',
    title: '项目编号',
    width: 180,
    cellRenderer: ({rowData, column}) => {
      return (
        <span>
          { rowData['tmpSerial'!] }
        </span>);
    }
  },
  {
    key: 'tmpName',
    title: '项目名称',
    width: 240,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'tmpName')
  },
  {
    key: 'lobName',
    title: '业务领域',
    width: 240,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'lobName')
  },
  {
    key: 'sale.realName',
    title: '业务销售负责人',
    width: 150,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'sale.realName')
  },
  {
    key: 'customer.customerName',
    title: '客户名称',
    width: 150,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'customer.customerName')
  },
  {
    key: 'startTime',
    title: '开始日期',
    width: 180,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'startTime')
  },
  {
    key: 'endTime',
    title: '结束日期',
    width: 180,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'endTime')
  },
  {
    key: 'amount',
    title: '项目金额税后',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'amount', true)
  },
  {
    key: 'personMonthUnit',
    title: '人月单价',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'personMonthUnit', true),
  },
  {
    key: 'manpowerCost',
    title: '人力成本',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'manpowerCost', true),
  },
  {
    key: 'procureCost',
    title: '采购成本',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'procureCost', true),
  },
  {
    key: 'impleCost',
    title: '实施成本',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'impleCost', true),
  },
  {
    key: 'subcontractCost',
    title: '分包成本',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'subcontractCost', true),
  },
  {
    key: 'personMonth',
    title: '人月统计',
    width: 160,
    cellRenderer: ({ rowData }) => rowRender(rowData, 'personMonth'),
  },
];

const rowRender = (rowData: any, prop: string, isMoney = false) => {
  const value = rowData[prop];
  if (rowData.status === 1 && Array.isArray(value) && value.length > 1 && value[0] != value[1]) {
    return (
        <span>
            <span style={{ color: '#b9b9b9' }}>{isMoney ? CommonUtil.formatMoney(value[0]) : value[0] ?? 'N/A'}</span>
            <el-icon style={{ margin: '0 4px', color: '#ffc100' }}><CaretRight /></el-icon>
            <span style={{ color: '#0162f4' }}>{isMoney ? CommonUtil.formatMoney(value[1]) : value[1] ?? 'N/A'}</span>
          </span>
    );
  }
  return <span>{isMoney ? CommonUtil.formatMoney(value?.[0]) : value?.[0]}</span>;
};

const handleChanges = async (file: UploadFile, fileList: UploadFiles) => {
  // file 是选择的单个文件对象
  // fileList 是选择的所有文件列表
  if (file.raw) {
    // 获取原生的 File 对象
    const blob = file.raw;
    // 这里可以对 Blob 进行操作，例如上传到服务器等
    let data: any[] | undefined = undefined;
    try {
      data = parseToArray<ProjectEntity>(await blob.arrayBuffer(), ProjectEntity, 1)
      const temp = data ? data.map((item: any) => ({
            tmpSerial: item.projectCode,
            tmpName: item.projectName,
            lobName: item.businessDirection,
            projectManager: item.pmName,
            projectType: item.projectCategory,
            projectStatus: item.projectStatus,
            personMonthUnit: item.averageCostPerManMonth,
            amount: item.initAmountExTax,
            manpower: item.initAmountExTax,
            procureCost: item.purchaseBudget,
            impleCost: item.implementationCostBudget,
            subcontractCost: item.subcontractingBudget,
            startTime: convertDateTimeToDate(item.startDate),
            endTime: convertDateTimeToDate(item.endDate),
            personMonth: item.projectManMonth,
          })
      ) : []
      preHandle(temp).then(res => {
        previewTable.value = res.list.map((val: any) => {
          val.selected = (val.status === 0 || val.status === 1)
          return val
        })
      })
      previewVisible.value = true


    } catch (e) {
      console.log(JSON.stringify(e));
      ElMessage.error({
        message: "解析表格失败，请确认导入表格样式与标准模版是否相同",
      })
    }
  }
}


function convertDateTimeToDate(dateTimeStr: any) {
  const regex = /^(\d{1,2})\/(\d{1,2})\/(\d{2})$/;
  const match = dateTimeStr.match(regex);
  if (!match) {
    return dateTimeStr.replace(/T.*/, '');
  } else {
    const [_, month, day, year] = match.map(Number);
    const fullYear = year >= 50 ? 1900 + year : 2000 + year; // 确定世纪

    // 创建Date对象以确保日期有效
    const date = new Date(fullYear, month - 1, day);

    // 验证日期是否有效（例如，确保日期不是无效值如2月30日）
    if (date.getFullYear() !== fullYear || date.getMonth() + 1 !== month || date.getDate() !== day) {
      throw new Error(`无效的日期: ${dateTimeStr}`);
    }

    // 返回格式化的日期字符串'YYYY-MM-DD'
    const yearStr = date.getFullYear();
    const monthStr = String(date.getMonth() + 1).padStart(2, '0');
    const dayStr = String(date.getDate()).padStart(2, '0');

    return `${yearStr}-${monthStr}-${dayStr}`;

  }
}

function closePreviewDialog() {
  previewVisible.value = false;
  previewTable.value = []
  dialogShow.value = false
}

function clearSearch() {
  searchName.value = "";
  form.extra = [];
}

function deleteById(tmpId: string) {
  ElMessageBox.confirm('确认删除该项目?', '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    deleteExTmProject(tmpId).then((res) => {
      if (res.code == 200) {
        getData()
        ElMessage.warning({
          message: "删除项目成功",
        });
      }
    });
  })
}

function getStatusColor(status: number) {
  // 假设不同的 projectStatus 对应不同的颜色
  const colorMap: Record<number, string> = {
    //0: '#20B2AA',
    2: "black",
    7: "green",
    8: "red",
    9: "red",
    // 更多状态和颜色...
  };
  return colorMap[status] || "black"; // 如果状态不匹配，使用默认颜色
}

function setColor(row: any) {
  if (calculatePercentage(row.divisions[0]) != null && row.divisions[0].delivery != null) {
    let costPercentage: number = Number(calculatePercentage(row.divisions[0]));
    let deliverPercentage: number = Number(row.divisions[0].delivery);
    if (costPercentage > deliverPercentage) {
      let disparity = (costPercentage - deliverPercentage) / deliverPercentage;
      if ((disparity * 100) > 10) {
        return "#f5237e";
      } else {
        return "orange"
      }
    } else {
      return "#409EFF";
    }
  } else {
    return "#409EFF";
  }
}

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

function formatProjectStatus(projectStatus: number) {
  switch (projectStatus) {
    case 0:
      return "未立项";
    case 1:
      return "已立项";
    case 2:
      return "评估中";
    case 3:
      return "已评估";
    case 4:
      return "待启动";
    case 5:
      return "执行";
    case 6:
      return "暂停";
    case 7:
      return "完成";
    case 8:
      return "超期";
    case -1:
      return "废弃";
    default:
      return projectStatus;
  }
}

function handleDataLob(param?: string) {
  lob.value = param as string;
  selectedLob.value = param;
  getData();
  selectedValue.value
}


async function exportTemplate() {
  let data = buildTable_Transport_Template(
      TransportTableConstants.TABLE_HEADER_TRANSPORT_TEMPLATE,
  );

  exportExcel(
      TransportTableConstants.TABLE_NAME_TRANSPORT_TEMPLATE,
      [{
        sheet: TransportTableConstants.TABLE_HEADER_TRANSPORT_TEMPLATE,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_PERFORMANCE_TEMPLATE.length,
        headerColor: [{
          color: "FCD5B4",
          scope: [[7, 0], [8, 7]]
        }, {
          color: "91CF50",
          scope: [[7, 8], [9, 12]]
        }, {
          color: "C5D9F1",
          scope: [[7, 12], [8, 14]]
        }, {
          color: "FFFF00",
          scope: [[8, 13], [data.tableData.length - 1, 13]]
        }, {
          color: "E6B8B7",
          scope: [[7, 15], [8, 22]]
        }],
        merges: data.merges
      }]
  )
}

function handleDataStatus(param?: number) {
  status.value = param as number;
  selectedStatus.value = param; // 更新选中的状态index
  getData();
}

const beforeUpload = (file: any) => {
  const isFile = (file.type === '');
  const isLt100M = ((file.size / 1024 / 1024) < 100);
  if (!isLt100M) {
    ElMessage.error('上传附件大小不能超过 100MB!');
  }
  return isFile && isLt100M;
};


const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
  // 清空表格数据
  uploadRef.value!.clearFiles()
  tableData.value = [];
  // 获取新选择的第一个文件
  const file = files[0] as UploadRawFile;

  // 如果确实有新文件，则给它生成一个新的 UID 并启动上传（可选）
  if (file) {
    file.uid = genFileId();
    // 注意：除非你需要自定义启动行为，否则通常不需要手动调用 handleStart
    uploadRef.value!.handleStart(file);
  }
};

const handleRemove: UploadProps['onRemove'] = (file, uploadFiles) => {
  uploadRef.value!.clearFiles();
  tableData.value = []
}

const handleChange = async (file: UploadFile, fileList: any) => {
  if (!file.raw) {
    return
  }
  tableData.value = parseToArray<CostRatio>(await file.raw.arrayBuffer(), CostRatio, 1) || []
};

const isNumber = (value: any) => {
  return !value || isNaN(value) || (value == 'Infinity')
}

const getTableRowClass = ({row, rowIndex}: {
  row: any
  rowIndex: number
}) => {
  if (isNumber(row.ratio)) {
    return 'row-error'
  }
}

const getPreTableRowClass = ({rowData, rowIndex}: {
  rowData: any
  rowIndex: number
}) => {
  console.log("===================" + JSON.stringify(rowData))
  console.log("===================" + JSON.stringify(rowIndex))
  if (rowData.status === 0) {
    return 'row-insert'
  } else if (rowData.status === 1) {
    return 'row-update'
  } else {
    return 'row-common'
  }
}

const filterData = (
    value: string,
    row: any,
    column: TableColumnCtx<any>
) => {
  switch (value) {
    case 'NORMAL':
      return !isNumber(row.ratio)
    case 'WARNING':
      return false
    case 'ERROR':
      return isNumber(row.ratio)
  }
}

function handleCommend(key: string) {
  switch (key) {
    case '1-1':
      dialogVisible.value = true
      break
  }
}

function submit() {

  // previewTable.value.forEach((item) => {
  //   item.startTime = convertToSpecificDateTime(item.startTime)
  //   item.endTime = convertToSpecificDateTime(item.endTime)
  // })
  selectTmpSerials.value = previewTable.value.filter(val => val.selected).map((item: any) => item.tmpSerial)
  importData(selectTmpSerials.value).then((res) => {
    if (res.code == 200) {
      if (res?.error == 501) {
        ElMessage.error({
          message: "数据异常"
        })
      } else {
        ElMessage.success({
          message: "导入成功"
        })

        closePreviewDialog();
        getData();
      }
    }
  })
}

function importProjectCost() {
  CommonUtil.load(true)
  if (tableRef.value) {
    const data: any[] = tableRef.value.getSelectionRows()
    if (!data.length) {
      ElMessage.warning("请选择导入数据")
      CommonUtil.load(false)
      return
    }
    const params = data.map(item => ({
      id: item.projectId,
      delivery: item.ratio * 100
    }))
    importDelivery(params).then((res) => {
      if (res.code === 200) {
        ElMessage.success(`导入成功`)
      }
      dialogVisible.value = false
      getData()
      CommonUtil.load(false)
    })
  } else {
    ElMessage.warning("请导入EXCEL数据")
    CommonUtil.load(false)
  }
}

function openDialog() {
  dialogShow.value = true
}

function closeDialog() {
  dialogShow.value = false
}

function isEqual(value: string[]) {
  if (value) {
    return value[0] === value[1]
  }
  return true
}

function getData() {
  loading.value = true;
  if (searchName.value != null && searchName.value != "") {
    form.extra = [
      {
        type: 'or',
        value: [{
          field: 'tmpName',
          type: 'like',
          value: searchName.value
        }, {
          field: "projectManager",
          type: 'like',
          value: searchName.value
        }, {
          field: "tmpSerial",
          type: 'like',
          value: searchName.value
        }],
      }
    ];
  }
  if (status.value) {
    form.extra = form.extra.filter(item => item.field !== 'divisionStatus');
    form.extra.push(
        {
          type: "equal",
          field: "divisionStatus",
          value: status.value,
        })
  } else {
    form.extra = form.extra.filter(item => item.field !== 'divisionStatus');
  }
  if (lob.value) {
    form.extra = form.extra.filter(item => item.field !== 'lobId');
    form.extra.push(
        {
          type: "equal",
          field: "lobId",
          value: lob.value,
        })
  } else {
    form.extra = form.extra.filter(item => item.field !== 'lobId');
  }

  pageExTmProject(form).then((res) => {

    if (res.code == 200) {
      try {
        pageInfo.totalCount = res.page.totalCount;
        pageInfo.pageSize = res.page.pageSize;
        pageInfo.totalPage = res.page.totalPage;
        pageInfo.currPage = res.page.currPage;
        pageInfo.list = res.page.list;
        transformedData.value = pageInfo.list;
        /*        transformedData.value = pageInfo.list.flatMap((project: any) => {
                  return project.divisions?.map((division: any) => ({
                    ...project,
                    divisionNum: 1, // 每个新对象只包含一个 division
                    divisions: [division] // 创建新的 divisions 数组，只包含当前 division
                  }));
                });*/
        loading.value = false;
      } catch (err: any) {
        loading.value = false;
      }
    }
  })
}

function initData() {
  let rememberData = Storage.get(Constants.STORAGE_EXTMPROJECT_REMINDER)
  if (rememberData) {
    lob.value = rememberData.lob;
    selectedLob.value = rememberData.selectedLob;
    status.value = rememberData.status;
    if (rememberData.selectedStatus) {
      selectedStatus.value = Number(rememberData.selectedStatus);
    }
    form.limit = rememberData.form.limit;
    form.page = rememberData.form.page;
    searchName.value = rememberData.searchName;
  }
  Storage.set(Constants.STORAGE_EXTMPROJECT_REMINDER, null)
  getAllLob().then((res) => {
    if (res.code === 200) {
      lobOptions.value = res.list;
    }
  })
}

const toAdd = () => {
  $router.push("transport/ExTmProject/add");
};

function toProjectDetail(row: number) {
  $router.push({
    path: `transport/ExTmProject/detail/${transformedData.value[row].tmpId}`
  });
}

const handleWheel = (e: WheelEvent) => {
  const container = e.currentTarget as HTMLElement;
  const scrollAmount = 100; // 每次滚动的距离

  if (e.deltaY > 0) {
    // 向下滚动，内容向左移动
    container.scrollLeft += scrollAmount;
  } else {
    // 向上滚动，内容向右移动
    container.scrollLeft -= scrollAmount;
  }
}

onMounted(() => {
  initData()
  getData()
  nextTick(() => {
    container_project.value = document.getElementById('container-project');
  });
});

onBeforeRouteLeave((to, from, next) => {
  Storage.set(Constants.STORAGE_EXTMPROJECT_REMINDER, {
    lob: lob.value,
    selectedLob: selectedLob.value,
    status: status.value,
    selectedStatus: selectedStatus.value,
    form: form,
    searchName: searchName.value,
  })
  next()
})

</script>

<style scoped lang="scss">
.container-project {
  //min-height: 85%;
  width: 100%;
  height: 100%;

  .content-fixed {
    width: 100%;
    height: 36px;
    padding: 12px;
    background-color: #ffffff;
  }

  .group-button {
    height: 28px;
    margin-right: 8px;
  }


  .group-button-sec {
    width: 50px;
    height: 25px;
    margin-right: 8px;
  }

  .active {
    background-color: #409eff; /* 选中按钮的背景颜色 */
    color: #fff; /* 选中按钮的文字颜色 */
    /* 其他样式 */
  }

  .content {
    width: 100%;
    height: calc(100% - 36px);
    //padding: 20px;
    display: flex;
    flex-direction: column;

    .el-form {
      margin-left: 1%;

      .el-form-item {
        --el-form-label-font-size: 15px;
        margin-right: 10px;
        justify-items: center;
      }
    }

    .menu-tools {
      :deep(.el-sub-menu__title) {
        border-bottom: none !important;
      }
    }

    .el-table {
      :deep(.el-progress-bar__inner) {
        text-align: start;
      }
    }

    .pagination-container {
      background-color: #ffffff;
      z-index: 999;
      padding: 8px 10px;
      box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: row;
      justify-content: end;
    }
  }
}

.upload-dialog {

  .upload {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    :deep(.el-upload-list) {
      width: 200px;
      margin-top: 0;
      margin-left: 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .el-upload-list__item {
        margin: 0;
      }
    }
  }

  .el-card {
    :deep(.el-card__body) {
      width: 100%;
      height: 100%;
      padding: 5px;
    }
  }

  .el-table {
    :deep(.row-error) {
      --el-table-tr-bg-color: #ff8b8b;
      color: #ff0707;
    }
  }
}

.preview-dialog {
  width: 10% !important;

  :deep(.el-dialog__body) {
    width: 100%;
    background-color: #942020;
  }

  .preview-table {
    --el-table-v2-row-hover-bg-color: #caf6f6;

    /* 设置表格行分割线颜色 */
    :deep(.el-table-v2__row) {
      /* 设置表格行分割线（行间隔） */
      border-bottom: 0.5px solid #b2b2b2 !important;
    }

    /* 设置列的分割线颜色 */
    :deep(.el-table-v2__header-cell) {
      border-right: 1px solid #b2b2b2 !important; /* 设置列的分割线颜色 */
    }

    /* 设置每个单元格的边框颜色 */
    :deep(.el-table-v2__row-cell) {
      border-right: 0.5px solid #b2b2b2 !important; /* 设置列分割线 */
      border-bottom: 0.5px solid #b2b2b2 !important; /* 设置行分割线 */
    }

    /* 当最后一列不需要右侧分割线时，可以移除 */
    :deep(.el-table__body td:last-child) {
      border-right: none;
    }

    /* ---el-table滚动条公共样式--- */
    :deep(.el-scrollbar) {
      // 横向滚动条
      .el-scrollbar__bar.is-horizontal .el-scrollbar__thumb {
        opacity: 1; // 默认滚动条自带透明度
        height: 8px; // 横向滑块的宽度
        border-radius: 2px; // 圆角度数
        background-color: rgb(144, 142, 142); // 滑块背景色
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.15); // 滑块阴影
      }
      // 纵向滚动条
      .el-scrollbar__bar.is-vertical .el-scrollbar__thumb {
        opacity: 1;
        width: 8px; // 纵向滑块的宽度
        border-radius: 2px;
        background-color: rgb(127, 121, 121);
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.15);
      }
    }

    :deep(.row-insert) {
      background-color: #dbffc8 !important;
    }
    :deep(.row-update) {
      background-color: #f8f592 !important;
    }
    :deep(.row-common) {
      background-color: #8f8f8f !important;
      color: #f0f0f0;
    }

    :deep(.el-table__body tr.current-row > td) {
      color: #494949;
      background: #a2ffff !important;
    }
  }
}

.button-text {
  display: inline-block;
  max-width: 10ch; /* 设置为4个字符宽度 */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>