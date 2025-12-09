<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
</script>

<template>
  <DataWithTitle buttonTitle="Выбор по параметрам">
    <form class="p-3">
      <p class="ms-2  mb-2 fw-bold">Стоимость:</p>
      <div class="row m-2 mb-4 text-nowrap">
        <div class="col-6">
          от <input class="form-control form-control-sm" type="text" name="start-price">
        </div>
        <div class="col-6">
          до <input class="form-control form-control-sm" type="text" name="end-price">
        </div>
        <div class="col-2">руб.</div>
      </div>

      <p class="ms-2 mb-2 fw-bold">Бренд:</p>
      <select class="form-select mb-3">
        <option>Alcatel</option>
        <option>Mitsubishi</option>
        <option>Motorola</option>
        <option>Nokia</option>
        <option>Samsung</option>
      </select>

      <div class="text-center">
        <button type="submit" class="btn btn-outline-primary w-100">Найти</button>
      </div>
    </form>
  </DataWithTitle>
</template>