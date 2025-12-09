<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Search from './Search.vue'
</script>

<template>
    <div class="row mb-3 py-1">
      <div class="col-2">
      <RouterLink to="/">
        <img class="logo" src="/images/logo.jpg " style="margin-top: 40px;" alt="Интернет-магазин сотовых телефонов"/>
       </RouterLink>
      </div>
      <div class="center col-5">
        <img class="slogan" style="margin-top: 65px;" src="/images/slogan.jpg" />
      </div>
      <div class="col">
         <div class="head-contact float-end m-2">
          <div class="contact-card bg-light border border-light-subtle rounded-bottom-3 text-end p-2 pe-5 ps-3">
            <div class="contact-content">
              <div class="contact-item mb-2">
                <p class="contact-text mb-1 small">
                  <strong class="fs-6 fw-normal">Телефон:</strong><br />
                  <span class="fs-4 fw-bold text-primary">8 (800) 700-00-01</span>
                </p>
              </div>

              <div class="contact-item">
                <p class="contact-text mb-0 small">
                  <strong class="fs-6 fw-normal">Режим работы:</strong><br />
                  Будние дни: с 9:00 до 18:00<br />
                  Суббота, Воскресенье - выходные
                </p>
              </div>
            </div>
          </div>
        </div>
        <Search/>
      </div>
    </div>
</template>
