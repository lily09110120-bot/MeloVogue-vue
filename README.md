MeloVogue（My Melody 主题品牌站 & 轻量电商 Demo）

一个基于 "Vue 3 + Vite + Vue Router + Pinia + TailwindCSS" 的单页应用（SPA）。
项目以三丽鸥的卡通角色—— “My Melody” 主题视觉为载体，完整串联 "内容模块（新闻 / 活动 / 视频）" 与 **交易链路（商品列表 → 商品详情 → 购物车 → 结算）**，并提供 **登录 / 注册** 的前端交互与状态管理示例。

> 说明：本项目为学习与作品集展示用途，登录/下单均为本地模拟；图片/角色素材归原版权方所有，请勿用于商业用途。

- **Vercel**：[melovoguevue.vercel.app](https://melovoguevue.vercel.app)

## 功能一览

- **首页（Home）**：沉浸式全屏分栏交互 Banner（点击切换激活态），引导进入新品与活动页
- **商品列表（/products）**：
  - 分类筛选（玩偶/服饰/文具/家居/配饰）
  - 关键词搜索
  - 排序（价格升序/降序）
  - “加载更多”展示策略（默认首屏限制数量，提升信息密度）
- **商品详情（/products/:id）**：
  - 图库预览（主图 + 可选缩略图）
  - 规格选择（如 S/M/L 不同价格）
  - 数量增减与校验
  - 加入购物车（与列表卡片一致的加入体验）
- **购物车（/cart）**：
  - 勾选结算、数量调整、删除
  - 已勾选商品合计金额计算
  - 状态持久化（刷新不丢）
- **结算（/checkout）**：
  - 收货信息表单校验
  - 订单摘要与总价展示
  - 提交订单（模拟）后清空购物车并回到首页
- **新闻资讯（/news）**：
  - 分类筛选（全部/新品/活动）
  - 关键词搜索（标题/描述）
  - 卡片式资讯流布局
- **活动中心（/events）**：
  - 活动搜索
  - “加载更多”展开策略
  - 日历视图（带事件高亮），点击日期弹窗展示活动详情（Teleport + Modal）
- **视频专区（/videos）**：
  - 卡片点击打开弹窗播放（Teleport）
  - 弹窗打开自动播放，关闭自动暂停
- **登录 / 注册（/login、/register）**：
  - 登录：邮箱格式校验、密码长度校验、记住邮箱（localStorage）
  - 注册：密码强度校验（≥8 且含字母+数字）、确认密码一致校验（localStorage 模拟）
  - 登录态：Pinia 统一管理，Navbar 根据登录态展示「登录/注册」或「邮箱/退出」

## 技术栈

- **框架**：Vue 3（`<script setup>`）
- **构建工具**：Vite
- **路由**：Vue Router 4（含 `scrollBehavior` 回到顶部、路由懒加载）
- **状态管理**：Pinia（购物车、登录态）
- **样式**：TailwindCSS + 少量 scoped CSS（全局提供 `glass-card` 等通用工具类）
- **数据**：本地 mock（`src/mock/products.json`）

## 项目亮点（面试可讲）

- **完整业务闭环**：从商品浏览、详情规格选择到购物车与结算，覆盖典型电商前端核心交互
- **状态管理与持久化**：Pinia 管理购物车/登录态，购物车落地 `localStorage`，刷新不丢数据
- **模块化与复用**：`ProductCard` 作为列表与交互入口复用；Navbar 根据路由与登录态动态渲染
- **路由性能优化**：除首页外页面采用动态 import 懒加载，降低首屏包体
- **交互细节**：弹窗视频播放（Teleport）、活动日历弹窗、列表筛选/搜索/排序的组合逻辑

## 快速开始

### 环境要求

- Node.js **18+**（推荐 18/20）
- npm（或 pnpm/yarn 也可自行替换命令）

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

### 打包构建

```bash
npm run build
```

### 本地预览构建产物

```bash
npm run preview
```

## 目录结构

```text
MeloVogue-vue/
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ assets/
│  │  └─ main.css              # Tailwind 入口 + 全局工具类
│  ├─ components/
│  │  ├─ Navbar.vue
│  │  ├─ Footer.vue
│  │  └─ ProductCard.vue
│  ├─ mock/
│  │  └─ products.json         # 商品数据（本地 mock）
│  ├─ router/
│  │  └─ index.js              # 路由与滚动行为
│  ├─ stores/
│  │  ├─ auth.js               # 登录态（localStorage）
│  │  └─ cart.js               # 购物车（localStorage 持久化）
│  ├─ views/
│  │  ├─ Home.vue
│  │  ├─ ProductList.vue
│  │  ├─ ProductDetail.vue
│  │  ├─ Cart.vue
│  │  ├─ Checkout.vue
│  │  ├─ News.vue
│  │  ├─ Events.vue
│  │  ├─ Videos.vue
│  │  ├─ Contact.vue
│  │  ├─ Login.vue
│  │  └─ Register.vue
│  ├─ App.vue
│  └─ main.js
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
└─ package.json
```

## 路由一览

- `/`：首页
- `/products`：商品列表
- `/products/:id`：商品详情
- `/cart`：购物车
- `/checkout`：结算
- `/news`：新闻资讯
- `/events`：活动中心
- `/videos`：视频专区
- `/contact`：联系我们
- `/login`：登录
- `/register`：注册


## License

本仓库代码可作为学习与作品集展示参考；主题素材归原版权方所有，请勿用于商业用途。
