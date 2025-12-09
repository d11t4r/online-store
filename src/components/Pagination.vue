<script setup lang="ts">
import { ref } from 'vue'

const currentPage = ref(1)
const totalPages = ref(5)

const changePage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <nav aria-label="Навигация по страницам">
    <ul class="pagination justify-content-center mt-4">
      <!-- Стрелка назад -->
      <li class="page-item" :class="{ disabled: currentPage === 1 }">
        <a class="page-link" href="#" @click.prevent="changePage(currentPage - 1)">
          &laquo;
        </a>
      </li>

      <!-- Номера страниц -->
      <li
        v-for="page in totalPages"
        :key="page"
        class="page-item"
        :class="{ active: currentPage === page }"
      >
        <a class="page-link" href="#" @click.prevent="changePage(page)">
          {{ page }}
        </a>
      </li>

      <!-- Стрелка вперед -->
      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
        <a class="page-link" href="#" @click.prevent="changePage(currentPage + 1)">
          &raquo;
        </a>
      </li>
    </ul>
  </nav>
</template>