<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPwd = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('rememberedEmail')
  if (saved) {
    email.value = saved
    remember.value = true
  }
})

function onSubmit() {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!re.test(email.value)) {
    alert('请输入有效邮箱')
    return
  }
  if (password.value.length < 6) {
    alert('密码长度至少为6位')
    return
  }
  if (remember.value) localStorage.setItem('rememberedEmail', email.value)
  else localStorage.removeItem('rememberedEmail')
  auth.login(email.value)
  alert('登录成功')
  router.push('/')
}

function togglePwd() {
  showPwd.value = !showPwd.value
}
</script>

<template>
  <main
    class="auth-page flex min-h-[calc(100vh-4.5rem)] flex-col justify-center bg-[radial-gradient(circle_at_center,#2a1a2a_0%,#000000_100%)] px-4 pb-10 pt-8"
  >
    <div class="mx-auto w-full max-w-6xl">
      <div class="flex flex-col items-center gap-10 lg:flex-row lg:justify-center lg:gap-8">
        <!-- 左侧装饰：大屏显示，与原 login.html 一致 -->
        <div class="hidden w-full max-w-xl flex-col items-center lg:flex lg:w-1/2">
          <div class="decoration-container relative flex h-[400px] w-full items-center justify-center">
            <img src="/images/41.jpg" alt="" class="deco-img deco-img-1" />
            <img src="/images/42.jpg" alt="" class="deco-img deco-img-2" />
            <img src="/images/43.jpg" alt="" class="deco-img deco-img-3" />
            <img src="/images/44.jpg" alt="" class="deco-img deco-img-4" />
          </div>
          <div class="mt-4 text-center text-white">
            <h2 class="font-pacifico mb-2 text-5xl drop-shadow md:text-6xl">Welcome Back!</h2>
            <p class="text-xl text-white/50">与 My Melody 一起开启美好的一天</p>
          </div>
        </div>

        <div class="w-full md:max-w-lg lg:w-5/12">
          <div class="glass-card p-6 md:p-8 lg:p-10">
            <div class="mb-6 text-center">
              <h1 class="mb-2 text-2xl font-bold text-white">欢迎回来</h1>
              <p class="text-white/50">登录您的 My Melody 账户</p>
            </div>

            <form class="space-y-4" @submit.prevent="onSubmit">
              <div class="relative">
                <input
                  id="login-email"
                  v-model="email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="login-email"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  邮箱地址
                </label>
              </div>

              <div class="relative">
                <input
                  id="login-password"
                  v-model="password"
                  :type="showPwd ? 'text' : 'password'"
                  required
                  minlength="6"
                  autocomplete="current-password"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 pr-16 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="login-password"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  密码
                </label>
                <button
                  type="button"
                  class="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-white/50 hover:text-white"
                  tabindex="-1"
                  aria-label="显示或隐藏密码"
                  @click="togglePwd"
                >
                  <i :class="showPwd ? 'ri-eye-off-line' : 'ri-eye-line'" class="text-xl" />
                </button>
              </div>

              <div class="flex items-center justify-between">
                <label class="flex cursor-pointer items-center gap-2 text-sm text-white/50">
                  <input v-model="remember" type="checkbox" class="h-4 w-4 rounded border-white/30 bg-black/40 text-[#FF69B4] focus:ring-[#FF69B4]" />
                  记住我
                </label>
                <a href="#" class="text-sm text-[#0d6efd] no-underline hover:underline" @click.prevent>忘记密码？</a>
              </div>

              <button
                type="submit"
                class="auth-submit w-full rounded-full bg-[#FF69B4] py-3 font-bold text-white shadow-lg transition hover:brightness-110"
              >
                登 录
              </button>

              <div class="text-center text-sm">
                <span class="text-white/50">还没有账户？</span>
                <RouterLink to="/register" class="ms-1 font-bold text-[#0d6efd] hover:underline">立即注册</RouterLink>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.decoration-container {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.deco-img {
  position: absolute;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  transition: all 0.5s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.deco-img:hover {
  z-index: 10;
  transform: scale(1.1) rotate(0deg) !important;
  box-shadow: 0 0 20px #ff69b4;
  border-color: #ff69b4;
}

.deco-img-1 {
  width: 140px;
  height: 180px;
  transform: rotate(-6deg) translate(-80px, -20px);
  z-index: 2;
}
.deco-img-2 {
  width: 120px;
  height: 160px;
  transform: rotate(8deg) translate(60px, -40px);
  z-index: 1;
}
.deco-img-3 {
  width: 150px;
  height: 200px;
  transform: rotate(-3deg) translate(-40px, 80px);
  z-index: 3;
}
.deco-img-4 {
  width: 110px;
  height: 140px;
  transform: rotate(12deg) translate(80px, 60px);
  z-index: 2;
}

.auth-submit {
  box-shadow:
    0 10px 15px -3px rgba(255, 105, 180, 0.35),
    0 0 20px rgba(255, 105, 180, 0.25);
}
.auth-submit:hover {
  box-shadow:
    0 12px 24px -3px rgba(255, 105, 180, 0.45),
    0 0 28px rgba(255, 105, 180, 0.4);
}

.auth-input:-webkit-autofill {
  -webkit-text-fill-color: white !important;
  transition: background-color 5000s ease-in-out 0s;
  box-shadow: 0 0 0 1000px rgba(0, 0, 0, 0.35) inset !important;
}
</style>
