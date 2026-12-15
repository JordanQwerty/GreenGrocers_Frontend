<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getProducts } from '../api'
import type { Product } from '../types'

const products = ref<Product[]>([])
const error = ref('')

onMounted(async () => {
  try {
    products.value = await getProducts()
  } catch (e) {
    error.value = (e as Error).message
  }
})
</script>

<template>
  <div v-if="error" class="alert alert-danger">{{ error }}</div>
  <p v-else class="text-muted">{{ products.length }} products loaded</p>

  <ul class="list-group">
    <li v-for="p in products" :key="p.id" class="list-group-item d-flex justify-content-between">
      <span>{{ p.name }}</span>
      <span>€{{ p.price.toFixed(2) }}</span>
    </li>
  </ul>
</template>
