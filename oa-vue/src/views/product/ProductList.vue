<template>
  <div class="product-list">
    <!-- 视图切换按钮 -->
    <el-row style="width: 100%; justify-content: space-between">
      <div style="display: flex; gap: 10px;">
        <el-radio-group v-model="viewMode" class="view-toggle">
          <el-radio-button value="grid">
            <el-icon>
              <Grid/>
            </el-icon>
          </el-radio-button>
          <el-radio-button value="list">
            <el-icon>
              <Tickets/>
            </el-icon>
          </el-radio-button>
        </el-radio-group>
      </div>

      <div style="display: flex; gap: 10px;">
        <el-button
            :type="deleteMode ? 'danger' : 'primary'"
            @click="toggleDeleteMode"
        >
          <el-icon>
            <Minus/>
          </el-icon>
        </el-button>
        <el-button type="warning" @click="toAdd">
          <el-icon>
            <Plus/>
          </el-icon>
        </el-button>
      </div>
    </el-row>
    <div ref="scrollContainer" class="infinite-list" @scroll="handleScroll" v-loading="loading"
         style="width: 100%; height: 0; flex: 1; overflow-y: scroll">
      <transition tag="div" :name="transitionName">
        <el-row :gutter="20" class="product-container">
          <el-col
              v-for="product in pageInfo.list"
              :key="product.productId"
              :span="viewMode === 'grid' ? 6 : 24"
              class="product-item"
          >
            <ProductGridItem
                v-if="viewMode === 'grid'"
                :product="product"
                :delete-mode="deleteMode"
                style="height: 50vh"
                @delete="handleDeleteProduct"
                @detail="toDetail"
            />
            <ProductListItem
                v-else
                :product="product"
                :delete-mode="deleteMode"
                style="height: 32vh"
                @delete="handleDeleteProduct"
                @detail="toDetail"
            />
          </el-col>
          <el-text v-if="end" style="width: 100%; text-align: center">没有更多数据啦~</el-text>
        </el-row>
      </transition>
    </div>
    <!-- 使用不同的组件来展示不同视图 -->
  </div>
</template>

<script setup lang="ts">
import {ref, computed, watch, reactive, nextTick, onMounted} from 'vue';
import ProductGridItem from "@/views/product/components/ProductGridItem.vue";
import ProductListItem from "@/views/product/components/ProductListItem.vue";
import {useRouter} from "vue-router";
import {listProduct,deleteProduct} from "@/api/ProductApi";
import CustomTitle from "@/views/components/CustomTitle.vue";
import Storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import { ElMessageBox, ElMessage } from 'element-plus'

const $router = useRouter()

const props = defineProps<{
  active: string
}>()

const loading = ref(false)

const end = ref(false)

const scrollContainer = ref<HTMLElement | null>(null);

// 控制视图模式
const viewMode = ref('grid');

// 计算动画类名
const transitionName = computed(() => (viewMode.value === 'grid' ? 'grid-fade' : 'list-fade'));

// 商品数据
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

const toAdd = () => {
  Storage.set(Constants.STORAGE_PRODUCT_REMINDER_TAB, props.active)
  Storage.set(Constants.STORAGE_PRODUCT_REMINDER_MODEL, viewMode.value)
  $router.push('/home/product/add')
}

async function handleScroll() {
  if (loading.value) {
    return
  }
  loading.value = true;
  const container = scrollContainer.value;
  // 重新检查是否到达底部
  if (container && (container.scrollTop + container.clientHeight >= container.scrollHeight - 1)) {
    if (!end.value) {
      await getData()
    }
  }
  loading.value = false
}

async function getData() {
  let extra: any = null
  let limit: number = 10
  if (props.active == 'software') {
    extra = [{
      type: 'equal',
      field: 'productType',
      value: 1
    }]
  } else if (props.active == 'terminal') {
    extra = [{
      type: 'equal',
      field: 'productType',
      value: 2
    }]
  }
  if (viewMode.value == 'grid') {
    limit = 8
  } else if (viewMode.value == 'list') {
    limit = 10
  }
  const res = await listProduct({
    page: pageInfo.currPage + 1,
    limit: limit,
    extra: extra
  })
  if (res.code === 200) {
    pageInfo.currPage = res.page.currPage;
    pageInfo.totalCount = res.page.totalCount;
    pageInfo.pageSize = res.page.pageSize;
    pageInfo.totalPage = res.page.totalPage;
    pageInfo.list = [...pageInfo.list, ...res.page.list];
    if (pageInfo.currPage >= pageInfo.totalPage) {
      end.value = true
    }
  }
}

const toDetail = (productId: string) => {
  Storage.set(Constants.STORAGE_PRODUCT_REMINDER_TAB, props.active)
  Storage.set(Constants.STORAGE_PRODUCT_REMINDER_MODEL, viewMode.value)
  $router.push(`/home/product/detail/${productId}`);
}

watch(() => props.active, () => {
  if (props.active === 'software' || props.active == 'terminal') {
    pageInfo.currPage = 0
    pageInfo.totalPage = 0
    pageInfo.pageSize = 0
    pageInfo.totalCount = 0
    pageInfo.list = []
    end.value = false
    getData()
  }
}, {
  immediate: true,
})
onMounted(() => {
  let rememberData = Storage.get(Constants.STORAGE_PRODUCT_REMINDER_MODEL)
  if (rememberData) {
    viewMode.value = rememberData
  }
})

// 添加选中项的数组
const selectedProducts = ref<number[]>([])

// 添加删除方法
const handleDelete = () => {
  if (selectedProducts.value.length === 0) {
    ElMessage.warning('请选择要删除的产品')
    return
  }

  ElMessageBox.confirm(
      `确定要删除选中的 ${selectedProducts.value.length} 个产品吗？此操作不可恢复`,
      '警告',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
  ).then(async () => {
    try {
      const res = await deleteProduct(selectedProducts.value)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        // 重置页面数据
        pageInfo.currPage = 0
        pageInfo.list = []
        end.value = false
        selectedProducts.value = []
        // 重新加载数据
        await getData()
      }
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {
    // 取消删除操作
  })
}

// 在 script setup 中添加清除选择的方法
const clearSelection = () => {
  selectedProducts.value = [];
};

const deleteMode = ref(false);

const toggleDeleteMode = () => {
  deleteMode.value = !deleteMode.value;
};

const handleDeleteProduct = async (productId: number) => {
  try {
    await ElMessageBox.confirm(
        '确定要删除该产品吗？此操作不可恢复',
        '警告',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
    );

    const res = await deleteProduct([productId]);
    if (res.code === 200) {
      ElMessage.success('删除成功');
      // 重置页面数据
      pageInfo.currPage = 0;
      pageInfo.list = [];
      end.value = false;
      // 重新加载数据
      await getData();
    }
  } catch (error) {
    // 用户取消或删除失败
  }
};
</script>

<style scoped lang="scss">
.product-list {
  width: 100%;
  height: 100%;
  padding: 0;
  display: flex;
  flex-direction: column;

  .view-toggle {
    margin-bottom: 20px;
  }

  .product-container {
    width: 100%;
    height: 100%;
    //flex: 1;
    //overflow-y: scroll;
    display: flex;
    flex-wrap: wrap;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  .product-item {
    transition: all 0.5s ease;
    margin-bottom: 12px;
    min-height: 320px;

    &.grid-fade-enter-active,
    &.grid-fade-leave-active,
    &.list-fade-enter-active,
    &.list-fade-leave-active {
      transition: transform 0.5s, opacity 0.5s;
    }

    &.grid-fade-enter-from,
    &.list-fade-enter-from {
      opacity: 0;
      transform: translateY(20px);
    }

    &.grid-fade-enter-to,
    &.list-fade-enter-to {
      opacity: 1;
      transform: translateY(0);
    }

    &.grid-fade-leave-from,
    &.list-fade-leave-from {
      opacity: 1;
      transform: translateY(0);
    }

    &.grid-fade-leave-to,
    &.list-fade-leave-to {
      opacity: 0;
      transform: translateY(20px);
    }
  }
}
</style>
