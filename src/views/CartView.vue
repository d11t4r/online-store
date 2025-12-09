<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'


//данные в корзине
type CartItem = {
  id: string
  title: string
  price: number
  quantity: number
}

const cartItems = ref<CartItem[]>([
  { id: '1', title: 'Sony Xperia 8 32Gb', price: 24990, quantity: 1 },
  { id: '2', title: 'Samsung Galaxy A54 128Gb', price: 31490, quantity: 1 },
  { id: '3', title: 'Apple iPhone 15 128Gb', price: 79990, quantity: 1 },
])

// Данные формы
const formData = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  delivery: 'courier', // 'courier' | 'pickup'
  comment: ''
})

//стоимость доставки
const deliveryCost = computed(() => formData.value.delivery === 'courier' ? 300 : 0)

//итоговая сумма
const subtotal = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
const total = computed(() => subtotal.value + deliveryCost.value)

//изменение количества в корзине
const updateQuantity = (id: string, delta: number) => {
  const item = cartItems.value.find(i => i.id === id)
  if (item) {
    item.quantity = Math.max(1, item.quantity + delta)
  }
}

const removeItem = (id: string) => {
  if (confirm('Удалить товар из корзины?')) {
    cartItems.value = cartItems.value.filter(i => i.id !== id)
  }
}

// Обработка отправки
const onSubmit = () => {
  if (!formData.value.name.trim() || !formData.value.phone.trim()) {
    alert('Пожалуйста, заполните обязательные поля: ФИО и Телефон')
    return
  }

  console.log('Заказ оформлен:', {
    ...formData.value,
    cartItems: cartItems.value,
    subtotal: subtotal.value,
    deliveryCost: deliveryCost.value,
    total: total.value
  })

  alert(`✅ Заказ на сумму ${total.value.toLocaleString('ru-RU')} ₽ принят!\nСпасибо за покупку!`)
  // router.push('/') // можно вернуться в каталог
}
</script>

<template>
  <div class="container py-4">
    <h1 class="mb-4">Корзина</h1>

    <!-- Таблица товаров -->
    <div class="table-responsive mb-4">
      <table class="table table-hover align-middle">
        <thead class="table-light">
          <tr>
            <th>Товар</th>
            <th class="text-end">Цена</th>
            <th class="text-center">Кол-во</th>
            <th class="text-end">Сумма</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cartItems" :key="item.id">
            <td>
              <div class="d-flex align-items-center">
                <div class="bg-light me-3" style="width: 50px; height: 50px; display: flex; align-items: center; justify-content: center">
                  📱
                </div>
                <span>{{ item.title }}</span>
              </div>
            </td>
            <td class="text-end">{{ item.price.toLocaleString('ru-RU') }} ₽</td>
            <td class="text-center">
              <div class="btn-group btn-group-sm" role="group">
                <button class="btn btn-outline-secondary" @click="updateQuantity(item.id, -1)">–</button>
                <span class="px-3 fw-bold">{{ item.quantity }}</span>

                <button class="btn btn-outline-secondary" @click="updateQuantity(item.id, +1)">+</button>
              </div>
            </td>
            <td class="text-end fw-bold">
              {{ (item.price * item.quantity).toLocaleString('ru-RU') }} ₽
            </td>
            <td class="text-end">

              <button class="btn btn-sm btn-outline-danger" @click="removeItem(item.id)">
                Удалить
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Форма оформления заказа -->
    <div class="card mb-4">
      <div class="card-header bg-primary text-white fw-bold">
        Оформление заказа
      </div>
      <div class="card-body">
        <!-- Способ доставки -->
        <div class="mb-3">
          <label class="fw-bold d-block">Способ доставки:</label>
          <div class="form-check mb-2">
            <input
              id="delivery-courier"
              v-model="formData.delivery"
              class="form-check-input"
              type="radio"
              value="courier"
            />
            <label class="form-check-label" for="delivery-courier">
              Курьером, 300 руб.
            </label>
          </div>
          <div class="form-check mb-2">
            <input
              id="delivery-pickup"
              v-model="formData.delivery"
              class="form-check-input"
              type="radio"
              value="pickup"
            />
            <label class="form-check-label" for="delivery-pickup">
              Самовывоз (бесплатно)
            </label>
          </div>
        </div>

        <!-- Поля формы -->
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">ФИО <span class="text-danger">*</span></label>
            <input
              v-model="formData.name"
              type="text"
              class="form-control"
              placeholder="Иванов Иван Иванович"
            />
          </div>
          <div class="col-md-6">
            <label class="form-label">Email</label>
            <input
              v-model="formData.email"
              type="email"
              class="form-control"
              placeholder="ivan@example.com"
            />
          </div>
          <div class="col-md-6">
            <label class="form-label">Телефон <span class="text-danger">*</span></label>
            <input
              v-model="formData.phone"
              type="tel"
              class="form-control"
              placeholder="+7 (999) 123-45-67"
            />
          </div>
          <div class="col-md-6">
            <label class="form-label">Адрес доставки</label>
            <input
              v-model="formData.address"
              type="text"
              class="form-control"
              placeholder="г. Челябинск, ул. Ленина, д. 1, кв. 21"
            />
          </div>
          <div class="col-12">
            <label class="form-label">Примечание</label>
            <textarea
              v-model="formData.comment"
              class="form-control"
              rows="3"
              placeholder="Дополнительная информация..."
            ></textarea>
          </div>
        </div>
      </div>
    </div>

    <!-- Итоги и кнопка -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="d-flex justify-content-between mb-2">
          <span>Товаров: {{ cartItems.reduce((s, i) => s + i.quantity, 0) }} шт.</span>
          <span>{{ subtotal.toLocaleString('ru-RU') }} ₽</span>
        </div>
        <div class="d-flex justify-content-between mb-2">
          <span>Доставка:</span>
          <span>{{ deliveryCost }} ₽</span>
        </div>
        <hr />
        <div class="d-flex justify-content-between fs-5 fw-bold">
          <span>Итого:</span>
          <span>{{ total.toLocaleString('ru-RU') }} ₽</span>
        </div>
      </div>
    </div>

    <!-- Кнопки -->
    <div class="d-flex gap-2">
      <RouterLink to="/" class="btn btn-outline-secondary flex-grow-1">
        ← Продолжить покупки
      </RouterLink>
      <button class="btn btn-success flex-grow-1" @click="onSubmit">
        Оформить заказ
      </button>
    </div>
  </div>
</template>

<style scoped>
.table td {
  vertical-align: middle;
}
.card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
</style>