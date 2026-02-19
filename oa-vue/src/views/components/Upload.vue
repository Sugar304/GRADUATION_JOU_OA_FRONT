<template>
  <input type="file" ref="input" id="upload-file" :accept="accept"
         :multiple="multiple" @change="handleChange" style="display: none">
  <slot name="default" :trigger="upload">
    <el-button type="primary" @click="upload()">上传附件</el-button>
  </slot>

</template>

<script setup lang="ts">
import {onMounted, ref, watch} from "vue";

const props = withDefaults(defineProps<{
  buttonText?: string;
  accept?: string;
  multiple?: boolean;
  beforeUpload?: (file: File) => boolean | Promise<boolean>;
}>(), {
  buttonText: 'upload',
  accept: '',
  multiple: false,
  beforeUpload: (file: File) => true
});

const emit = defineEmits<{
  (e: 'file-selected', files: FileList): void;
}>();

const input = ref<HTMLDivElement | null>(null)

const upload = () => {
  input.value?.click()
}

const handleChange = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  const files = input.files;
  if (files) {
    for (const file of files) {
      const canUpload = await props.beforeUpload?.(file);
      if (canUpload) {
        emit('file-selected', files);
      } else {
        break;
      }
    }
  }
}

onMounted(() => {
})
</script>

<style scoped lang="scss">

</style>