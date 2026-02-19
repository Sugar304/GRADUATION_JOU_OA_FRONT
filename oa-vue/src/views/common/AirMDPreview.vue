<template>
  <MdPreview :editorId="id" :modelValue="props.modelValue" />
<!--  <MdCatalog :editorId="id" :scrollElement="scrollElement" />-->
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MdPreview, MdCatalog } from 'md-editor-v3';
import 'md-editor-v3/lib/preview.css';

const props = defineProps<{
  modelValue: string
}>()

const id = 'preview-only';
// const scrollElement = document.documentElement;
</script>

