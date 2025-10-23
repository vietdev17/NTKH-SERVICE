import { StateCreator } from "zustand"

export interface PosSlice {
  // State
  cart: any[]
  currentCustomer: any | null
  paymentMethod: string
  discountAmount: number
  taxAmount: number
  subtotal: number
  total: number
  cashReceived: number
  changeAmount: number
  isLoading: boolean
  error: string | null

  // Actions
  addToCart: (product: any, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  setCurrentCustomer: (customer: any | null) => void
  setPaymentMethod: (method: string) => void
  setDiscountAmount: (amount: number) => void
  setCashReceived: (amount: number) => void
  calculateTotals: () => void
  processSale: () => Promise<void>
  resetPOS: () => void
}

export const createPosStore: StateCreator<PosSlice> = (set, get) => ({
  cart: [],
  currentCustomer: null,
  paymentMethod: "cash",
  discountAmount: 0,
  taxAmount: 0,
  subtotal: 0,
  total: 0,
  cashReceived: 0,
  changeAmount: 0,
  isLoading: false,
  error: null,

  addToCart: (product: any, quantity: number) => {
    const { cart } = get()
    const existingItem = cart.find(item => item.product._id === product._id)

    if (existingItem) {
      const updatedCart = cart.map(item =>
        item.product._id === product._id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      )
      set({ cart: updatedCart })
    } else {
      set({
        cart: [...cart, { product, quantity, price: product.price }]
      })
    }

    get().calculateTotals()
  },

  removeFromCart: (productId: string) => {
    const { cart } = get()
    const updatedCart = cart.filter(item => item.product._id !== productId)
    set({ cart: updatedCart })
    get().calculateTotals()
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(productId)
      return
    }

    const { cart } = get()
    const updatedCart = cart.map(item =>
      item.product._id === productId
        ? { ...item, quantity }
        : item
    )
    set({ cart: updatedCart })
    get().calculateTotals()
  },

  clearCart: () => {
    set({
      cart: [],
      currentCustomer: null,
      paymentMethod: "cash",
      discountAmount: 0,
      taxAmount: 0,
      subtotal: 0,
      total: 0,
      cashReceived: 0,
      changeAmount: 0,
    })
  },

  setCurrentCustomer: (customer: any | null) => {
    set({ currentCustomer: customer })
  },

  setPaymentMethod: (method: string) => {
    set({ paymentMethod: method })
  },

  setDiscountAmount: (amount: number) => {
    set({ discountAmount: amount })
    get().calculateTotals()
  },

  setCashReceived: (amount: number) => {
    const { total } = get()
    set({
      cashReceived: amount,
      changeAmount: Math.max(0, amount - total)
    })
  },

  calculateTotals: () => {
    const { cart, discountAmount } = get()
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const taxAmount = subtotal * 0.1 // 10% tax
    const total = Math.max(0, subtotal + taxAmount - discountAmount)

    const { cashReceived } = get()
    const changeAmount = Math.max(0, cashReceived - total)

    set({
      subtotal,
      taxAmount,
      total,
      changeAmount,
    })
  },

  processSale: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      await mockProcessSale({
        cart: get().cart,
        customer: get().currentCustomer,
        paymentMethod: get().paymentMethod,
        total: get().total,
        cashReceived: get().cashReceived,
      })

      set({ isLoading: false })
      get().clearCart()
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to process sale",
        isLoading: false,
      })
    }
  },

  resetPOS: () => {
    set({
      cart: [],
      currentCustomer: null,
      paymentMethod: "cash",
      discountAmount: 0,
      taxAmount: 0,
      subtotal: 0,
      total: 0,
      cashReceived: 0,
      changeAmount: 0,
      isLoading: false,
      error: null,
    })
  },
})

// Mock API function
async function mockProcessSale(saleData: any): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 1000))
}