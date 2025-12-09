import { defineStore } from 'pinia'

export type CartItem = {
  id: string
  title: string
  price: number
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),

  getters: {

    totalItems: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),

    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),

    deliveryCost: () => 300,

    totalWithDelivery: (state) => this.totalPrice + this.deliveryCost
  },

  actions: {
    addToCart(product: { id: string; title: string; price: string | number }) {
      const price = typeof product.price === 'string'
        ? parseFloat(product.price.replace(/\s/g, ''))
        : product.price

      const existing = this.items.find(item => item.id === product.id)

      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({
          id: product.id,
          title: product.title,
          price,
          quantity: 1
        })
      }
    },

    updateQuantity(id: string, delta: number) {
      const item = this.items.find(i => i.id === id)
      if (item) {
        item.quantity = Math.max(1, item.quantity + delta)
        if (item.quantity <= 0) this.removeItem(id)
      }
    },

    setQuantity(id: string, quantity: number) {
      const item = this.items.find(i => i.id === id)
      if (item && quantity > 0) {
        item.quantity = quantity
      } else if (item) {
        this.removeItem(id)
      }
    },

    removeItem(id: string) {
      this.items = this.items.filter(item => item.id !== id)
    },

    clear() {
      this.items = []
    }
  }
})