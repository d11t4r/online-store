<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
import News from './News.vue'
import List from './List.vue'
</script>

<template>
  <div class="list-group p0">
    <DataWithTitle title="Каталог">
      <a href="#" class="nav-new border-0 list-group-item list-group-item-action">
        <img src="/images/new-nav.jpg" alt="Новинки">
        Новинки
      </a>
      <a href="#" class="nav-lider border-0 list-group-item list-group-item-action">
        <img src="/images/lider-nav.jpg" alt="Лидеры продаж">
        Лидеры продаж
      </a>
      <a href="#" class="nav-sale border-0 list-group-item list-group-item-action">
        <img src="/images/sale-nav.jpg" alt="Распродажа">
        Распродажа
      </a>
      <a href="#" class="fw-bold left-main list-group-item list-group-item-action">
        Мобильные телефоны
      </a>
    </DataWithTitle>

    <ul class="disc-marker">
      <li>
        <a href="#" class="link-dark link-underline link-underline-opacity-0">Alcatel</a>
        <ul class="marker-none">
          <li> - <a href="#" class="link-dark link-underline link-underline-opacity-0">Слайдеры</a></li>
          <li> - <a href="#" class="link-dark link-underline link-underline-opacity-0">Сенсоры</a></li>
          <li> - <a href="#" class="link-dark link-underline link-underline-opacity-0">Раскладушки</a></li>
          <li> - <a href="#" class="link-dark link-underline link-underline-opacity-0">Моноблок</a></li>
        </ul>
      </li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Mitsubishi</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Motorola</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Nokia</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Samsung</a></li>
      <li><a href="#" class="link-dark link-underline link-underline-opacity-0">Sony Ericsson</a></li>
    </ul>

    <News />

    <List title="Способы оплаты">
      <ul class="marker-none">
        <li> - <a href="#" class="link-secondary">Наличный расчёт</a></li>
        <li> - <a href="#" class="link-secondary">Пластиковой картой</a></li>
        <li> - <a href="#" class="link-secondary">Безналичный расчёт</a></li>
        <li> - <a href="#" class="link-secondary">Кредит</a></li>
      </ul>
    </List>

    <List title="Способы доставки">
      <ul class="marker-none">
        <li> - <a href="#" class="link-secondary">Самовывоз</a></li>
        <li> - <a href="#" class="link-secondary">Курьерская доставка</a></li>
        <li> - <a href="#" class="link-secondary">Почтовая доставка</a></li>
      </ul>
    </List>

    <List title="Статьи и обзоры">
      <ul class="marker-none">
        <li> - <a href="#" class="link-secondary">Как выбрать мобильный телефон?</a></li>
        <li> - <a href="#" class="link-secondary">Эксплуатация телефона</a></li>
        <li> - <a href="#" class="link-secondary">Вопросы и ответы</a></li>
      </ul>
    </List>
  </div>
</template>

<style scoped>
.list-group,
.list-group-item {
  background-color: #f7f7f7 !important;
}
.list-group {
  margin-left: 15px !important;
}
.left-main {
  background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important;
  color: #ffffff !important;
}
.disc-marker {
  list-style: none;
  list-style-image: url('/images/disc.gif');
}
.marker-none {
  list-style: none;
  padding-left: 1rem;
}
</style>