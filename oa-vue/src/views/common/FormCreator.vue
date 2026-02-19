<template>
  <div class="form-design">
    <fc-designer ref="designer" height="100vh" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import FcDesigner from "@form-create/designer";
const fApi = ref({});
const options = {
  onSubmit: (formData: any) => {
    alert(JSON.stringify(formData));
  },
  resetBtn: true,
};
const rule = [
  {
    type: 'input',
    field: 'goods_name',
    title: '商品名称',
    value: 'form-create',
  },
  {
    type: 'checkbox',
    field: 'label',
    title: '标签',
    value: [0, 1, 2, 3],
    options: [
      { label: '好用', value: 0 },
      { label: '快速', value: 1 },
      { label: '高效', value: 2 },
      { label: '全能', value: 3 },
    ],
  },
];
</script>

<style>
.form-design {
  width: 100vw;
  height: 100vh;
}
</style>