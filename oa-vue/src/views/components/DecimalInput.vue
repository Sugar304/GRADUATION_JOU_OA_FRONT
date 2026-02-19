<template>
  <el-input
      :model-value="inputStr"
      @input="onInput"
      :placeholder="placeholder"
      :disabled="disabled"
      :clearable="clearable"
  />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import Decimal from 'decimal.js'

const props = defineProps<{
  modelValue: Decimal | null | undefined
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', val: Decimal | null): void
}>()

// 🌸 中间显示状态，防止输入中断
const inputStr = ref('')

// 同步外部值 → 显示字符串
watch(
    () => props.modelValue,
    (val) => {
      inputStr.value = val instanceof Decimal ? val.toFixed() : ''
    },
    { immediate: true, deep: true }
)

// 输入监听
function onInput(val: string) {
  const valid = /^-?\d*(\.\d*)?$/.test(val)
  if (!valid && val !== '') return

  inputStr.value = val

  try {
    if (val !== '') {
      emits('update:modelValue', new Decimal(val))
    } else {
      emits('update:modelValue', null)
    }
  } catch {
    emits('update:modelValue', new Decimal(100))
  }
}
</script>
