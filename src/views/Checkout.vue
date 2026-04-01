<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cart = useCartStore()

const name = ref('')
const phone = ref('')
const address = ref('')

const subtotal = computed(() =>
  cart.items.reduce((s, it) => s + it.price * (it.quantity || 1), 0)
)

function submit() {
  if (!name.value.trim() || !phone.value.trim() || !address.value.trim()) {
    alert('请填写收货信息')
    return
  }
  alert(`订单已提交（模拟）\n收货人：${name.value}\n电话：${phone.value}\n地址：${address.value}`)
  cart.clear()
  router.push('/')
}
</script>

<template>
  <main class="mx-auto max-w-lg px-4 py-10">
    <h1 class="font-pacifico text-3xl">结算</h1>
    <p class="mt-2 text-sm text-white/50">无需真实支付，提交即清空购物车并返回首页。</p>

    <div class="glass-card mt-8 p-4">
      <h2 class="text-sm font-semibold text-white/70">订单摘要</h2>
      <ul class="mt-3 space-y-2 text-sm">
        <li v-for="(it, i) in cart.items" :key="i" class="flex justify-between">
          <span>{{ it.name }} × {{ it.quantity }}</span>
          <span>¥ {{ (it.price * it.quantity).toFixed(2) }}</span>
        </li>
        <li v-if="cart.items.length === 0" class="text-white/40">购物车为空</li>
      </ul>
      <p class="mt-4 border-t border-white/10 pt-3 font-bold">总计 ¥ {{ subtotal.toFixed(2) }}</p>
    </div>

    <form class="glass-card mt-6 space-y-4 p-4" @submit.prevent="submit">
      <div>
        <label class="text-sm text-white/60">收货人</label>
        <input v-model="name" required class="mt-1 w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none focus:border-[#FF69B4]" />
      </div>
      <div>
        <label class="text-sm text-white/60">电话</label>
        <input v-model="phone" required class="mt-1 w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none focus:border-[#FF69B4]" />
      </div>
      <div>
        <label class="text-sm text-white/60">地址</label>
        <textarea v-model="address" required rows="2" class="mt-1 w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none focus:border-[#FF69B4]" />
      </div>
      <button type="submit" class="w-full rounded-full bg-[#FF69B4] py-3 font-semibold text-white">提交订单</button>
    </form>
    <RouterLink to="/cart" class="mt-4 inline-block text-sm text-[#FF69B4]">返回购物车</RouterLink>
  </main>
</template>
