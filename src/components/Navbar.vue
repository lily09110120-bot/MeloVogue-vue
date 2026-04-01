<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'

const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const open = ref(false)
const scrolled = ref(false)

const count = computed(() => cart.totalCount)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const navLinks = [
  { to: '/', label: '首页' },
  { to: '/products', label: '产品展示' },
  { to: '/videos', label: '视频专区' },
  { to: '/news', label: '新闻资讯' },
  { to: '/events', label: '活动中心' },
  { to: '/contact', label: '联系我们' },
]

function isActive(to) {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}

const loginLinkClass = computed(() => {
  if (route.path === '/login') {
    return 'rounded-full bg-[#FF69B4] px-4 py-1.5 text-sm font-medium text-white shadow-md'
  }
  return 'btn-glass rounded-full px-4 py-1.5 text-sm'
})

const registerLinkClass = computed(() => {
  if (route.path === '/register') {
    return 'rounded-full bg-[#FF69B4] px-4 py-1.5 text-sm font-medium text-white shadow-md'
  }
  if (route.path === '/login') {
    return 'btn-glass rounded-full px-4 py-1.5 text-sm'
  }
  return 'rounded-full bg-[#FF69B4] px-4 py-1.5 text-sm font-medium text-white hover:opacity-90'
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 z-50 w-full transition-all duration-300',
      scrolled ? 'border-b border-white/5 bg-black/85 py-3 backdrop-blur-md' : 'bg-transparent py-4',
    ]"
  >
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8">
      <div class="flex items-center gap-2">
        <RouterLink to="/" class="font-pacifico text-2xl text-[#FF69B4] drop-shadow">My Melody</RouterLink>
        <button
          type="button"
          class="text-2xl text-white lg:hidden"
          aria-label="打开菜单"
          @click="open = true"
        >
          <i class="ri-menu-3-line" />
        </button>
      </div>

      <ul class="hidden items-center gap-6 lg:flex">
        <li v-for="l in navLinks" :key="l.to">
          <RouterLink
            :to="l.to"
            :class="[
              'text-sm font-medium transition hover:text-[#FF69B4]',
              isActive(l.to) ? 'text-[#FF69B4]' : 'text-white/80',
            ]"
          >
            {{ l.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-3">
        <RouterLink
          to="/cart"
          class="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
        >
          <i class="ri-shopping-cart-2-line text-xl" />
          <span
            v-if="count > 0"
            class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF69B4] px-1 text-xs font-bold"
          >
            {{ count > 99 ? '99+' : count }}
          </span>
        </RouterLink>
        <template v-if="!auth.isLoggedIn">
          <RouterLink to="/login" :class="loginLinkClass">登录</RouterLink>
          <RouterLink to="/register" :class="registerLinkClass">注册</RouterLink>
        </template>
        <template v-else>
          <span class="hidden max-w-[8rem] truncate text-xs text-white/70 sm:inline">{{ auth.email }}</span>
          <button type="button" class="btn-glass rounded-full px-3 py-1 text-sm" @click="auth.logout()">
            退出
          </button>
        </template>
      </div>
    </nav>

    <!-- mobile drawer -->
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-[60] bg-black/70 lg:hidden"
        @click.self="open = false"
      />
    </Transition>
    <aside
      :class="[
        'fixed left-0 top-0 z-[70] h-full w-72 max-w-[85vw] transform border-r border-white/10 bg-[#0a0a0a]/95 backdrop-blur-lg transition-transform duration-300 lg:hidden',
        open ? 'translate-x-0' : '-translate-x-full',
      ]"
    >
      <div class="flex items-center justify-between border-b border-white/10 p-4">
        <span class="font-pacifico text-xl text-gradient-pink">My Melody</span>
        <button type="button" class="text-white" @click="open = false"><i class="ri-close-line text-2xl" /></button>
      </div>
      <ul class="flex flex-col gap-1 p-4">
        <li v-for="l in navLinks" :key="l.to">
          <RouterLink
            :to="l.to"
            class="block rounded-lg px-3 py-3 text-lg text-white hover:bg-white/10"
            @click="open = false"
          >
            {{ l.label }}
          </RouterLink>
        </li>
      </ul>
    </aside>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
