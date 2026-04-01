import { defineStore } from 'pinia'

const STORAGE_KEY = 'cartItems'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadCart(),
  }),
  getters: {
    totalCount: (s) => s.items.reduce((n, it) => n + (it.quantity || 1), 0),
    selectedTotal(state) {
      return state.items
        .filter((it) => it.checked !== false)
        .reduce((sum, it) => sum + it.price * (it.quantity || 1), 0)
    },
  },
  actions: {
    persist() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    addItem({ productId, name, price, image, quantity = 1, spec = '默认' }) {
      const cart = [...this.items]
      const i = cart.findIndex((x) => x.productId === productId && x.spec === spec)
      if (i > -1) {
        cart[i].quantity = (cart[i].quantity || 1) + quantity
      } else {
        cart.push({
          productId,
          name,
          price,
          image,
          quantity,
          spec,
          checked: true,
        })
      }
      this.items = cart
      this.persist()
    },
    updateQuantity(index, quantity) {
      if (!this.items[index]) return
      const q = Math.max(1, quantity)
      this.items[index].quantity = q
      this.persist()
    },
    toggleChecked(index, checked) {
      if (!this.items[index]) return
      this.items[index].checked = checked
      this.persist()
    },
    removeAt(index) {
      this.items.splice(index, 1)
      this.persist()
    },
    clear() {
      this.items = []
      this.persist()
    },
  },
})
