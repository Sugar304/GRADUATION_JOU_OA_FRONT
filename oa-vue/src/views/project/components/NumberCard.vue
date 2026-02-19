<template>
  <div class="statistic-card" :class="{ 'is-active': isActive }" style="width: 700px; height: 80px">
    <div class="card-content">
      <div class="number-section">
        <div class="label" style="width: 100%; height: 40%;color: #999999; display: flex; flex-direction: row; justify-content: center;"
             v-if="label !='' && label!=null && label!=undefined"
        >
          {{ label }}
        </div>
        <div class="number" style="width: 100%; height: 60%;color: #999999; display: flex; flex-direction: row; justify-content: center;">
          <number-svg :number="number" style="width: 20%; height: 80%;":color="numberColor" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import NumberSvg from './NumderSvg.vue';

interface Props {
  number: number;
  label?: string|null;
  isActive?: boolean;
  width?: string;
  numberColor?: string;
  labelColor?: string;
  numberSize?: string;
}

withDefaults(defineProps<Props>(), {
  isActive: false,
  width: '700px',
  numberColor: '#409eff',
  labelColor: '#999999',
  numberSize: '30px',
  progressPercentage: 50
});
</script>

<style scoped>
.statistic-card {
  padding: 5px;
  border-radius: 4px;
  background: #fff;
  width: 100%;
  height: 100%;
}

.card-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
}

.number-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
}

.label {
  font-size: 12px;
  margin-bottom: 4px;
}

.number {
  font-family: DIN-Bold, Arial, sans-serif;
  font-weight: 700;
  line-height: 1;
  transition: color 0.3s ease;
  cursor: pointer;
}

.is-active {
  background: #f0f7ff;
}
</style>