<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import raw from '../mock/products.json'
import { useCartStore } from '../stores/cart'

const props = defineProps({
  id: { type: String, required: true },
})

const route = useRoute()
const cart = useCartStore()

const product = computed(() => raw.find((p) => String(p.id) === String(props.id || route.params.id)))

const mainImage = ref('')
const selectedSpec = ref(null)
const quantity = ref(1)

watch(
  product,
  (p) => {
    if (!p) return
    mainImage.value = p.image
    selectedSpec.value = p.specs?.[0] || { label: '默认', price: p.price }
    quantity.value = 1
  },
  { immediate: true }
)

const displayPrice = computed(() => selectedSpec.value?.price ?? product.value?.price ?? 0)

function pickSpec(s) {
  selectedSpec.value = s
}

function addToCart() {
  if (!product.value) return
  cart.addItem({
    productId: product.value.id,
    name: product.value.name,
    price: displayPrice.value,
    image: mainImage.value,
    quantity: quantity.value,
    spec: selectedSpec.value?.label || '默认',
  })
  alert(`已加入 ${quantity.value} 件`)
}

function chgQty(delta) {
  quantity.value = Math.max(1, quantity.value + delta)
}
</script>

<template>
  <main v-if="product" class="mx-auto max-w-6xl px-4 py-10">
    <nav class="mb-6 text-sm text-white/50">
      <RouterLink to="/products" class="hover:text-[#FF69B4]">产品展示</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-white">{{ product.shortTitle }}</span>
    </nav>
    <div class="grid gap-10 md:grid-cols-2">
      <div class="overflow-hidden rounded-2xl ring-1 ring-white/10">
        <img :src="mainImage" :alt="product.name" class="aspect-square w-full object-cover" />
        <div v-if="product.gallery.length > 1" class="flex gap-2 overflow-x-auto p-2">
          <button
            v-for="(g, i) in product.gallery"
            :key="i"
            type="button"
            :class="[
              'h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-2',
              mainImage === g ? 'ring-[#FF69B4]' : 'ring-transparent',
            ]"
            @click="mainImage = g"
          >
            <img :src="g" alt="" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>
      <div>
        <span class="text-sm text-[#FF69B4]">{{ product.categoryLabel }}</span>
        <h1 class="mt-2 font-pacifico text-3xl text-white">{{ product.name }}</h1>
        <p class="mt-4 leading-relaxed text-white/70">{{ product.description }}</p>
        <p class="mt-6 text-3xl font-bold text-[#FF69B4]">¥ {{ displayPrice.toFixed(2) }}</p>

        <div v-if="product.specs.length > 1" class="mt-6">
          <p class="mb-2 text-sm text-white/60">规格</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in product.specs"
              :key="s.label"
              type="button"
              :class="[
                'rounded-full border px-4 py-2 text-sm',
                selectedSpec?.label === s.label
                  ? 'border-[#FF69B4] bg-[#FF69B4]/20 text-[#FF69B4]'
                  : 'border-white/30 text-white/80 hover:border-white/50',
              ]"
              @click="pickSpec(s)"
            >
              {{ s.label }}
              <template v-if="s.price !== product.price"> ¥{{ s.price }}</template>
            </button>
          </div>
        </div>

        <div class="mt-8 flex items-center gap-4">
          <span class="text-sm text-white/60">数量</span>
          <div class="flex items-center rounded-full border border-white/30">
            <button type="button" class="px-4 py-2 text-lg" @click="chgQty(-1)">&minus;</button>
            <input v-model.number="quantity" type="number" min="1" class="w-12 bg-transparent text-center outline-none" />
            <button type="button" class="px-4 py-2 text-lg" @click="chgQty(1)">+</button>
          </div>
        </div>

        <button
          type="button"
          class="mt-8 w-full rounded-full bg-[#FF69B4] py-3 font-semibold text-white hover:opacity-90 md:w-auto md:px-12"
          @click="addToCart"
        >
          加入购物车
        </button>
      </div>
    </div>
  </main>
  <main v-else class="px-4 py-20 text-center text-white/60">
    未找到该商品
    <RouterLink to="/products" class="mt-4 block text-[#FF69B4]">返回列表</RouterLink>
  </main>
</template>
