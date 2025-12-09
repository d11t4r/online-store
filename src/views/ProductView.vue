<!-- src/components/ProductPage.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const product = ref({
  id: 1,
  title: 'Sony Xperia 8 32Gb (черный)',
  price: '24 990',
  code: '1035',
  images: [
    '/photos/1.jpg',
    '/photos/2.jpg',
    '/photos/3.jpg',
    '/photos/4.jpg'
  ],
  description: 'Смартфон Sony Xperia 8 с впечатляющим дисплеем и мощным процессором. Идеальное решение для работы и развлечений.',
  characteristics: {
    'Экран': '6.0" IPS (1080x2520)',
    'Процессор': 'Qualcomm Snapdragon 630',
    'Память': '32 ГБ + microSD до 512 ГБ',
    'ОЗУ': '4 ГБ',
    'Камеры': '12 Мп + 8 Мп',
    'Фронтальная камера': '8 Мп',
    'Аккумулятор': '2760 мАч',
    'ОС': 'Android 9.0',
    'Связь': '4G LTE, Wi-Fi, Bluetooth 5.0',
    'Вес': '170 г'
  }
})

const currentImage = ref(0)
const quantity = ref(1)

const nextImage = () => {
  currentImage.value = (currentImage.value + 1) % product.value.images.length
}

const prevImage = () => {
  currentImage.value = currentImage.value === 0 ? product.value.images.length - 1 : currentImage.value - 1
}

const selectImage = (index: number) => {
  currentImage.value = index
}

const addToCart = () => {
  alert(`Добавлено в корзину: ${product.value.title} x${quantity.value}`)
}

onMounted(() => {
  console.log('Product ID:', route.params.id)
})
</script>

<template>
  <div class="container-fluid">
    <nav aria-label="Хлебные крошки" class="mt-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="/">Главная</a></li>
        <li class="breadcrumb-item"><a href="/">Каталог</a></li>
        <li class="breadcrumb-item"><a href="/">Мобильные телефоны</a></li>
        <li class="breadcrumb-item active" aria-current="page">{{ product.title }}</li>
      </ol>
    </nav>

    <div class="row">
      <div class="col-lg-6">
        <div class="product-gallery">
          <div class="main-image mb-3">
            <img
              :src="product.images[currentImage]"
              :alt="product.title"
              class="img-fluid rounded shadow-sm"
            >
          </div>

          <div class="slider-controls d-flex justify-content-between align-items-center mb-4">
            <button class="btn btn-outline-secondary" @click="prevImage">‹</button>

            <div class="thumbnails d-flex gap-2">
              <img
                v-for="(image, index) in product.images"
                :key="index"
                :src="image"
                :alt="'Изображение ' + (index + 1)"
                class="thumbnail img-fluid rounded"
                :class="{ active: currentImage === index }"
                @click="selectImage(index)"
              >
            </div>

            <button class="btn btn-outline-secondary" @click="nextImage">›</button>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="product-info">
          <h1 class="product-title mb-3">{{ product.title }}</h1>

          <p class="text-muted mb-4">Код товара: {{ product.code }}</p>

          <div class="price-section mb-4">
            <h2 class="text-primary mb-2">Цена: {{ product.price }} ₽</h2>
          </div>

          <div class="description mb-4">
            <h5>Описание</h5>
            <p class="text-muted">{{ product.description }}</p>
          </div>

          <div class="quantity-selector mb-4">
            <label class="form-label fw-bold">Количество:</label>
            <div class="d-flex align-items-center gap-3">
              <div class="input-group" style="width: 150px;">
                <button class="btn btn-outline-secondary" type="button" @click="quantity > 1 ? quantity-- : null">-</button>
                <input
                  type="number"
                  class="form-control text-center"
                  v-model.number="quantity"
                  min="1"
                  max="10"
                >
                <button class="btn btn-outline-secondary" type="button" @click="quantity < 10 ? quantity++ : null">+</button>
              </div>
            </div>
          </div>

          <div class="action-buttons mb-5">
            <button class="btn btn-primary btn-lg w-100 py-3" @click="addToCart">
              Добавить в корзину
            </button>
          </div>

          <div class="characteristics">
            <h4 class="mb-4">Характеристики</h4>
            <div class="table-responsive">
              <table class="table table-bordered">
                <tbody>
                  <tr v-for="(value, key) in product.characteristics" :key="key">
                    <td class="fw-bold bg-light" style="width: 30%;">{{ key }}</td>
                    <td>{{ value }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-gallery {
  position: sticky;
  top: 20px;
}

.main-image {
  text-align: center;
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
}

.main-image img {
  max-height: 400px;
  object-fit: contain;
}

.thumbnail {
  width: 60px;
  height: 60px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.thumbnail.active,
.thumbnail:hover {
  border-color: #007bff;
  transform: scale(1.1);
}

.thumbnails {
  flex: 1;
  justify-content: center;
}

.product-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
}

.price-section h2 {
  font-size: 2rem;
  font-weight: 700;
}

.characteristics table {
  border-radius: 8px;
  overflow: hidden;
}

.characteristics td {
  padding: 12px 15px;
  border-color: #dee2e6;
}

.slider-controls .btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.input-group .btn {
  width: 40px;
}

.action-buttons .btn {
  font-size: 1.1rem;
  font-weight: 600;
}
</style>