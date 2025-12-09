<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  viewType?: 'grid' | 'list'
  sortBy?: string
}>()

const emit = defineEmits<{
  (e: 'update:view-type', value: 'grid' | 'list'): void
  (e: 'update:sort-by', value: string): void
}>()

const localViewType = ref(props.viewType || 'grid')
const localSortBy = ref(props.sortBy || 'popular')

const changeView = (type: 'grid' | 'list') => {
  localViewType.value = type
  emit('update:view-type', type)
}

const changeSort = (value: string) => {
  localSortBy.value = value
  emit('update:sort-by', value)
}

const viewTypes = [
  { id: 'grid', name: 'Сетка', icon: '⏹️' },
  { id: 'list', name: 'Список', icon: '📋' }
]

const sortOptions = [
  { value: 'popular', label: 'По популярности' },
  { value: 'price-asc', label: 'По возрастанию цены' },
  { value: 'price-desc', label: 'По убыванию цены' },
  { value: 'newest', label: 'Сначала новые' }
]
</script>

<template>
  <div class="product-filters bg-light p-3 border-bottom rounded">
    <div class="row align-items-center g-2">
      <!-- Вид отображения -->
      <div class="col-md-6">
        <span class="fw-bold me-2">Вид:</span>
        <div class="btn-group" role="group">
          <button
            v-for="view in viewTypes"
            :key="view.id"
            type="button"
            class="btn btn-outline-secondary btn-sm"
            :class="{ active: localViewType === view.id }"
            @click="changeView(view.id as 'grid' | 'list')"
          >
            {{ view.icon }} {{ view.name }}
          </button>
        </div>
      </div>

      <!-- Сортировка -->
      <div class="col-md-6">
        <div class="d-flex align-items-center">
          <span class="fw-bold me-2">Сортировка:</span>
          <select
            class="form-select form-select-sm"
            :value="localSortBy"
            @change="(e) => changeSort((e.target as HTMLSelectElement).value)"
          >
            <option
              v-for="option in sortOptions"
              :key="option.value"
              :value="option.value"
            >
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-filters {
  background-color: #fafafa;
}
</style>