<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const router = useRouter()
const username = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const showPwd = ref(false)
const showConfirm = ref(false)

function onSubmit() {
  if (password.value !== confirm.value) {
    alert('两次密码不一致')
    return
  }
  if (password.value.length < 8) {
    alert('密码至少 8 位')
    return
  }
  if (!/[A-Za-z]/.test(password.value) || !/\d/.test(password.value)) {
    alert('密码需含字母和数字')
    return
  }
  localStorage.setItem('registeredUser', JSON.stringify({ username: username.value, email: email.value }))
  alert('注册成功，请登录')
  router.push('/login')
}
</script>

<template>
  <main
    class="auth-page flex min-h-[calc(100vh-4.5rem)] flex-col justify-center bg-[radial-gradient(circle_at_center,#2a1a2a_0%,#000000_100%)] px-4 pb-10 pt-8"
  >
    <div class="mx-auto w-full max-w-6xl">
      <div class="flex flex-col items-center gap-10 lg:flex-row lg:justify-center lg:gap-8">
        <div class="hidden w-full max-w-xl flex-col items-center lg:flex lg:w-1/2">
          <div class="decoration-container relative flex h-[400px] w-full items-center justify-center">
            <img src="/images/45.jpg" alt="" class="deco-img deco-img-1" />
            <img src="/images/46.jpg" alt="" class="deco-img deco-img-2" />
            <img src="/images/47.jpg" alt="" class="deco-img deco-img-3" />
            <img src="/images/48.jpg" alt="" class="deco-img deco-img-4" />
          </div>
          <div class="mt-4 text-center text-white">
            <h2 class="font-pacifico mb-2 text-5xl drop-shadow md:text-6xl">Join Us!</h2>
            <p class="text-xl text-white/50">创建您的专属 My Melody 账户</p>
          </div>
        </div>

        <div class="w-full md:max-w-lg lg:w-5/12">
          <div class="glass-card p-6 md:p-8 lg:p-10">
            <div class="mb-6 text-center">
              <h1 class="mb-2 text-2xl font-bold text-white">加入 My Melody</h1>
              <p class="text-white/50">填写以下信息完成注册</p>
            </div>

            <form class="space-y-4" @submit.prevent="onSubmit">
              <div class="relative">
                <input
                  id="reg-username"
                  v-model="username"
                  required
                  autocomplete="username"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="reg-username"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  用户名
                </label>
              </div>

              <div class="relative">
                <input
                  id="reg-email"
                  v-model="email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="reg-email"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  邮箱地址
                </label>
              </div>

              <div class="relative">
                <input
                  id="reg-password"
                  v-model="password"
                  :type="showPwd ? 'text' : 'password'"
                  required
                  minlength="8"
                  autocomplete="new-password"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 pr-16 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="reg-password"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  密码
                </label>
                <button
                  type="button"
                  class="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-white/50 hover:text-white"
                  tabindex="-1"
                  @click="showPwd = !showPwd"
                >
                  <i :class="showPwd ? 'ri-eye-off-line' : 'ri-eye-line'" class="text-xl" />
                </button>
              </div>
              <p class="-mt-1 mb-3 text-xs text-white/50">至少8位，含字母和数字</p>

              <div class="relative">
                <input
                  id="reg-confirm"
                  v-model="confirm"
                  :type="showConfirm ? 'text' : 'password'"
                  required
                  autocomplete="new-password"
                  placeholder=" "
                  class="auth-input peer w-full rounded-lg border border-white/20 bg-black/30 px-3 pb-2 pt-6 pr-16 text-white outline-none transition placeholder:text-transparent focus:border-[#FF69B4] focus:ring-2 focus:ring-[#FF69B4]/25"
                />
                <label
                  for="reg-confirm"
                  class="pointer-events-none absolute left-3 top-4 text-sm text-white/60 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF69B4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#FF69B4]"
                >
                  确认密码
                </label>
                <button
                  type="button"
                  class="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-white/50 hover:text-white"
                  tabindex="-1"
                  @click="showConfirm = !showConfirm"
                >
                  <i :class="showConfirm ? 'ri-eye-off-line' : 'ri-eye-line'" class="text-xl" />
                </button>
              </div>

              <button
                type="submit"
                class="auth-submit w-full rounded-full bg-[#FF69B4] py-3 font-bold text-white shadow-lg transition hover:brightness-110"
              >
                创建账户
              </button>

              <div class="text-center text-sm">
                <span class="text-white/50">已有账户？</span>
                <RouterLink to="/login" class="ms-1 font-bold text-[#0d6efd] hover:underline">立即登录</RouterLink>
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
