<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import * as api from './api'
import type { Cart, Product } from './types'
import ProductCard from './components/ProductCard.vue'
import CartPanel from './components/CartPanel.vue'
import AppFooter from './components/AppFooter.vue'

const products = ref<Product[]>([])
const cart = ref<Cart>({ items: [], itemCount: 0, total: 0 })
const alternatives = ref<Product[] | null>(null)
const category = ref('')
const error = ref('')

const categories = computed(() => [...new Set(products.value.map((p) => p.categoryName))])
const shown = computed(() => products.value.filter((p) => !category.value || p.categoryName === category.value))

async function run(action: () => Promise<unknown>) {
  error.value = ''
  try {
    await action()
    cart.value = await api.getCart()
  } catch (e) {
    error.value = (e as Error).message
  }
}

const add = (p: Product) => run(() => api.addToCart(p.id))
const update = (id: number, quantity: number) => run(() => api.updateCartItem(id, quantity))
const remove = (id: number) => run(() => api.removeCartItem(id))
const findAlternatives = (p: Product) => run(async () => (alternatives.value = await api.getAlternatives(p.id)))

onMounted(() => run(async () => (products.value = await api.getProducts())))
</script>

<template>
  <div class="container py-4">
    <h1>GreenGrocers</h1>
    <div v-if="error" class="alert alert-warning">{{ error }}</div>

    <div class="row">
      <div class="col-md-8">
        <select v-model="category" class="form-select mb-3">
          <option value="">All categories</option>
          <option v-for="c in categories" :key="c">{{ c }}</option>
        </select>

        <div v-if="alternatives" class="alert alert-info">
          <strong>Alternatives</strong>
          <p v-if="alternatives.length === 0" class="mb-0">None available.</p>
          <div v-for="a in alternatives" :key="a.id" class="d-flex justify-content-between my-1">
            <span>{{ a.name }} €{{ a.price.toFixed(2) }}</span>
            <button class="btn btn-sm btn-success" @click="add(a)">Add</button>
          </div>
          <button class="btn btn-sm btn-link p-0" @click="alternatives = null">Close</button>
        </div>

        <p v-if="products.length === 0 && !error">Loading products...</p>
        <div class="row row-cols-2 row-cols-md-3 g-3">
          <div v-for="p in shown" :key="p.id" class="col">
            <ProductCard :product="p" @add="add" @alternatives="findAlternatives" />
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <CartPanel :cart="cart" @update="update" @remove="remove" />
      </div>
    </div>

    <AppFooter />
  </div>
</template>
