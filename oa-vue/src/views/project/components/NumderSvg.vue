<template>
  <div class="svg-number">
    <svg
        v-for="(digit, index) in digits"
        :key="index"
        width="20%"
        height="80%"
        viewBox="0 0 30 50"
        xmlns="http://www.w3.org/2000/svg"
    >
      <path
          :d="getPathByNumber(digit)"
          :stroke="color"
          stroke-width="6"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  number: number | string;
  color?: string;
}

const props = withDefaults(defineProps<Props>(), {
  color: '#333333'
});

const digits = computed(() => {
  return String(props.number).split('');
});

const numberPaths = {
  '0': 'M 7 7 L 23 7 L 23 43 L 7 43 L 7 7',
  '1': 'M 15 7 L 15 43',
  '2': 'M 7 7 L 23 7 L 23 25 L 7 25 L 7 43 L 23 43',
  '3': 'M 7 7 L 23 7 L 23 43 L 7 43 M 7 25 L 23 25',
  '4': 'M 7 7 L 7 25 L 23 25 M 23 7 L 23 43',
  '5': 'M 23 7 L 7 7 L 7 25 L 23 25 L 23 43 L 7 43',
  '6': 'M 23 7 L 7 7 L 7 43 L 23 43 L 23 25 L 7 25',
  '7': 'M 7 7 L 23 7 L 23 43',
  '8': 'M 7 7 L 23 7 L 23 43 L 7 43 L 7 7 M 7 25 L 23 25',
  '9': 'M 23 43 L 23 7 L 7 7 L 7 25 L 23 25'
};

const getPathByNumber = (digit: string) => {
  return numberPaths[digit as keyof typeof numberPaths] || '';
};
</script>

<style scoped>
.svg-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  width: 100%;
  height: 100%;
}

svg {
  transition: all 0.3s ease;
  width: 1.5em; /* 使用 em 单位，可以相对父容器大小变化 */
  height: 2.0em; /* 调整高度 */
}

.svg-number:hover path {
  stroke: #409EFF;
}
</style>