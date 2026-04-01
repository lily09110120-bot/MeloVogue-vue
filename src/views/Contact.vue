<script setup>
import { ref } from 'vue'

const sent = ref(false)
const msg = ref('')

function onSubmit() {
  sent.value = true
  alert('留言已记录（模拟），感谢联系。')
  msg.value = ''
}
</script>

<template>
  <main>
    <section
      class="flex min-h-[35vh] flex-col items-center justify-center bg-cover bg-center px-4 py-16 text-center text-white"
      style="background-image: linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/96.jpg')"
    >
      <h1 class="font-pacifico text-4xl">Contact Us</h1>
      <p class="mt-2 text-white/80">我们很乐意为您提供帮助</p>
    </section>
    <section class="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2">
      <div class="space-y-6">
        <div class="glass-card flex gap-4 p-4">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF69B4] text-[#FF69B4]">
            <i class="ri-map-pin-line text-xl" />
          </div>
          <div>
            <h3 class="font-semibold">地址</h3>
            <p class="mt-1 text-sm text-white/60">上海市示例路 888 号</p>
          </div>
        </div>
        <div class="glass-card flex gap-4 p-4">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF69B4] text-[#FF69B4]">
            <i class="ri-mail-line text-xl" />
          </div>
          <div>
            <h3 class="font-semibold">邮箱</h3>
            <p class="mt-1 text-sm text-white/60">hello@mymelody.example</p>
          </div>
        </div>
        <div class="glass-card flex gap-4 p-4">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF69B4] text-[#FF69B4]">
            <i class="ri-phone-line text-xl" />
          </div>
          <div>
            <h3 class="font-semibold">电话</h3>
            <p class="mt-1 text-sm text-white/60">400-000-0000</p>
          </div>
        </div>
      </div>
      <form class="glass-card space-y-4 p-6" @submit.prevent="onSubmit">
        <h2 class="font-semibold">在线留言</h2>
        <input required placeholder="您的姓名" class="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none" />
        <input required type="email" placeholder="邮箱" class="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none" />
        <textarea v-model="msg" required rows="4" placeholder="留言内容" class="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 outline-none" />
        <button type="submit" class="w-full rounded-full bg-[#FF69B4] py-3 font-semibold text-white">发送</button>
      </form>
    </section>
  </main>
</template>
