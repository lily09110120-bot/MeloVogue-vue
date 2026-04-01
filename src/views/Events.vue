<script setup>
import { ref, computed } from 'vue'

const eventsData = {
  1: {
    title: 'My Melody 快乐茶话会',
    date: '2025年6月1日',
    desc: '与 My Melody 一起度过悠闲的下午茶时光，品尝限定甜点，更有机会获得亲笔签名照！',
    location: '上海市静安区大悦城',
  },
  8: {
    title: '周末亲子手工坊',
    date: '2025年6月8日',
    desc: '带上小朋友一起来制作 My Melody 主题的粘土手办，享受温馨的亲子时光。',
    location: '北京市朝阳区合生汇',
  },
  15: {
    title: 'Cosplay 大赛',
    date: '2025年6月15日',
    desc: '上传你的 My Melody 主题装扮照片，赢取万元大奖和限量版周边大礼包！',
    location: '线上参与',
  },
  20: {
    title: '夏季新品发布会',
    date: '2025年6月20日',
    desc: '全新夏季系列产品首发，限时85折优惠，还有惊喜赠品等你拿！',
    location: 'My Melody 官方旗舰店',
  },
  25: {
    title: '粉丝见面会',
    date: '2025年6月25日',
    desc: 'My Melody 空降广州！现场互动、合影留念，还有神秘礼物派送哦！',
    location: '广州市天河城',
  },
}

const searchKeyword = ref('')
const loadMoreExpanded = ref(false)
const modalOpen = ref(false)
const modalEvent = ref(null)

const currentDate = ref(new Date(2025, 5, 1))

const monthLabel = computed(() => {
  const y = currentDate.value.getFullYear()
  const m = currentDate.value.getMonth()
  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return `${y}年${monthNames[m]}`
})

const calendarCells = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const firstWeekday = firstDay.getDay()
  const daysInMonth = lastDay.getDate()
  const cells = []
  for (let i = 0; i < firstWeekday; i++) cells.push({ day: null, key: `e-${i}` })
  const today = new Date()
  for (let day = 1; day <= daysInMonth; day++) {
    const hasEvent = Object.prototype.hasOwnProperty.call(eventsData, String(day))
    const isToday =
      year === today.getFullYear() && month === today.getMonth() && day === today.getDate()
    cells.push({ day, hasEvent, isToday, key: `d-${day}` })
  }
  return cells
})

function prevMonth() {
  const d = new Date(currentDate.value)
  d.setMonth(d.getMonth() - 1)
  currentDate.value = d
}
function nextMonth() {
  const d = new Date(currentDate.value)
  d.setMonth(d.getMonth() + 1)
  currentDate.value = d
}

function onDayClick(day, hasEvent) {
  if (!hasEvent) return
  const ev = eventsData[day]
  if (ev) {
    modalEvent.value = ev
    modalOpen.value = true
  }
}

const allEventCards = [
  {
    id: 'a',
    category: 'online',
    extra: false,
    img: '/images/33.jpg',
    badge: '线上活动',
    badgeClass: 'bg-primary',
    date: '2025.06.01 - 2025.07.31',
    title: 'My Melody 创意绘画大赛',
    desc: '发挥你的创意，画出心中的 My Melody，赢取丰厚奖品和官方认证。',
    metaIcon: 'ri-gift-line',
    meta: ['奖品:', '限定版玩偶'],
    btn: '参与活动',
  },
  {
    id: 'b',
    category: 'online',
    extra: false,
    img: '/images/31.jpg',
    badge: '线上活动',
    badgeClass: 'bg-primary',
    date: '2025.06.15 - 2025.08.15',
    title: '我和 My Melody 的美好时光',
    desc: '分享你与 My Melody 的美好瞬间，记录生活中的可爱时刻。',
    metaIcon: 'ri-gift-line',
    meta: ['奖品:', '精美周边套装'],
    btn: '参与活动',
  },
  {
    id: 'c',
    category: 'offline',
    extra: false,
    img: '/images/30.jpg',
    badge: '线下活动',
    badgeClass: 'bg-success',
    date: '2025.07.01 - 2025.07.30',
    title: 'My Melody 主题咖啡厅',
    desc: '限时开放的主题咖啡厅，品尝可爱造型的美食和饮品。',
    metaIcon: 'ri-map-pin-line',
    meta: ['香港 海港城', '预约:', '需提前预约'],
    btn: '立即预约',
  },
  {
    id: 'd',
    category: 'offline',
    extra: true,
    img: '/images/32.jpg',
    badge: '线下活动',
    badgeClass: 'bg-success',
    date: '2025.06.10 - 2025.08.10',
    title: 'My Melody 艺术主题展',
    desc: '探索 My Melody 的艺术世界，欣赏限定艺术作品和互动装置。',
    metaIcon: 'ri-map-pin-line',
    meta: ['江苏 苏州', '门票:', '¥68起'],
    btn: '购买门票',
  },
  {
    id: 'e',
    category: 'contest',
    extra: true,
    img: '/images/34.jpg',
    badge: '比赛活动',
    badgeClass: 'bg-danger',
    date: '2025.09.01 - 2025.09.30',
    title: 'My Melody Cosplay 大赛',
    desc: '扮演你最爱的 My Melody 角色，展现最完美的造型和表演。',
    metaIcon: 'ri-trophy-line',
    meta: ['奖品:', '限定版奖品'],
    btn: '查看详情',
  },
  {
    id: 'f',
    category: 'limited',
    extra: true,
    img: '/images/35.jpg',
    badge: '限时活动',
    badgeClass: 'bg-warning text-dark',
    date: '仅剩 2天',
    title: 'My Melody 限定商品抢购',
    desc: '限量发售的主题商品，数量有限，先到先得。',
    metaIcon: 'ri-shopping-bag-line',
    meta: ['折扣:', '限时7折'],
    btn: '立即抢购',
  },
]

const visibleCards = computed(() => {
  const kw = searchKeyword.value.trim().toLowerCase()
  let list = allEventCards.filter((card) => {
    if (!kw) return true
    const t = `${card.title} ${card.desc} ${card.meta.join(' ')}`.toLowerCase()
    return t.includes(kw)
  })
  if (!kw && !loadMoreExpanded.value) {
    list = list.filter((c) => !c.extra)
  }
  return list
})

const showLoadMoreBtn = computed(() => {
  if (searchKeyword.value.trim()) return false
  return !loadMoreExpanded.value
})

function loadMore() {
  loadMoreExpanded.value = true
}

function doSearch() {
  /* filtered by visibleCards */
}
</script>

<template>
  <main>
    <section
      class="relative mb-12 flex flex-col items-center justify-center bg-cover bg-center px-4 pt-32 pb-16 text-center text-white"
      style="background-image: url('/images/95.jpg')"
    >
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 to-[#1a1a1a]" />
      <div class="relative z-[2] mx-auto w-full max-w-7xl px-4">
        <h1 class="mb-3 font-pacifico text-5xl font-bold drop-shadow md:text-6xl">Events Center</h1>
        <p class="text-xl opacity-90">参与我们的精彩活动，赢取限量周边！</p>
      </div>
    </section>

    <div class="mx-auto max-w-7xl px-4 pb-5">
      <div class="mb-5 flex justify-center">
        <div class="w-full max-w-2xl">
          <div class="glass-card flex overflow-hidden rounded-full border-secondary">
            <span class="flex items-center border-0 bg-transparent pl-3 text-muted"><i class="ri-search-line" /></span>
            <input
              v-model="searchKeyword"
              type="text"
              class="w-full border-0 bg-transparent px-2 py-3 text-white outline-none placeholder:text-white/40"
              placeholder="搜索活动..."
              @keydown.enter="doSearch"
            />
            <button type="button" class="btn-glass m-1 rounded-full bg-[#FF69B4] px-4 text-white hover:opacity-90" @click="doSearch">
              搜索
            </button>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="w-full lg:w-2/3">
          <div class="flex flex-col gap-4">
            <div
              v-for="card in visibleCards"
              :key="card.id"
              class="event-card-container overflow-hidden rounded-xl border-0 glass-card"
            >
              <div class="flex flex-col overflow-hidden md:flex-row">
                <div class="relative min-h-[250px] w-full overflow-hidden md:w-1/3">
                  <img :src="card.img" :alt="card.title" class="absolute inset-0 h-full w-full object-cover" />
                  <span
                    class="absolute left-0 top-0 m-3 rounded-pill px-3 py-1 text-sm text-white shadow"
                    :class="card.badgeClass"
                    >{{ card.badge }}</span
                  >
                </div>
                <div class="flex w-full flex-1 flex-col justify-between p-4 md:w-2/3">
                  <div>
                    <div class="mb-2 flex justify-between">
                      <small class="text-muted"><i class="ri-time-line mr-1" />{{ card.date }}</small>
                    </div>
                    <h3 class="mb-3 text-xl font-bold">{{ card.title }}</h3>
                    <p class="mb-3 text-secondary">{{ card.desc }}</p>
                    <div class="mb-3 flex items-center text-sm text-muted">
                      <i :class="[card.metaIcon, 'mr-2 text-[#FF69B4]']" />
                      <template v-if="card.metaIcon === 'ri-map-pin-line'">
                        <span class="me-3 text-white">{{ card.meta[0] }}</span>
                        <span class="me-1 text-white">{{ card.meta[1] }}</span>
                        <span>{{ card.meta[2] }}</span>
                      </template>
                      <template v-else-if="card.id === 'f'">
                        <span class="me-1 text-white">{{ card.meta[0] }}</span>
                        <span>{{ card.meta[1] }}</span>
                      </template>
                      <template v-else>
                        <span class="me-1 text-white">{{ card.meta[0] }}</span>
                        <span>{{ card.meta[1] }}</span>
                      </template>
                    </div>
                  </div>
                  <button type="button" class="btn-glass w-auto self-start rounded-full px-4">{{ card.btn }}</button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="showLoadMoreBtn" class="mt-5 text-center">
            <button type="button" class="btn-glass rounded-full px-5 py-3 text-white shadow-sm" @click="loadMore">
              加载更多活动 <i class="ri-arrow-down-line ms-2" />
            </button>
          </div>
        </div>

        <div class="w-full lg:w-1/3">
          <div class="glass-card sticky p-4" style="top: 120px">
            <h3 class="mb-4 text-lg font-bold text-white">活动日历</h3>
            <div class="mb-3 flex items-center justify-between">
              <button type="button" class="btn-glass flex h-8 w-8 items-center justify-center rounded-full p-0" @click="prevMonth">
                <i class="ri-arrow-left-s-line" />
              </button>
              <span class="font-bold text-[#FF69B4]">{{ monthLabel }}</span>
              <button type="button" class="btn-glass flex h-8 w-8 items-center justify-center rounded-full p-0" @click="nextMonth">
                <i class="ri-arrow-right-s-line" />
              </button>
            </div>
            <div class="mb-2 grid grid-cols-7 text-center text-xs text-muted">
              <div>日</div>
              <div>一</div>
              <div>二</div>
              <div>三</div>
              <div>四</div>
              <div>五</div>
              <div>六</div>
            </div>
            <div class="grid grid-cols-7 gap-1.5 text-center text-sm">
              <button
                v-for="cell in calendarCells"
                :key="cell.key"
                type="button"
                :disabled="cell.day == null"
                :class="[
                  'flex h-[50px] items-center justify-center rounded-full transition',
                  cell.day == null ? 'invisible cursor-default' : 'cursor-pointer text-white/70 hover:bg-[#FF69B4]/20',
                  cell.hasEvent ? 'bg-[#FF69B4] font-bold text-white shadow-[0_0_10px_rgba(255,105,180,0.5)]' : '',
                  cell.isToday ? 'border-2 border-[#FF69B4]' : '',
                ]"
                @click="cell.day != null && onDayClick(cell.day, cell.hasEvent)"
              >
                {{ cell.day }}
              </button>
            </div>
            <div class="mt-4 border-t border-secondary pt-3">
              <h4 class="mb-3 text-sm font-bold text-white">即将开始</h4>
              <div class="mb-3 flex items-center">
                <div class="me-3 w-[50px] rounded bg-[#FF69B4] p-2 text-center text-white">
                  <div class="text-xs">6月</div>
                  <div class="mb-0 text-2xl font-bold">01</div>
                </div>
                <div>
                  <h5 class="mb-1 text-sm font-semibold text-white">My Melody 快乐茶话会</h5>
                  <small class="text-muted">上海市静安区大悦城</small>
                </div>
              </div>
              <div class="flex items-center">
                <div class="me-3 w-[50px] rounded bg-[#0dcaf0] p-2 text-center text-white">
                  <div class="text-xs">6月</div>
                  <div class="mb-0 text-2xl font-bold">15</div>
                </div>
                <div>
                  <h5 class="mb-1 text-sm font-semibold text-white">Cosplay 大赛</h5>
                  <small class="text-muted">线上参与</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="modalOpen && modalEvent"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
        @click.self="modalOpen = false"
      >
        <div class="glass-card w-full max-w-lg rounded-xl border-0 p-0">
          <div class="flex items-center justify-between border-b border-secondary p-4">
            <h5 class="font-bold text-white">{{ modalEvent.title }}</h5>
            <button type="button" class="text-white/70 hover:text-white" @click="modalOpen = false"><i class="ri-close-line text-2xl" /></button>
          </div>
          <div class="p-4 text-white">
            <div class="mb-3 flex items-center text-[#FF69B4]">
              <i class="ri-calendar-event-line mr-2" />
              <span class="font-bold">{{ modalEvent.date }}</span>
            </div>
            <p class="mb-4 opacity-75">{{ modalEvent.desc }}</p>
            <div class="flex items-center text-sm text-white/50">
              <i class="ri-map-pin-line mr-2" />
              <span>{{ modalEvent.location }}</span>
            </div>
          </div>
          <div class="flex justify-end gap-2 border-t border-secondary p-3">
            <button type="button" class="btn-glass rounded-full px-4 py-2 text-sm" @click="modalOpen = false">关闭</button>
            <button type="button" class="rounded-full bg-[#FF69B4] px-4 py-2 text-sm text-white">参加活动</button>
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
.rounded-pill {
  border-radius: 9999px;
}
.bg-primary {
  background-color: #0d6efd;
}
.bg-success {
  background-color: #198754;
}
.bg-danger {
  background-color: #dc3545;
}
.bg-warning {
  background-color: #ffc107;
}
</style>
