<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="p-2 list border-2 border-top">
    <span class="fs-5">{{ title }}</span>
    <slot />
  </div>
</template>

<style scoped>
.list {
  margin: 0 15px 15px 15px;
}
</style>