<script setup lang="ts">
import type { Cart } from '../types'

defineProps<{ cart: Cart }>()
defineEmits<{ update: [itemId: number, quantity: number]; remove: [itemId: number] }>()
</script>

<template>
  <div class="card">
    <div class="card-header">Basket ({{ cart.itemCount }})</div>
    <ul class="list-group list-group-flush">
      <li v-if="cart.items.length === 0" class="list-group-item text-muted">Your basket is empty.</li>
      <li v-for="item in cart.items" :key="item.id" class="list-group-item">
        <div>{{ item.name }} - €{{ item.lineTotal.toFixed(2) }}</div>
        <button class="btn btn-sm btn-outline-secondary" :disabled="item.quantity <= 1" @click="$emit('update', item.id, item.quantity - 1)">-</button>
        <span class="mx-2">{{ item.quantity }}</span>
        <button class="btn btn-sm btn-outline-secondary" @click="$emit('update', item.id, item.quantity + 1)">+</button>
        <button class="btn btn-sm btn-link text-danger" @click="$emit('remove', item.id)">Remove</button>
      </li>
    </ul>
    <div class="card-footer fw-bold">Estimated total: €{{ cart.total.toFixed(2) }}</div>
  </div>
</template>
