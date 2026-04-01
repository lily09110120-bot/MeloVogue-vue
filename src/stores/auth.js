import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    email: localStorage.getItem('authEmail') || '',
  }),
  actions: {
    login(email) {
      this.isLoggedIn = true
      this.email = email
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('authEmail', email)
    },
    logout() {
      this.isLoggedIn = false
      this.email = ''
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('authEmail')
    },
  },
})
