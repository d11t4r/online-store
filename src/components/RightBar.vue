<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
import { useCartStore} from '@/stores/cart'
import { ref } from 'vue'

const cartItems = ref<Array<{title: string, price: string}>>([])
const cartTotal = ref(0)

const openCart = () => {
  alert(`В корзине ${cartItems.value.length} товаров на сумму ${cartTotal.value} руб.`)
}

const openAuth = () => {
  alert('Открываем форму авторизации...')
}

// функция для добавления в корзину
const addToCart = (product: {title: string, price: string}) => {
  cartItems.value.push(product)
  cartTotal.value += parseInt(product.price.replace(/\s/g, ''))
}

defineExpose({
  addToCart
})
</script>

<template>
  <div class="right-sidebar">
    <!-- Авторизация -->
    <DataWithTitle title="Авторизация">
      <div class="p-2 text-center">
        <button class="btn btn-link p-0 border-0" @click="openAuth">
          <img src="/images/enter.jpg" alt="Войти" class="img-fluid">
        </button>
      </div>
    </DataWithTitle>

    <DataWithTitle title="Корзина">
      <div class="p-2 text-center">
        <p class="text-muted my-2 small" v-if="cartItems.length === 0">
          В корзине пусто
        </p>
        <div v-else>
          <p class="text-success my-2 small">
            Товаров: {{ cartItems.length }}
          </p>
          <p class="text-primary my-2 small">
            Сумма: {{ cartTotal }} руб.
          </p>
            <div v-if="cartItems.length > 0" class="mt-2">
              <RouterLink to="/cart" class="btn btn-success w-100 btn-sm">
                Оформить заказ
              </RouterLink>
            </div>
        </div>



      </div>
    </DataWithTitle>

    <!-- Фильтр по параметрам -->
    <DataWithTitle title="Выбор по параметрам">
      <form class="p-2">
        <p class="mb-2 fw-bold small">Стоимость:</p>
        <div class="row mb-3 text-nowrap align-items-center g-1">
          <div class="col-4">
            <div class="d-flex align-items-center">
              <span class="me-1 small">от</span>
              <input class="form-control form-control-sm" type="text" name="start-price">
            </div>
          </div>
          <div class="col-4">
            <div class="d-flex align-items-center">
              <span class="me-1 small">до</span>
              <input class="form-control form-control-sm" type="text" name="end-price">
            </div>
          </div>
          <div class="col-4 text-center small">руб.</div>
        </div>

        <p class="mb-2 fw-bold small">Бренд:</p>
        <select class="form-select form-select-sm mb-3">
          <option>Alcatel</option>
          <option>Mitsubishi</option>
          <option>Motorola</option>
          <option>Nokia</option>
          <option>Samsung</option>
        </select>

        <div class="text-center">
          <button type="submit" class="btn btn-outline-primary w-100 btn-sm">Найти</button>
        </div>
      </form>
    </DataWithTitle>
  </div>
</template>

<style scoped>
.right-sidebar {
  background-color: #f7f7f7;
  height: 100%;
}

.btn-link:hover {
  opacity: 0.8;
  transform: scale(1.05);
  transition: all 0.2s ease;
}

img {
  max-width: 100%;
  height: auto;
}
</style>