<template>
  <el-col class="content">
    <el-table :data="updatedRoleUser" style="width: 100%; margin-top: 10px">
      <el-table-column
          prop="realName"
          label="用户"
          align="left"
          min-width="300"
      >
      </el-table-column>

      <el-table-column
          prop="roleId"
          label="信息"
          align="center"
          min-width="50"
      >
        <template v-slot:default="scope">
          <!--          <el-tooltip
                        :content="aaaa"
                        class="box-item"
                        effect="light"
                        placement="left-start"
                        trigger="hover"
                    >
                      <el-button @mouseenter="handleMouseEnter()" >
                        简要信息
                      </el-button>
                    </el-tooltip>-->

          <span class="trigger" @mouseenter="handleMouseEnter(scope.$index) "
                @mouseleave="handleMouseLeave(scope.$index)">
            <el-button>简要信息</el-button>
          </span>

          <!-- 自定义的 tooltip 组件 -->
          <transition name="fade" >
            <div v-if="scope.row.isShow" class="custom-tooltip">
              <!-- 在这里插入你的自定义组件 -->
              <el-col>
                <el-row>
                  <el-text>部门：</el-text>
                  <el-text>{{ getDeptName( scope.row.deptId )}}</el-text>
                </el-row>
                <el-row>
                  <el-text>性别：</el-text>
                  <el-text>{{ scope.row.gender === 1 ? '男' : '女'}}</el-text>
                </el-row>
                <el-row>
                  <el-text>年龄：</el-text>
                  <el-text>{{ scope.row.age }}</el-text>
                </el-row>
              </el-col>
            </div>
          </transition>
        </template>
      </el-table-column>

      <el-table-column
          prop="roleId"
          label="操作"
          align="center"
          min-width="50"
      >
        <template v-slot:default="scope">
          <el-row style="width: 100%; display: flex; justify-content: center">
            <el-button @click="deleteRoleUser(scope.$index)" style="margin-right: 5px">删除</el-button>
            <el-row>
              <el-button>
                <template v-slot:default>
                  详情
                  <el-icon><ArrowRight /></el-icon>
                </template>
              </el-button>

            </el-row>
          </el-row>
        </template>
      </el-table-column>
    </el-table>
  </el-col>
</template>

<script setup lang="ts">
import {UserView} from "@/model/entity/UserEntity";
import {ref, watch} from "vue";
import {ArrowRight} from "@element-plus/icons-vue";
import { infoUser } from "@/api/UserApi";
import {deleteUser, getUser} from "@/api/RoleApi";
import {ElMessage} from "element-plus";

const props = defineProps<{
  roleUser: any[];
  deptOptions: any[]
}>();

const updatedRoleUser = ref<any>(null);

const emit = defineEmits(['getUserData'])

function handleMouseEnter(index: number) {
  updatedRoleUser.value[index].isShow = true;
  infoUser(updatedRoleUser.value[index].userId).then((res) => {
    if (res.code === 200) {
      updatedRoleUser.value[index] = {
        ...updatedRoleUser.value[index],
        deptId: res.user.deptId,
        gender: res.user.gender,
        age: res.user.age,
      }
    }
  })
}

function handleMouseLeave(index: number) {
  updatedRoleUser.value[index].isShow = false
}

function deleteRoleUser(index: number) {
  const deleteParam = {
    roleId: updatedRoleUser.value[index].roleId,
    userId: updatedRoleUser.value[index].userId,
  }
  deleteUser(deleteParam).then((res) => {
    if (res.code === 200) {
      emit('getUserData');
      ElMessage.success({
        message: "删除用户成功"
      })
    }
  })
}

/*const deptOptions = ref<{
  deptId: string;
  deptName: string;
  deptType: number;
  brief: string;
  superId: string;
}[]
>([]);*/

function getDeptName(deptId: string) {
  const dept = props.deptOptions.find(item => item.deptId === deptId);
  return dept ? dept.deptName : '部门信息不存在'; // 如果没有找到，显示默认信息
}

watch(() => props.roleUser, () => {
  // 创建一个新数组，其中每个元素都添加了 { isShow: false }
  updatedRoleUser.value = props.roleUser.map(user => {
    // 返回一个新对象，其中包含原始用户数据和新的 isShow 属性
    return {
      ...user, // 使用扩展运算符来复制原始用户数据
      isShow: false // 添加新的 isShow 属性，并设置默认值为 false
    };
  });
})

</script>

<style scoped lang="scss">

.trigger {
  display: inline-block;
  position: relative;
}

.custom-tooltip {
  position: absolute;
  z-index: 1000;
  background: #fff;
  border: 1px solid #dcdfe6;
  padding: 10px;
  top: -1px; /* 根据需要调整位置 */
  left: -150px;
  white-space: nowrap;
  border-radius: 10%;
}

/* 定义淡入淡出动画 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */
{
  opacity: 0;
}

</style>