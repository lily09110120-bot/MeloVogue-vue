<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const panels = ref([
  {
    active: true,
    bg: '/images/1.jpg',
    badge: 'Welcome',
    title: 'My Melody World',
    subtitle: '开启梦幻般的粉色治愈之旅',
    num: '01',
  },
  {
    active: false,
    bg: '/images/99.jpg',
    badge: 'New Arrival',
    title: 'Sweet Collection',
    subtitle: '全新甜蜜系列玩偶已上线',
    num: '02',
  },
  {
    active: false,
    bg: '/images/4.jpg',
    badge: 'Events',
    title: 'Happy Time',
    subtitle: '参与线下活动，赢取限量周边',
    num: '03',
  },
  {
    active: false,
    bg: '/images/20.jpg',
    badge: 'About Us',
    title: 'Our Story',
    subtitle: '了解 My Melody 的诞生故事',
    num: '04',
  },
])

function activate(i) {
  panels.value.forEach((p, j) => {
    p.active = j === i
  })
}
</script>

<template>
  <main>
    <section class="relative flex h-[calc(100vh-4.5rem)] min-h-[480px] overflow-hidden">
      <div class="flex h-full w-full">
        <button
          v-for="(p, i) in panels"
          :key="i"
          type="button"
          class="relative flex h-full min-w-0 flex-1 overflow-hidden transition-all duration-500 ease-out"
          :class="p.active ? 'flex-[3]' : 'flex-1'"
          @click="activate(i)"
          :style="{ backgroundImage: `url(${p.bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
        >
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div
            class="absolute bottom-0 left-0 z-10 max-w-md p-6 text-left text-white md:p-10"
            :class="p.active ? 'opacity-100' : 'opacity-70'"
          >
            <span
              class="mb-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#FF69B4]"
              >{{ p.badge }}</span
            >
            <h2 class="font-pacifico text-3xl md:text-5xl">{{ p.title }}</h2>
            <p v-if="p.active" class="mt-2 hidden text-sm text-white/80 md:block">{{ p.subtitle }}</p>
            <RouterLink
              v-if="p.active && i === 1"
              to="/products"
              class="mt-4 inline-block rounded-full bg-[#FF69B4] px-5 py-2 text-sm font-medium"
            >
              查看新品
            </RouterLink>
            <RouterLink
              v-if="p.active && i === 2"
              to="/events"
              class="mt-4 inline-block rounded-full bg-[#FF69B4] px-5 py-2 text-sm font-medium"
            >
              活动中心
            </RouterLink>
          </div>
          <span class="absolute right-4 top-4 text-5xl font-bold text-white/30 md:text-7xl">{{ p.num }}</span>
        </button>
      </div>
      <div class="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-center text-white/80">
        <p class="text-xs uppercase tracking-[0.2em]">Scroll</p>
        <i class="ri-arrow-down-line animate-bounce text-xl" />
      </div>
    </section>

    <section class="relative overflow-hidden py-16">
      <div class="pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-[#FF69B4]/20 blur-3xl" />
      <div class="pointer-events-none absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-[#4169E1]/20 blur-3xl" />
      <div class="relative z-10 mx-auto max-w-7xl px-4">
        <div class="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 class="font-pacifico text-4xl text-gradient-pink md:text-5xl">Born in 1975</h2>
            <p class="mt-6 leading-relaxed text-white/70">
              My Melody 的故事始于一个关于爱与友谊的童话。作为三丽鸥家族中最温暖的存在，她用那标志性的红色兜帽和治愈的微笑，温暖了全球无数人的心。
            </p>
            <div class="mt-8 flex gap-10">
              <div>
                <p class="text-4xl font-bold text-[#FF69B4]">50+</p>
                <p class="text-xs uppercase tracking-widest text-white/50">Years</p>
              </div>
              <div>
                <p class="text-4xl font-bold text-[#FF69B4]">130+</p>
                <p class="text-xs uppercase tracking-widest text-white/50">Countries</p>
              </div>
            </div>
          </div>
          <div class="glass-card overflow-hidden p-4">
            <img src="/images/7.png" alt="Friends" class="w-full rounded-xl object-cover" />
          </div>
        </div>

        <h3 class="mb-6 mt-16 text-2xl font-bold">Melody's Friends</h3>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="f in ['FLAT', 'PIANO', 'RHYTHM', 'KUROMI']" :key="f" class="glass-card p-6 text-center">
            <h4 class="font-pacifico text-2xl text-gradient-pink">{{ f }}</h4>
            <p class="mt-2 text-sm text-white/50">Character</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
