<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import raw from '../mock/products.json'

const products = raw
const category = ref('all')
const search = ref('')
const sort = ref('default')
const showAll = ref(false)

const LIMIT = 4

const filtered = computed(() => {
  let list = products.filter((p) => {
    const catOk = category.value === 'all' || p.category === category.value
    const q = search.value.toLowerCase()
    const searchOk = !q || p.name.toLowerCase().includes(q) || p.shortTitle.toLowerCase().includes(q)
    return catOk && searchOk
  })
  if (sort.value === 'price-low') list = [...list].sort((a, b) => a.price - b.price)
  else if (sort.value === 'price-high') list = [...list].sort((a, b) => b.price - a.price)
  return list
})

const visibleList = computed(() => {
  const list = filtered.value
  if (category.value === 'all' && !search.value && !showAll.value && list.length > LIMIT) {
    return list.slice(0, LIMIT)
  }
  return list
})

const canLoadMore = computed(
  () => category.value === 'all' && !search.value && filtered.value.length > LIMIT && !showAll.value
)

const categories = [
  { id: 'all', label: '全部产品' },
  { id: 'toys', label: '玩偶' },
  { id: 'clothing', label: '服饰' },
  { id: 'stationery', label: '文具' },
  { id: 'home', label: '家居用品' },
  { id: 'accessories', label: '配饰' },
]

function setCat(id) {
  category.value = id
  showAll.value = false
}
</script>

<template>
  <main>
    <section
      class="flex min-h-[40vh] flex-col items-center justify-center bg-cover bg-fixed bg-center px-4 py-16 text-center"
      style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/images/93.jpg')"
    >
      <h1 class="font-pacifico text-4xl font-bold text-white drop-shadow md:text-5xl">Shop the Look</h1>
      <p class="mx-auto mt-4 max-w-xl text-white/80">
        探索 My Melody 带来的粉色奇迹，每一件商品都承载着治愈心灵的魔法。
      </p>
      <a href="#shop" class="mt-6 rounded-full bg-white px-6 py-2 font-semibold text-black">开始探索</a>
    </section>

    <section id="shop" class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div class="flex flex-col gap-8 lg:flex-row">
        <aside class="hidden w-56 shrink-0 lg:block">
          <div class="glass-card sticky top-24 p-4">
            <h5 class="mb-4 font-bold text-white">筛选</h5>
            <p class="mb-2 text-xs uppercase tracking-wider text-white/50">产品分类</p>
            <ul class="space-y-1">
              <li v-for="c in categories" :key="c.id">
                <button
                  type="button"
                  :class="[
                    'w-full rounded-lg px-3 py-2.5 text-left text-sm transition',
                    category === c.id
                      ? 'border-l-2 border-[#FF69B4] bg-[#FF69B4]/10 font-semibold text-[#FF69B4]'
                      : 'text-white/80 hover:bg-white/5',
                  ]"
                  @click="setCat(c.id)"
                >
                  {{ c.label }}
                </button>
              </li>
            </ul>
          </div>
        </aside>

        <div class="min-w-0 flex-1">
          <div class="mb-4 flex flex-wrap gap-2 lg:hidden">
            <button
              v-for="c in categories"
              :key="c.id"
              type="button"
              :class="[
                'rounded-full px-3 py-1 text-sm',
                category === c.id ? 'bg-[#FF69B4] text-white' : 'btn-glass',
              ]"
              @click="setCat(c.id)"
            >
              {{ c.label }}
            </button>
          </div>

          <div class="glass-card mb-6 flex flex-wrap items-center justify-between gap-4 rounded-full px-4 py-3">
            <label class="flex items-center gap-2 text-sm text-white/70">
              排序
              <select
                v-model="sort"
                class="rounded-lg border border-white/20 bg-transparent px-2 py-1 text-white focus:outline-none"
              >
                <option value="default" class="bg-neutral-900">综合推荐</option>
                <option value="price-low" class="bg-neutral-900">价格: 低到高</option>
                <option value="price-high" class="bg-neutral-900">价格: 高到低</option>
              </select>
            </label>
            <div class="relative flex flex-1 items-center justify-end sm:max-w-xs">
              <i class="ri-search-line pointer-events-none absolute left-3 text-white/40" />
              <input
                v-model="search"
                type="search"
                placeholder="搜索..."
                class="w-full rounded-full border border-white/20 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/40 focus:border-[#FF69B4] focus:outline-none"
                @input="showAll = false"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
            <ProductCard v-for="p in visibleList" :key="p.id" :product="p" />
          </div>

          <div v-if="canLoadMore" class="mt-10 text-center">
            <button
              type="button"
              class="rounded-full border border-[#FF69B4] px-8 py-2 text-[#FF69B4] hover:bg-[#FF69B4]/10"
              @click="showAll = true"
            >
              加载更多产品
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
