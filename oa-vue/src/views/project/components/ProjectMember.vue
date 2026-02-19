<template>
  <div style="display: flex; flex-direction: column; width: 100%; height: 100%">
    <el-row style="width: 100%">
      <el-form-item>
        <el-input v-model="realName" placeholder="请输入用户姓名" size="small" style="width: 150px;"></el-input>
      </el-form-item>

      <el-button type="primary" size="small" @click="getData()" style="margin-left: 20px">搜索</el-button>
      <el-button type="warning" size="small" style="margin-left: 20px" @click="openDialog">添加</el-button>
    </el-row>
    <el-table v-loading="loading" :data="pageInfo.list" border stripe style="flex: 1; width: 100%; height: 0">
      <el-table-column prop="username" label="工号" align="center">

      </el-table-column>
      <el-table-column prop="realName" label="姓名" align="center">

      </el-table-column>
      <el-table-column prop="gender" label="性别" align="center" width="80">
        <template #default="scope">
          <el-row style="justify-content: center; align-items: center; width: 100%; height: 20px">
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
      <el-table-column prop="age" label="年龄" align="center" width="80">

      </el-table-column>
      <el-table-column prop="deptName" label="部门" align="center">

      </el-table-column>
      <el-table-column prop="invest" label="本项目总投入" align="center">

      </el-table-column>
      <el-table-column label="操作" align="center" width="100">
        <template #default="scope">
          <el-button type="danger" size="small" @click="remove(scope.row.userId)">移除</el-button>
        </template>
      </el-table-column>
    </el-table>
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
    <el-dialog
        v-model="dialogVisible"
        title="项目成员编辑"
        :show-close="true"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        width="820px"
    >
      <el-col>
        <el-tabs v-model="activeTab" class="demo-tabs">
          <el-tab-pane label="全部成员" name="all">
            <el-transfer
                v-model="selectedUsers"
                style="text-align: left; display: inline-block;"
                filterable
                :filter-method="filterMethod"
                :props="{
                  key: 'userId',
                  label: 'label',
                  disabled: false
                }"
                :titles="['全部成员', '本项目成员']"
                :button-texts="['To left', 'To right']"
                :format="{
                  noChecked: '${total}',
                  hasChecked: '${checked}/${total}',
                }"
                :data="userOptions"
                :target-order="'push'"
                @change="handleChange"
            >
              <template #default="{ option }">
                <el-tooltip :content="`工号: ${option.username}`" placement="right">
                  <el-text style="font-size: 13px">{{ option.realName }}</el-text>
                </el-tooltip>
              </template>
            </el-transfer>
          </el-tab-pane>

          <el-tab-pane label="打卡成员" name="attendance">
            <el-transfer
                v-model="selectedUsers"
                style="text-align: left; display: inline-block;"
                filterable
                :filter-method="filterMethod"
                :props="{
                  key: 'userId',
                  label: 'label',
                  disabled: false
                }"
                :titles="['打卡成员', '本项目成员']"
                :button-texts="['To left', 'To right']"
                :format="{
                  noChecked: '${total}',
                  hasChecked: '${checked}/${total}',
                }"
                :data="getDisplayData"
                :target-order="'push'"
                @change="handleChange"
            >
              <template #default="{ option }">
                <el-tooltip :content="`工号: ${option.username}`" placement="right">
                  <el-text style="font-size: 13px">{{ option.realName }}</el-text>
                </el-tooltip>
              </template>
            </el-transfer>
          </el-tab-pane>
        </el-tabs>
      </el-col>
      <template #footer>
        <el-row style="width: 100%;">
          <el-col :span="12">
            <el-button size="small" type="warning" @click="cancel">取消</el-button>
          </el-col>
          <el-col :span="12">
            <el-button size="small" type="primary" @click="confirm">确认</el-button>
          </el-col>
        </el-row>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {reactive, ref, type VNode, type VNodeProps, watch, computed} from "vue";
import {listProjectMembers, listProjectNotMembers, removeMember, saveMembers,getAttendanceMemberList} from "@/api/ProjectApi";
import {ElMessage, ElMessageBox} from "element-plus";
import {Female, Male} from "@element-plus/icons-vue";

const props = defineProps<{
  activeTab: string,
  divisionId: string
}>()

const loading = ref<boolean>(false)

const dialogVisible = ref<boolean>(false)

const pageSizes = ref([10, 20, 30, 40, 50]);

const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 1,
  limit: 10,
  extra: [],
});

const pageInfo = reactive<{
  totalCount: number,
  pageSize: number,
  totalPage: number,
  currPage: number,
  list: any[],
}>({
  totalCount: 0,
  pageSize: 0,
  totalPage: 0,
  currPage: 0,
  list: [],
});

const activeTab = ref('all');
const selectedUsers = ref<string[]>([]);

const userOptions = ref<any[]>([])

const realName = ref<string>("")

const attendanceOptions = ref<any[]>([]);

// 计算属性：获取当前应该显示的数据
const getDisplayData = computed(() => {
  if (activeTab.value === 'attendance') {
    // 合并打卡成员和已选成员的数据
    const attendanceMap = new Map(
        attendanceOptions.value.map(user => [user.userId, user])
    );

    // 从全部成员中找到已选但不在打卡成员中的用户
    const selectedMap = new Map(
        userOptions.value
            .filter(user => selectedUsers.value.includes(user.userId))
            .map(user => [user.userId, user])
    );

    // 合并两个 Map
    const combinedMap = new Map([...attendanceMap, ...selectedMap]);

    // 转换回数组
    return Array.from(combinedMap.values());
  }
  return userOptions.value;
});

const handleChange = (
    value: string[],
    direction: 'left' | 'right',
    movedKeys: string[]
) => {
  console.log('Transfer change:', {
    value,
    direction,
    movedKeys,
    source: activeTab.value
  });
  selectedUsers.value = value;
};

function handleCurrentChange(val: number) {
  form.page = val;
  getData();
}

function handleSizeChange(val: number) {
  form.limit = val;
  getData();
}

const openDialog = () => {
  selectedUsers.value = [];
  dialogVisible.value = true;

  listProjectNotMembers(props.divisionId).then((res) => {
    if (res.code == 200) {
      userOptions.value = res.list.map((val: any) => ({
        userId: val.userId,
        label: `${val.realName} (${val.username})`,
        username: val.username,
        realName: val.realName,
        deptId: val.deptId,
      }));
    }
  });

  getAttendanceMemberList(props.divisionId).then((res) => {
    if (res.code == 200) {
      attendanceOptions.value = res.list.map((val: any) => ({
        userId: val.userId,
        label: `${val.realName} (${val.username})`,
        username: val.username,
        realName: val.realName,
        deptId: val.deptId,
      }));
    }
  });
};

const cancel = () => {
  ElMessageBox.confirm(`取消将丢失已有数据`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    selectedUsers.value = [];
    dialogVisible.value = false;
  });
};

const confirm = () => {
  ElMessageBox.confirm(`总计${selectedUsers.value.length}名用户将加入该项目。`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    loading.value = true;
    saveMembers(props.divisionId, selectedUsers.value).then((res) => {
      loading.value = false;
      if (res.code == 200) {
        dialogVisible.value = false;
        ElMessage.success(`成功添加${res.num}名用户。`);
        getData();
      }
    });
  });
};

const filterMethod = (query: any, item: any) => {
  return item.realName.toLowerCase().includes(query.toLowerCase());
}

const remove = (userId: string) => {
  ElMessageBox.confirm(`该用户将被移除本项目。`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  }).then(() => {
    removeMember(props.divisionId, [userId]).then(res => {
      if (res.code == 200) {
        ElMessage.success("移除项目成员成功。")
        getData()
      }
    })
  })
}

function getData() {
  loading.value = true
  form.extra = []
  if (realName.value && realName.value.trim() != '') {
    form.extra.push({
      type: 'like',
      field: 'realName',
      value: realName.value
    })
  }
  listProjectMembers(props.divisionId, form).then((res) => {
    if (res.code === 200) {
      pageInfo.currPage = res.page.currPage;
      pageInfo.totalCount = res.page.totalCount;
      pageInfo.pageSize = res.page.pageSize;
      pageInfo.list = res.page.list;
    }
    loading.value = false
  })
}

watch(() => props.activeTab, () => {
  if (props.activeTab == 'member') {
    getData()
  }
}, {
  immediate: true
})
</script>

<style scoped lang="scss">
.pagination-container {
  background-color: #ffffff;
  z-index: 999;
  padding: 8px 10px;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  justify-content: end;
}

.el-dialog {
  :deep(.el-dialog__body) {
    padding: 10px 20px;
  }

  :deep(.el-dialog__footer) {
    padding: 10px 20px;
  }
}

.demo-tabs {
  margin: 15px 0;

  :deep(.el-tabs__content) {
    padding: 15px;
  }
}

:deep(.el-transfer) {
  width: 100%;
}
</style>