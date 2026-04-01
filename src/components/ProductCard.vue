<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'

const props = defineProps({
  product: { type: Object, required: true },
})

const cart = useCartStore()

function addToCart(e) {
  e.preventDefault()
  e.stopPropagation()
  cart.addItem({
    productId: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image,
    quantity: 1,
    spec: props.product.specs?.[0]?.label || '默认',
  })
  alert('已添加到购物车')
}
</script>

<template>
  <article class="group h-full">
    <div
      class="relative mb-4 aspect-square overflow-hidden rounded-3xl shadow-lg ring-1 ring-white/10 transition group-hover:-translate-y-1"
    >
      <RouterLink :to="`/products/${product.id}`" class="block h-full w-full">
        <img
          :src="product.image"
          :alt="product.name"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </RouterLink>
      <div
        class="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition group-hover:opacity-100"
      >
        <button
          type="button"
          class="rounded-full bg-[#FF69B4] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          @click="addToCart"
        >
          加入购物车
        </button>
      </div>
    </div>
    <RouterLink :to="`/products/${product.id}`" class="block">
      <span class="text-xs uppercase tracking-wide text-[#FF69B4]/80">{{
        product.categoryLabel
      }}</span>
      <h3 class="mt-1 text-lg font-semibold text-white">{{ product.shortTitle }}</h3>
      <p class="mt-1 font-medium text-[#FF69B4]">¥ {{ product.price.toFixed(2) }}</p>
    </RouterLink>
  </article>
</template>
