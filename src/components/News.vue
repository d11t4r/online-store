<script setup lang="ts">
// Логика новостей будет добавлена позже
</script>

<template>
  <div class="news border-2 border-top">
    <a class="fw-bold fs-5   p-1 title-bg list-group-item">Новости</a>
    <p>
      <span class="d-inline p-1">24.03.2012</span><br/>
      <a href="#" class="link-secondary">Поступили в продажу новые телефоны sumsung</a>
    </p>
    <p>
      <span class="d-inline p-1">24.03.2012</span><br/>
      <a href="#" class="link-secondary">Подарки всем купившим apple iphone 4s</a>
    </p>
    <a href="#" class="bg-secondary-subtle btn p-2 link-secondary text-nowrap news-arh border-1 border-white">
      Архив новостей
    </a>
  </div>
</template>

<style scoped>
.news {

}
.title-bg {
  background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important;
  color: #ffffff !important;
  display: block;
}
.d-inline {
  background: #e7e7e7;
  color: #7f7e7e;
  font-size: 10px
}
</style>