<script setup lang="ts">
import { ref } from 'vue'

const search = ref('')

function find(event) {
  alert(`Hello ${search.value}!`)
}
</script>

<template>
   <div class="input-group justify-content-end">
     <input class="border-1 border-light-subtle rounded-start-2" v-model="search" placeholder="Что вы хотите купить?" />
     <button variant="primary" class="me-2 border-1 border-light-subtle rounded-end-1" @click="find">
       Найти
     </button>
   </div>
</template>

<style>
input {
  width: 70%
}
</style>
