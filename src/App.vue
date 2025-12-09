<!-- src/App.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

import Header from './components/Header.vue'
import ToolBar from './components/ToolBar.vue'
import LeftBar from './components/LeftBar.vue'
import RightBar from './components/RightBar.vue'
import Footer from './components/Footer.vue'
import PhoneIndex from './components/PhoneIndex.vue'
import ProductFilters from './components/ProductFilters.vue'
import Pagination from './components/Pagination.vue'

const route = useRoute()
const rightBarRef = ref<InstanceType<typeof RightBar> | null>(null)

// Тип товара
type Product = {
  id: string
  title: string
  price: string
  code: string
}

// Данные товаров
const products = ref<Product[]>([
  { id: '1', title: 'Sony Xperia 8 32Gb', price: '24 990', code: '1035' },
  { id: '2', title: 'Samsung Galaxy A54 128Gb', price: '31 490', code: '1036' },
  { id: '3', title: 'Apple iPhone 15 128Gb', price: '79 990', code: '1037' },
  { id: '4', title: 'Xiaomi Redmi Note 12 64Gb', price: '18 790', code: '1038' },
  { id: '5', title: 'Nokia G22 64Gb', price: '15 290', code: '1039' },
  { id: '6', title: 'Motorola Edge 40 128Gb', price: '34 560', code: '1040' },
])

// Управление отображением и сортировкой
const viewType = ref<'grid' | 'list'>('grid')
const sortBy = ref<'popular' | 'price-asc' | 'price-desc' | 'newest'>('popular')

// Сортировка
const sortedProducts = computed(() => {
  const list = [...products.value]

  const parsePrice = (p: string): number => parseFloat(p.replace(/\s/g, ''))

  switch (sortBy.value) {
    case 'price-asc':
      return list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
    case 'price-desc':
      return list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price))
    case 'newest':
      return list.reverse()
    case 'popular':
    default:
      return list
  }
})

// Обработчик добавления в корзину
const handleAddToCart = (product: Pick<Product, 'title' | 'price'>) => {
  if (rightBarRef.value) {
    rightBarRef.value.addToCart(product)
  }
}

// Проверка главной страницы
const isHomePage = () => {
  return route.name === 'home' || route.path === '/'
}
</script>

<template>
  <div>
    <!-- Шапка и меню -->
    <Header />
    <ToolBar />

    <div v-if="isHomePage()" class="container-fluid">

      <nav aria-label="Хлебные крошки">
        <ol class="breadcrumb m-2 ms-3">
          <li class="breadcrumb-item"><a href="#">Главная</a></li>
          <li class="breadcrumb-item"><a href="#">Каталог</a></li>
          <li class="breadcrumb-item active" aria-current="page">Мобильные телефоны</li>
        </ol>
      </nav>

      <div class="row g-0">
        <!-- Левая панель -->
        <div class="col-xl-2 col-lg-3 col-md-3 p-0 bg-light">
          <LeftBar />
        </div>

        <!-- Центр: товары -->
        <div class="col-xl-8 col-lg-6 col-md-6 p-2">
          <div class="catalog-index">
            <!-- Фильтры -->
            <ProductFilters
              v-model:view-type="viewType"
              v-model:sort-by="sortBy"
            />

            <!-- Заголовок -->
            <p class="text-center p-3 mb-3 border-bottom">
              <img src="/images/lider-sale.jpg" alt="Лидеры продаж" class="img-fluid" style="max-height: 40px;" />
            </p>

            <template v-if="viewType === 'grid'">
              <div class="row g-2">
                <div
                  v-for="product in sortedProducts"
                  :key="product.id"
                  class="col-xl-4 col-lg-6 col-md-6 col-sm-6"
                >
                  <PhoneIndex
                    :title="product.title"
                    :price="product.price"
                    :product-code="product.code"
                    :product-id="Number(product.id)"
                    @add-to-cart="handleAddToCart"
                  />
                </div>
              </div>
            </template>

            <template v-else>
              <div class="list-group">
                <RouterLink
                  v-for="product in sortedProducts"
                  :key="product.id"
                  :to="`/product/${product.id}`"
                  class="list-group-item list-group-item-action d-flex align-items-center p-3 text-decoration-none border rounded-2 mb-2"
                  style="background-color: #f9f9f9"
                >
                  <!-- Изображение -->
                  <div class="me-3" style="width: 80px; height: 80px; flex-shrink: 0">
                    <img
                      src="/images/phone-index.jpg"
                      alt="Телефон"
                      class="img-fluid"
                      style="object-fit: contain; width: 100%; height: 100%"
                    />
                  </div>

                  <!-- Основная информация -->
                  <div class="flex-grow-1">
                    <h6 class="mb-1 fw-bold text-dark">{{ product.title }}</h6>
                    <small class="text-muted d-block">Код: {{ product.code }}</small>
                    <div class="d-flex align-items-center mt-1">
                    </div>
                  </div>

                  <!-- Статусы + кнопка -->
                  <div class="d-flex flex-column align-items-end ms-3">
                    <div class="d-flex gap-1 mb-2">
                      <img src="/images/ico-cat-new.png" alt="Новинка" class="status-icon" />
                      <img src="/images/ico-cat-lider.png" alt="Лидер" class="status-icon" />
                    </div>
                    <button
                      class="btn btn-primary btn-sm d-flex align-items-center gap-1"
                      @click.stop="handleAddToCart(product)"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M0 2.5A1.5 1.5 0 0 1 1.5 1H5a.5.5 0 0 1 .354.146l2 2H14.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H2a1.5 1.5 0 0 1-1.5-1.5v-9zM1 2.5v9a.5.5 0 0 0 .5.5h12a.5.5 0 0 0 .5-.5V6H7.354a.5.5 0 0 1-.354-.146L5 3.5H1.5a.5.5 0 0 0-.5.5z"/>
                        <path d="M4 5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM8 5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM12 5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>
                      </svg>
                      В корзину
                    </button>
                  </div>
                </RouterLink>
              </div>
            </template>

            <!-- Пагинация -->
            <Pagination class="mt-4" />
          </div>
        </div>

        <!-- Правая панель -->
        <div class="col-xl-2 col-lg-3 col-md-3 p-0 bg-light">
          <RightBar ref="rightBarRef" />
        </div>
      </div>

      <Footer />
    </div>

    <!-- Остальные страницы -->
    <RouterView v-else />
  </div>
</template>

<style scoped>
.catalog-index {
  background-color: #ffffff;
  min-height: 600px;
}

.container-fluid {
  overflow-x: hidden;
}

/* Стили для списка */
.status-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.list-group-item-action:hover {
  background-color: #f0f0f0 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
</style>