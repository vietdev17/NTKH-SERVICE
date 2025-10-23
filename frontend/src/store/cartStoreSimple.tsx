"use client"

import { create } from "zustand"

// Simplified Cart Item interface for demo
export interface CartItem {
  id: string
  name: string
  slug: string
  price: number
  image: string
  quantity: number
  addedAt: Date
}

// Cart Store interface
interface CartState {
  items: CartItem[]
  totalItems: number
  isOpen: boolean
}

// Cart Actions interface
interface CartActions {
  addItem: (item: CartItem, quantity?: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  toggleCart: () => void
  getTotalItems: () => number
}

// Create cart store with Zustand
export const useCartStore = create<CartState & CartActions>()((set, get) => ({
  // Initial state
  items: [],
  totalItems: 0,
  isOpen: false,

  // Actions
  addItem: (item, quantity = 1) => {
    const { items, totalItems } = get()
    const existingItem = items.find(existingItem => existingItem.id === item.id)

    if (existingItem) {
      // Update quantity of existing item
      existingItem.quantity += quantity
      set({ items: [...items], totalItems: get().totalItems + quantity })
    } else {
      // Add new item
      set({
        items: [...items, { ...item, addedAt: new Date() }],
        totalItems: totalItems + quantity
      })
    }
  },

  removeItem: (id) => {
    const { items, totalItems } = get()
    const updatedItems = items.filter(item => item.id !== id)
    const removedItem = items.find(item => item.id === id)
    const newTotalItems = get().totalItems - (removedItem?.quantity || 1)
    set({ items: updatedItems, totalItems: newTotalItems })
  },

  clearCart: () => {
    set({ items: [], totalItems: 0 })
  },

  toggleCart: () => {
    set({ isOpen: !get().isOpen })
  },

  getTotalItems: () => {
    return get().totalItems
  }
}))