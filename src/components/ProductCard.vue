<script setup lang="ts">
import type { Product } from '../types'

defineProps<{ product: Product }>()
defineEmits<{ add: [product: Product]; alternatives: [product: Product] }>()
</script>

<template>
  <div class="card h-100">
    <img v-if="product.imageUrl" :src="product.imageUrl" :alt="product.name" class="card-img-top product-img" />
    <div class="card-body d-flex flex-column">
      <h2 class="h6">{{ product.name }}</h2>
      <p class="fw-bold mt-auto">€{{ product.price.toFixed(2) }}</p>
      <button v-if="product.isAvailable" class="btn btn-success" @click="$emit('add', product)">Add to cart</button>
      <template v-else>
        <span class="badge bg-danger mb-2">Sold out</span>
        <button class="btn btn-outline-success" @click="$emit('alternatives', product)">See alternatives</button>
      </template>
    </div>
  </div>
</template>
