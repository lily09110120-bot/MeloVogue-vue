<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const total = computed(() =>
  cart.items
    .filter((it) => it.checked !== false)
    .reduce((s, it) => s + it.price * (it.quantity || 1), 0)
)

function fmt(n) {
  return '¥ ' + n.toFixed(2)
}
</script>

<template>
  <main class="mx-auto max-w-4xl px-4 py-10">
    <h1 class="font-pacifico text-3xl">购物车</h1>
    <p v-if="cart.items.length === 0" class="mt-10 text-center text-white/50">购物车是空的</p>
    <div v-else class="mt-8 space-y-4">
      <div
        v-for="(it, idx) in cart.items"
        :key="idx"
        class="glass-card flex flex-wrap items-center gap-4 p-4"
      >
        <input
          type="checkbox"
          :checked="it.checked !== false"
          class="h-4 w-4 accent-[#FF69B4]"
          @change="cart.toggleChecked(idx, $event.target.checked)"
        />
        <img :src="it.image" :alt="it.name" class="h-20 w-20 rounded-lg object-cover" />
        <div class="min-w-0 flex-1">
          <p class="font-semibold">{{ it.name }}</p>
          <p class="text-sm text-white/50">规格: {{ it.spec }}</p>
        </div>
        <p class="font-medium">{{ fmt(it.price) }}</p>
        <div class="flex items-center rounded-full border border-white/30">
          <button type="button" class="px-3 py-1" @click="cart.updateQuantity(idx, it.quantity - 1)">-</button>
          <span class="w-8 text-center">{{ it.quantity }}</span>
          <button type="button" class="px-3 py-1" @click="cart.updateQuantity(idx, it.quantity + 1)">+</button>
        </div>
        <p class="font-bold text-[#FF69B4]">{{ fmt(it.price * it.quantity) }}</p>
        <button type="button" class="text-red-400 hover:underline" @click="cart.removeAt(idx)">删除</button>
      </div>
    </div>
    <div v-if="cart.items.length" class="mt-10 flex flex-col items-end gap-4 border-t border-white/10 pt-6">
      <p class="text-lg">合计（已勾选）: <span class="text-[#FF69B4]">{{ fmt(total) }}</span></p>
      <RouterLink
        to="/checkout"
        class="rounded-full bg-[#FF69B4] px-8 py-3 font-semibold text-white hover:opacity-90"
      >
        去结算
      </RouterLink>
    </div>
    <RouterLink v-else to="/products" class="mt-6 inline-block text-[#FF69B4] hover:underline">去逛逛</RouterLink>
  </main>
</template>
