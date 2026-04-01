<script setup>
import { ref, computed } from 'vue'

const category = ref('all')
const search = ref('')

const gridItems = [
  {
    id: 1,
    category: 'products',
    title: '限定版毛绒玩偶系列上市',
    desc: '全新设计的限定版 My Melody 毛绒玩偶，采用特殊材质制作，限量发售。',
    img: '/images/28.jpg',
    badge: '新品',
    badgeClass: 'bg-secondary',
    date: '2025年6月10日',
    views: '9.2万',
  },
  {
    id: 2,
    category: 'events',
    title: '全国巡回粉丝见面会启动',
    desc: 'My Melody 将在全国多个城市举办粉丝见面会，与大家亲密互动。',
    img: '/images/29.jpg',
    badge: '活动',
    badgeClass: 'bg-warning text-dark',
    date: '2025年6月8日',
    views: '11.5万',
  },
  {
    id: 3,
    category: 'products',
    title: '时尚服装系列即将发布',
    desc: '与知名设计师合作推出的 My Melody 时尚服装系列，引领潮流风向。',
    img: '/images/37.jpg',
    badge: '新品',
    badgeClass: 'bg-secondary',
    date: '2025年6月1日',
    views: '13.7万',
  },
]

const filteredGrid = computed(() => {
  return gridItems.filter((it) => {
    const catOk = category.value === 'all' || it.category === category.value
    const q = search.value.toLowerCase()
    const searchOk = !q || it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q)
    return catOk && searchOk
  })
})

function setCat(cat) {
  category.value = cat
}
</script>

<template>
  <main>
    <!-- news-hero: 70vh min 450px, images/23.jpg -->
    <section
      class="relative flex min-h-[450px] items-end bg-cover bg-center md:h-[70vh]"
      style="background-image: url('/images/23.jpg')"
    >
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"
      />
      <div class="relative z-[2] mx-auto mb-4 w-full max-w-7xl px-4 pb-4">
        <div class="max-w-4xl">
          <span class="mb-3 inline-block rounded-full bg-danger px-3 py-2 text-sm">重要新闻</span>
          <h1 class="mb-3 text-4xl font-bold text-white drop-shadow md:text-5xl">
            My Melody 50周年全球庆典即将开启
          </h1>
          <p class="mb-4 max-w-[800px] text-lg text-white/70">
            三丽鸥公司宣布将在全球范围内举办 My Melody 50周年庆典活动，包括特别展览、限定商品发售和粉丝见面会等精彩内容。
          </p>
          <div class="flex flex-wrap items-center gap-4 text-white">
            <span><i class="ri-calendar-line mr-2" />2025年6月20日</span>
            <span><i class="ri-eye-line mr-2" />15.2万 阅读</span>
            <a href="#" class="rounded-full bg-[#FF69B4] px-4 py-2 font-bold text-white">阅读全文</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial Stream -->
    <section class="py-5">
      <div class="mx-auto max-w-7xl px-4 py-5">
        <div class="mb-3 flex flex-wrap items-center gap-4">
          <div class="w-full lg:w-1/3 lg:mb-0">
            <img src="/images/25.jpg" alt="夏季新品" class="stream-img h-[180px] w-full rounded-2xl object-cover shadow-lg" />
          </div>
          <div class="w-full max-w-none flex-1 ps-lg-4 lg:pl-4">
            <div class="glass-card relative border-0 p-3">
              <div class="absolute -top-3 left-4 z-10">
                <span class="inline-flex rounded-full bg-[#FF69B4] p-2 text-sm text-white shadow">01</span>
              </div>
              <h3 class="mb-2 text-lg font-bold text-white">夏季限定新品系列发布</h3>
              <p class="mb-2 text-xs text-white/50">
                清新的夏日主题设计，带来全新的视觉体验。本次系列包含了沙滩巾、凉鞋、遮阳帽等多种夏日必备单品。
              </p>
              <div class="flex items-center justify-between border-t border-secondary pt-2">
                <span class="text-xs text-muted">2025年6月18日</span>
                <a href="#" class="text-xs font-bold text-[#FF69B4]">查看详情 <i class="ri-arrow-right-line" /></a>
              </div>
            </div>
          </div>
        </div>

        <div class="mb-3 flex flex-col flex-wrap items-center gap-4 lg:flex-row">
          <div class="order-2 w-full lg:order-2 lg:w-1/3">
            <img src="/images/27.jpg" alt="新动画" class="stream-img h-[180px] w-full rounded-2xl object-cover shadow-lg" />
          </div>
          <div class="order-1 w-full flex-1 lg:order-1 lg:pr-4">
            <div class="glass-card relative border-0 p-3">
              <div class="absolute -top-3 right-4 z-10">
                <span class="inline-flex rounded-full bg-[#0dcaf0] p-2 text-sm text-white shadow">02</span>
              </div>
              <h3 class="mb-2 text-lg font-bold text-white">全新动画系列制作中</h3>
              <p class="mb-2 text-xs text-white/50">
                预计2025年秋季与大家见面，敬请期待。新一季动画将讲述 My Melody 与朋友们在森林中的奇幻冒险故事。
              </p>
              <div class="flex items-center justify-between border-t border-secondary pt-2">
                <span class="text-xs text-muted">2025年6月15日</span>
                <a href="#" class="text-xs font-bold text-[#0dcaf0]">查看详情 <i class="ri-arrow-right-line" /></a>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <div class="w-full lg:w-1/3">
            <img src="/images/24.jpg" alt="主题乐园" class="stream-img h-[180px] w-full rounded-2xl object-cover shadow-lg" />
          </div>
          <div class="w-full flex-1 lg:pl-4">
            <div class="glass-card relative border-0 p-3">
              <div class="absolute -top-3 left-4 z-10">
                <span class="inline-flex rounded-full bg-[#198754] p-2 text-sm text-white shadow">03</span>
              </div>
              <h3 class="mb-2 text-lg font-bold text-white">主题乐园新景点开放</h3>
              <p class="mb-2 text-xs text-white/50">
                My Melody 主题乐园迎来全新升级，新增"梦幻花园"互动体验区，带来更多欢乐与惊喜。
              </p>
              <div class="flex items-center justify-between border-t border-secondary pt-2">
                <span class="text-xs text-muted">2025年6月12日</span>
                <a href="#" class="text-xs font-bold text-[#198754]">查看详情 <i class="ri-arrow-right-line" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- More news + filter -->
    <section class="bg-black/25 py-5">
      <div class="mx-auto max-w-7xl px-4">
        <div class="mb-4 text-center">
          <h2 class="mb-4 text-3xl font-bold text-white">更多资讯</h2>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              :class="[
                'rounded-full px-4 py-2',
                category === 'all' ? 'bg-[#FF69B4] text-white' : 'btn-glass',
              ]"
              @click="setCat('all')"
            >
              全部
            </button>
            <button
              type="button"
              :class="[
                'rounded-full px-4 py-2',
                category === 'products' ? 'bg-[#FF69B4] text-white' : 'btn-glass',
              ]"
              @click="setCat('products')"
            >
              新品
            </button>
            <button
              type="button"
              :class="[
                'rounded-full px-4 py-2',
                category === 'events' ? 'bg-[#FF69B4] text-white' : 'btn-glass',
              ]"
              @click="setCat('events')"
            >
              活动
            </button>
            <div class="glass-card mt-3 flex max-w-[300px] overflow-hidden rounded-full border border-secondary lg:mt-0">
              <span class="flex items-center border-0 bg-transparent pl-3 text-muted"><i class="ri-search-line" /></span>
              <input
                v-model="search"
                type="text"
                class="w-full border-0 bg-transparent px-2 py-2 text-white outline-none placeholder:text-white/40"
                placeholder="搜索..."
              />
            </div>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="it in filteredGrid" :key="it.id" class="news-item">
            <div class="glass-card flex h-full flex-col overflow-hidden border-0">
              <div class="relative h-[180px] overflow-hidden">
                <img :src="it.img" :alt="it.title" class="h-full w-full object-cover transition duration-500 hover:scale-110" />
                <div class="absolute right-0 top-0 m-3">
                  <span :class="['badge rounded-pill px-2 py-1 text-xs backdrop-blur', it.badgeClass]">{{ it.badge }}</span>
                </div>
              </div>
              <div class="card-body flex flex-1 flex-col p-3">
                <h5 class="mb-2 font-bold text-white">{{ it.title }}</h5>
                <p class="mb-3 flex-1 text-sm text-white/50">{{ it.desc }}</p>
                <div class="mt-auto flex items-center justify-between text-sm text-muted">
                  <span>{{ it.date }}</span>
                  <span><i class="ri-eye-line mr-1" /> {{ it.views }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending -->
    <section class="py-5">
      <div class="mx-auto max-w-7xl px-4">
        <h2 class="mb-4 border-l-4 border-danger ps-3 text-xl font-bold text-white">热门话题 & 专题</h2>
        <div class="grid gap-4 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <div class="glass-card h-full rounded-2xl p-3">
              <div class="flex flex-wrap gap-3">
                <div class="flex items-center rounded-full bg-white/10 px-3 py-2 text-white">
                  <span class="mr-2 font-bold text-danger">#1</span>
                  <span>My Melody 50周年</span>
                  <span class="ms-2 rounded-pill bg-danger px-2 text-xs">985万</span>
                </div>
                <div class="flex items-center rounded-full bg-white/10 px-3 py-2 text-white">
                  <span class="mr-2 font-bold text-warning">#2</span>
                  <span>夏季限定新品</span>
                  <span class="ms-2 rounded-pill bg-warning px-2 text-xs text-dark">672万</span>
                </div>
                <div class="flex items-center rounded-full bg-white/10 px-3 py-2 text-white">
                  <span class="mr-2 font-bold text-info">#3</span>
                  <span>粉丝见面会</span>
                  <span class="ms-2 rounded-pill bg-info px-2 text-xs text-dark">543万</span>
                </div>
                <div class="flex items-center rounded-full bg-white/10 px-3 py-2 text-white">
                  <span class="mr-2 font-bold text-primary">#4</span>
                  <span>主题乐园新景点</span>
                  <span class="ms-2 rounded-pill bg-primary px-2 text-xs">421万</span>
                </div>
                <div class="flex items-center rounded-full bg-white/10 px-3 py-2 text-white">
                  <span class="mr-2 font-bold text-success">#5</span>
                  <span>时尚合作系列</span>
                  <span class="ms-2 rounded-pill bg-success px-2 text-xs">298万</span>
                </div>
              </div>
            </div>
          </div>
          <div class="lg:col-span-4">
            <div class="glass-card h-full rounded-2xl p-3">
              <h5 class="mb-3 font-bold text-white">专题精选</h5>
              <div class="flex flex-col gap-3">
                <a href="#" class="flex items-center text-white no-underline hover:opacity-90">
                  <img src="/images/39.jpg" class="me-3 h-[50px] w-[50px] rounded-xl object-cover" alt="专题" />
                  <div>
                    <h6 class="mb-1 font-bold">50年经典回顾</h6>
                    <small class="text-white/50">重温美好时光</small>
                  </div>
                </a>
                <a href="#" class="flex items-center text-white no-underline hover:opacity-90">
                  <img src="/images/40.jpg" class="me-3 h-[50px] w-[50px] rounded-xl object-cover" alt="专题" />
                  <div>
                    <h6 class="mb-1 font-bold">未来展望</h6>
                    <small class="text-white/50">探索新方向</small>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.text-muted {
  color: rgba(255, 255, 255, 0.45);
}
.stream-img {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}
.text-danger {
  color: #dc3545;
}
.text-warning {
  color: #ffc107;
}
.text-info {
  color: #0dcaf0;
}
.text-primary {
  color: #0d6efd;
}
.text-success {
  color: #198754;
}
.bg-danger {
  background-color: #dc3545;
}
.bg-warning {
  background-color: #ffc107;
}
.bg-info {
  background-color: #0dcaf0;
}
.bg-primary {
  background-color: #0d6efd;
}
.bg-success {
  background-color: #198754;
}
.rounded-pill {
  border-radius: 9999px;
}
</style>
