<template>
  <el-card shadow="hover" class="list-item-card">
    <div class="product-content">
      <img :src="getImg(product.productIcon)" alt="product image" class="product-image" />
      <div class="product-info">
        <h4 class="product-name">{{ product.productName }}</h4>
        <p class="product-description">{{ product.brief }}</p>
        <el-button
            :type="deleteMode ? 'danger' : 'primary'"
            class="product-button"
            @click="handleClick"
        >
          {{ deleteMode ? '删除' : '详情' }}
        </el-button>
      </div>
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

<style lang="scss">
.list-item-card {
  overflow: hidden;
  border-radius: 12px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }

  .product-content {
    display: flex;
    align-items: center;
    padding: 15px;

    .product-image {
      width: 150px;
      height: 150px;
      object-fit: cover;
      margin-right: 15px;
      transition: transform 0.3s ease;

      &:hover {
        transform: scale(1.1);
      }
    }

    .product-info {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      .product-name {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 10px;
      }

      .product-description {
        font-size: 14px;
        color: #666;
        margin-bottom: 15px;
      }

      .product-button {
        font-size: 14px;
        padding: 5px 20px;
        align-self: flex-start;
      }
    }
  }
}
</style>
