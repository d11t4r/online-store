<!-- src/components/PhoneIndex.vue -->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  price: string | number
  productCode?: string
  productId?: number
}>(), {
  productCode: '1035',
  productId: 1
})

const emit = defineEmits<{
  (e: 'add-to-cart', product: { title: string; price: string | number }): void
}>()

const addToCart = () => {
  emit('add-to-cart', {
    title: props.title,
    price: props.price
  })
}
</script>

<template>
  <div class="card h-100 shadow-sm border-0 phone-card">
    <p class="fs-5 fw-bold text-center mb-2">
      <router-link :to="`/product/${productId}`" class="text-decoration-none text-dark">
        {{ title }}
      </router-link>
    </p>

    <div class="text-center mb-2">
      <router-link :to="`/product/${productId}`">
        <img
          src="/images/phone-index.jpg"
          class="img-fluid phone-image"
          alt="Телефон"
        />
      </router-link>
    </div>

    <p class="text-center mb-1">
      <router-link :to="`/product/${productId}`" class="link-primary text-decoration-none">
        подробнее...
      </router-link>
    </p>

    <p class="text-center fw-bold mb-2">
      Цена: <span class="text-primary">{{ price }} ₽</span>
    </p>

    <!-- Кнопка "Добавить в корзину" -->
    <div class="mt-auto text-center">
      <button
        class="btn btn-primary d-inline-flex align-items-center gap-2 px-3 py-2"
        @click="addToCart"
      >
        Добавить в корзину
      </button>
    </div>

    <!-- Иконки "Новинка" и "Лидер" -->
    <div class="d-flex justify-content-center gap-2 mt-3">
      <img src="/images/ico-cat-new.png" alt="Новинка" class="status-icon" />
      <img src="/images/ico-cat-lider.png" alt="Лидер продаж" class="status-icon" />
    </div>
  </div>
</template>

<style scoped>
.phone-card {
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 12px;
  transition: all 0.3s ease;
}

.phone-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
}

.phone-image {
  max-height: 160px;
  object-fit: contain;
}

.status-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.btn-primary {
  background-color: #007bff;
  border-color: #007bff;
  font-weight: 500;
}

.btn-primary:hover {
  background-color: #0056b3;
  border-color: #0056b3;
  transform: scale(1.05);
}

.text-primary {
  color: #007bff !important;
}

.link-primary {
  color: #007bff !important;
}

.link-primary:hover {
  color: #0056b3 !important;
  text-decoration: underline !important;
}
</style>