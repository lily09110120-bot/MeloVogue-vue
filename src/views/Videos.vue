<script setup>
import { ref, watch, nextTick } from 'vue'

const modalOpen = ref(false)
const videoRef = ref(null)
const videoSrc = ref('/videos/3.mp4')
const modalTitle = ref('')
const modalDesc = ref('')
const modalDuration = ref('')
const modalDate = ref('')

function openVideo(title, desc, duration, date, src) {
  modalTitle.value = title
  modalDesc.value = desc
  modalDuration.value = '时长: ' + duration
  modalDate.value = date
  videoSrc.value = src
  modalOpen.value = true
}

watch(modalOpen, async (open) => {
  await nextTick()
  if (open && videoRef.value) {
    videoRef.value.load()
    videoRef.value.play().catch(() => {})
  } else if (!open && videoRef.value) {
    videoRef.value.pause()
  }
})

function closeModal() {
  modalOpen.value = false
}
</script>

<template>
  <main>
    <!-- 与 common.css .page-header 一致：padding 8rem 0 4rem，背景图 + ::before 渐变 -->
    <section
      class="relative mb-12 flex min-h-0 flex-col items-center justify-center bg-cover bg-center px-4 pt-32 pb-16 text-center text-white"
      style="background-image: url('/images/94.jpg')"
    >
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 to-[#1a1a1a]" />
      <div class="relative z-[2] mx-auto w-full max-w-7xl px-4">
        <h1 class="mb-3 font-pacifico text-5xl font-bold drop-shadow md:text-6xl">Video Zone</h1>
        <p class="text-xl opacity-90">观看最新的 My Melody 动画、MV 和精彩内容</p>
      </div>
    </section>

    <section class="py-5">
      <div class="mx-auto max-w-6xl px-4">
        <div class="flex flex-wrap justify-center gap-4">
          <div class="w-full max-w-2xl lg:w-1/2 lg:max-w-none lg:flex-[0_0_50%] lg:px-2">
            <div
              class="group glass-card h-full cursor-pointer overflow-hidden border-0"
              role="button"
              tabindex="0"
              @click="
                openVideo(
                  'My Melody 的奇妙冒险',
                  '跟随 My Melody 一起探索奇妙的冒险世界，结交新朋友。',
                  '15:30',
                  '3天前',
                  '/videos/3.mp4'
                )
              "
              @keydown.enter.prevent="
                openVideo(
                  'My Melody 的奇妙冒险',
                  '跟随 My Melody 一起探索奇妙的冒险世界，结交新朋友。',
                  '15:30',
                  '3天前',
                  '/videos/3.mp4'
                )
              "
            >
              <div class="relative overflow-hidden">
                <img
                  src="/images/17.jpg"
                  alt="My Melody 的奇妙冒险"
                  class="video-thumb h-[250px] w-full object-cover transition duration-500"
                />
                <div
                  class="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                >
                  <div
                    class="flex h-[70px] w-[70px] scale-100 items-center justify-center rounded-full border-2 border-white/50 bg-[#FF69B4]/80 shadow-[0_0_20px_rgba(255,105,180,0.6)] transition-transform group-hover:scale-110"
                  >
                    <i class="ri-play-fill text-4xl text-white" />
                  </div>
                </div>
                <div class="absolute bottom-0 right-0 m-3 rounded bg-black/75 px-2 py-1 text-sm text-white">15:30</div>
              </div>
              <div class="card-body p-4 text-center">
                <h3 class="mb-3 text-2xl font-bold">My Melody 的奇妙冒险</h3>
                <p class="mb-4 text-secondary">跟随 My Melody 一起探索奇妙的冒险世界，结交新朋友。</p>
                <div class="flex justify-center gap-4 text-sm text-muted">
                  <span><i class="ri-eye-line mr-1" /> 1.2w 次播放</span>
                  <span><i class="ri-time-line mr-1" /> 3天前</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="modalOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
        @click.self="closeModal"
      >
        <div class="glass-card relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border-0 bg-black">
          <button
            type="button"
            class="absolute right-2 top-2 z-10 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
            aria-label="关闭"
            @click="closeModal"
          >
            <i class="ri-close-line text-2xl" />
          </button>
          <div class="flex min-h-[300px] items-center justify-center bg-black md:min-h-[500px]">
            <video ref="videoRef" class="max-h-[80vh] w-full" controls :key="videoSrc">
              <source :src="videoSrc" type="video/mp4" />
              您的浏览器不支持 HTML5 视频播放。
            </video>
          </div>
          <div class="border-t border-secondary bg-black/50 p-4 text-left text-white">
            <h4 class="mb-2 font-bold">{{ modalTitle }}</h4>
            <p class="mb-2 text-secondary">{{ modalDesc }}</p>
            <div class="flex flex-wrap justify-between gap-2 text-sm text-muted">
              <div>
                <span class="mr-3">{{ modalDuration }}</span>
                <span>{{ modalDate }}</span>
              </div>
              <div class="flex gap-3">
                <button type="button" class="text-secondary hover:text-[#FF69B4]"><i class="ri-thumb-up-line" /> 点赞</button>
                <button type="button" class="text-secondary hover:text-[#FF69B4]"><i class="ri-share-line" /> 分享</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </main>
</template>

<style scoped>
.text-secondary {
  color: rgba(255, 255, 255, 0.55);
}
.text-muted {
  color: rgba(255, 255, 255, 0.45);
}
.group:hover .video-thumb {
  transform: scale(1.05);
}
</style>
