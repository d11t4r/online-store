<script lang="ts">

</script>

<template>
  <div class="btn-group d-flex" role="group" aria-label="Главное меню интернет-магазина">
    <a href="#" class="active menu btn btn-primary">Главная</a>
    <a href="#" class="menu btn btn-primary">О магазине</a>
    <a href="#" class="menu btn btn-primary">Оплата и доставка</a>
    <a href="#" class="menu btn btn-primary">Покупка в кредит</a>
    <a href="#" class="menu btn btn-primary">Контакты</a>
  </div>
</template>

<style>
  .menu {
    background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important;
  }
  .menu.active {
    background: #01496f url('/images/menu-bg-light.png') !important;
    border-left: 1px solid #01496f;
    border-right: 1px solid #01496f;
  }
</style>

