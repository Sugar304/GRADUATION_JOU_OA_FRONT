<template>
  <div class="container_list">
    <el-form
        :inline="true"
        class="user-search"
        style="display: flex; justify-content: space-between"
    >
      <el-row style="justify-content: space-between; align-items: center; width: 100%">
        <el-row>
          <el-form-item label="项目名称">
            <el-select style="width: 200px" filterable clearable v-model="projectSelect">
              <el-option v-for="item in projectData" :key="item.divisionId" :value="item.divisionId"
                         :label="item.projectName"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="硬件平台">
            <el-select style="width: 200px" filterable clearable v-model="hardwareSelect">
              <el-option v-for="item in hardwareData" :key="item.hardwareId" :value="item.hardwareId"
                         :label="item.hardware"></el-option>
            </el-select>
          </el-form-item>
          <el-button @click="search" type="primary" icon="search"
                     style="display: flex;justify-content: center;align-items: center;margin-left: 20px">搜索
          </el-button>
          <el-button @click="toAdd" type="primary" icon="Plus" style="margin-bottom: 10px">创建
          </el-button>
          <el-button @click="exportTechnical" type="primary" icon="Plus" style="margin-bottom: 10px">导出
          </el-button>
        </el-row>
      </el-row>
    </el-form>
    <el-table size="small"
              :data="technicalData"
              highlight-current-row
              v-loading="loading"
              :border="true"
              element-loading-text="拼命加载中"
              style="width: 100%; flex: 1"
              :stripe="true"
              :span-method="tableSpanMethod">
      <el-table-column align="center" label="器件类型" min-width="100">
        <template v-slot:default="scope">
          <span>{{ scope.row.componentType }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="型号" min-width="150">
        <template #default="scope">
          <span>{{ scope.row.componentName }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="主要特性" min-width="200">
        <template #default="scope">
          <span>{{ scope.row.features }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="通信接口" min-width="100">
        <template #default="scope">
          <span>{{ scope.row.interface_comm }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="使用项目" min-width="150">
        <template #default="scope">
          <span>{{ scope.row.divisions[0].projectName }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="硬件平台" min-width="100">
        <template #default="scope">
          <span>{{ scope.row.hardware.hardware }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="OH版本" min-width="100">
        <template #default="scope">
          <span>{{ scope.row.ohVersion }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="内核版本" min-width="100">
        <template #default="scope">
          <span>{{ scope.row.kernelVersion }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="功能可用" min-width="100">
        <template #default="scope">
          <span>{{ scope.row.status == 0 ? 'NO' : 'YES' }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="备注" min-width="150">
        <template #default="scope">
          <span>{{ scope.row.brief }}</span>
        </template>
      </el-table-column>
      <el-table-column align="center" label="操作" width="155" fixed="right">
        <template #default="scope">
          <el-button size="small" type="warning"@click="showUnimplementedDialog()">操作</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-row style="margin-bottom: 0; margin-top:12px">
      <el-pagination :current-page="form.page" :page-size="form.limit" :page-sizes="pageSizes"
                     :total="pageInfo.totalCount" size="small"
                     layout="total, sizes, prev, pager, next, jumper" @current-change="handleCurrentChange"
                     @size-change="handleSizeChange"/>
    </el-row>
  </div>
</template>

<script setup lang="ts">

import {useRouter} from "vue-router";
import {onMounted, reactive, ref} from "vue";
import {getComponentType, listTechnical} from "@/api/TechnicalApi";
import {getSampleProject} from "@/api/ProjectApi";
import {getSampleHardWare} from "@/api/HardwareApi";
import {Filter} from "@element-plus/icons-vue";
import {buildTable_Technical, exportExcel} from "@/utils/ExcelUtil";
import TableConstants from "@/model/constants/TableConstants";
import {showUnimplementedDialog} from "@/utils/AirDialog";

interface Technical {
  brief: string;
  features: string;
  componentId: string;
  interface_comm: string;
  kernelVersion: string;
  ohVersion: string;
  componentName: string;
  divisions: Division[];
  status: number;
  hardware: Hardware;
  componentTypeId: string;
  componentType: string;
  index: number;
}

interface Division {
  divisionName: string;
  divisionId: string;
  projectName: string;
  projectId: string;
  projectDivisionName: string;
}

interface Hardware {
  hardwareId: number;
  hardware: string;
}

const $router = useRouter();
const projectSelect = ref<string>("")
const hardwareSelect = ref<string>("")
const componentTypeSelect = ref<string>("")

const componentTypeData = ref<any[]>([])
const hardwareData = ref<any[]>([])
const projectData = ref<any[]>([])
const pageSizes = ref([
  10, 20, 30, 40, 50
])

const loading = ref(false);

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageInfo = reactive({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const technicalData = ref<Technical[]>([])

const tableSpanMethod = ({row, rowIndex, columnIndex}: any) => {
  // 处理器件类型列（第1列）
  if (columnIndex === 0) {
    if (rowIndex > 0 && technicalData.value[rowIndex - 1].componentTypeId === row.componentTypeId) {
      return { rowspan: 0, colspan: 0 }
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < technicalData.value.length; i++) {
        if (technicalData.value[i].componentTypeId === row.componentTypeId) {
          rowspan++;
        } else {
          break;
        }
      }
      return { rowspan: rowspan, colspan: 1 }
    }
  }

  // 处理型号列（第2列）
  if (columnIndex === 1) {
    if (rowIndex > 0 && technicalData.value[rowIndex - 1].componentName === row.componentName) {
      return { rowspan: 0, colspan: 0 }
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < technicalData.value.length; i++) {
        if (technicalData.value[i].componentName === row.componentName) {
          rowspan++;
        } else {
          break;
        }
      }
      return { rowspan: rowspan, colspan: 1 }
    }
  }

  // 处理特性列（第3列）
  if (columnIndex === 2) {
    if (rowIndex > 0 &&
        technicalData.value[rowIndex - 1].features === row.features &&
        technicalData.value[rowIndex - 1].componentName === row.componentName) {
      return { rowspan: 0, colspan: 0 }
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < technicalData.value.length; i++) {
        if (technicalData.value[i].features === row.features &&
            technicalData.value[i].componentName === row.componentName) {
          rowspan++;
        } else {
          break;
        }
      }
      return { rowspan: rowspan, colspan: 1 }
    }
  }

  // 处理通信接口列（第4列）
  if (columnIndex === 3) {
    if (rowIndex > 0 &&
        technicalData.value[rowIndex - 1].interface_comm === row.interface_comm &&
        technicalData.value[rowIndex - 1].componentName === row.componentName) {
      return { rowspan: 0, colspan: 0 }
    } else {
      let rowspan = 1;
      for (let i = rowIndex + 1; i < technicalData.value.length; i++) {
        if (technicalData.value[i].interface_comm === row.interface_comm &&
            technicalData.value[i].componentName === row.componentName) {
          rowspan++;
        } else {
          break;
        }
      }
      return { rowspan: rowspan, colspan: 1 }
    }
  }

  // 其他列不合并（包括使用项目列）
  return { rowspan: 1, colspan: 1 }
};

const toAdd = () => {
  $router.push("/home/technical/add");
};

const filterHandler = (value: string, row: any, column: any) => {
  return String(row.hardware.hardwareId) === value
}

function handleCurrentChange(val: number) {
  form.page = val
  getData()
}

function handleSizeChange(val: number) {
  form.limit = val
  getData()
}

function search() {
  getData()
}

function getData() {
  loading.value = true;
  form.extra = [];
  if (projectSelect.value && projectSelect.value != '') {
    form.extra.push({
      type: 'equal',
      field: 'divisionId',
      value: projectSelect.value
    });
  }
  if (componentTypeSelect.value && componentTypeSelect.value != '') {
    form.extra.push({
      type: 'equal',
      field: 'componentTypeId',
      value: componentTypeSelect.value
    });
  }
  if (hardwareSelect.value && hardwareSelect.value != '') {
    form.extra.push({
      type: 'equal',
      field: 'hardwareId',
      value: hardwareSelect.value
    });
  }
  listTechnical(form).then((res) => {
    if (res.code === 200) {
      pageInfo.currPage = res.page.currPage;
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;

      // 重组数据并排序
      technicalData.value = [];
      res.page.list.forEach((component: any) => {
        component.technicals.forEach((technical: any) => {
          technical.componentTypeId = component.componentTypeId;
          technical.componentType = component.componentType;
          technicalData.value.push(technical);
        });
      });

      // 多级排序（移除项目排序）
      technicalData.value.sort((a, b) => {
        // 1. 先按器件类型排序
        if (a.componentTypeId !== b.componentTypeId) {
          return a.componentTypeId.localeCompare(b.componentTypeId);
        }
        // 2. 再按型号排序
        if (a.componentName !== b.componentName) {
          return a.componentName.localeCompare(b.componentName);
        }
        // 3. 再按特性排序
        if (a.features !== b.features) {
          return a.features.localeCompare(b.features);
        }
        // 4. 最后按通信接口排序
        return a.interface_comm.localeCompare(b.interface_comm);
      });
    }
    loading.value = false;
  });
}

function exportTechnical() {
  let data = buildTable_Technical(TableConstants.TABLE_HEADER_TECHNICAL, pageInfo.list)
  exportExcel(
      TableConstants.TABLE_NAME_TECHNICAL,
      [{
        sheet: TableConstants.TABLE_NAME_TECHNICAL,
        tableData: data.tableData,
        tableWidth: data.tableWidth,
        headerWidth: TableConstants.TABLE_HEADER_TECHNICAL.length,
        headerColor: [{
          color: "FFFF00",
          scope: [[0, 0], [0, 9]]
        }],
        merges: data.merges
      }]
  )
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


function getComponentTypeOptions() {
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

function getHardwareOptions() {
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

function transformArrayWithDynamicKeys(array: any[], idKey: string, textKey: string): any[] {
  return array.map(item => ({
    value: item[idKey],
    text: item[textKey],
  }));
}

onMounted(() => {
  getData()
  getProjectOptions()
  getComponentTypeOptions()
  getHardwareOptions()
})
</script>
<style scoped lang="scss">
.container_list {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

:deep(.el-table) {
  // 合并单元格的样式
  .cell {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // 合并单元格的边框样式
  td.el-table__cell {
    border-right: 1px solid #ebeef5;

    &.is-merged {
      background-color: #f5f7fa;
    }
  }
}
</style>