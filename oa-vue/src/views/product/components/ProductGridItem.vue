<template>
  <el-card shadow="hover" class="grid-item-card">
    <div class="product-image-wrapper">
      <img :src="getImg(product.productIcon)" alt="product image" class="product-image" />
    </div>
    <div class="product-info">
      <h4 class="product-name">{{ product.productName }}</h4>
      <el-text line-clamp="4">
        {{ product.brief }}
      </el-text>
      <el-button
          :type="deleteMode ? 'danger' : 'primary'"
          class="product-button"
          @click="handleClick"
      >
        {{ deleteMode ? '删除' : '详情' }}
      </el-button>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import {getImg} from "@/api/FileApi";

const props = defineProps({
  product: {
    type: Object as () => {
      productId: number;
      productIcon: string;
      productName: string;
      productType: number;
      brief: string;
      rotate: string[];
      specificity: string;
    },
    required: true,
  },
  deleteMode: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['delete', 'detail']);

const handleClick = () => {
  if (props.deleteMode) {
    emit('delete', props.product.productId);
  } else {
    emit('detail', props.product.productId);
  }
};
</script>

<style scoped lang="scss">

.grid-item-card {
  overflow: hidden;
  border-radius: 12px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }

  :deep(.el-card__body) {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .product-image-wrapper {
    width: 100%;
    height: 80%;
    overflow: hidden;
    border-bottom: 1px solid #ddd;
    border-radius: 12px 12px 0 0;

    .product-image {
      width: 100%;
      height: auto;
      display: block;
      transition: transform 0.3s ease;

      &:hover {
        transform: scale(1.1);
      }
    }
  }

  .product-info {
    padding: 15px;
    text-align: center;
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .product-name {
      margin-bottom: 10px;
      font-size: 1.5em;
      font-weight: bold;
    }

    .product-description {
      font-size: 14px;
      color: #666;
      margin-bottom: 15px;
    }

    .product-button {
      font-size: 14px;
      padding: 5px 20px;
      margin-top: 10px;
    }
  }
}
</style>
