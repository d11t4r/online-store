<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div>
    <a class="fs-4 p-1 title list-group-item" aria-current="true">
      {{ title }}
    </a>
    <slot/>
  </div>
</template>

<style scoped>
.title {
  background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important;
  color: #ffffff !important;
  display: block;
}
</style>