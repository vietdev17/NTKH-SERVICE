import { StateCreator } from "zustand"
import { create } from "zustand"
import { Product, ProductVariantValue } from "@/types"

// Cart item interface (simplified for demo)
export interface CartItem {
  id: string
  name: string
  slug: string
  price: number
  image: string
  quantity: number
  addedAt: Date
}

// Cart store interface
export interface CartSlice {
  // State
  items: CartItem[]
  isOpen: boolean
  isUpdating: boolean
  couponCode: string | null
  discount: number
  discountType: "percentage" | "fixed"
  shipping: number
  shippingMethod: string | null

  // Computed values
  itemCount: number
  subtotal: number
  total: number
  totalWeight: number

  // Actions
  addItem: (product: Product, quantity: number, variants?: { [key: string]: ProductVariantValue }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  applyCoupon: (code: string) => Promise<void>
  removeCoupon: () => void
  setShippingMethod: (method: string, cost: number) => void
  increaseQuantity: (id: string) => void
  decreaseQuantity: (id: string) => void

  // Internal actions
  calculateTotals: () => void
  resetCart: () => void
}

// Create cart store
export const createCartStore: StateCreator<CartSlice> = (set, get) => ({
  // Initial state
  items: [],
  isOpen: false,
  isUpdating: false,
  couponCode: null,
  discount: 0,
  discountType: "percentage",
  shipping: 0,
  shippingMethod: null,

  // Computed values (calculated in calculateTotals)
  itemCount: 0,
  subtotal: 0,
  total: 0,
  totalWeight: 0,

  // Actions
  addItem: (product: Product, quantity: number, variants = {}) => {
    const { items } = get()

    // Generate unique item ID based on product and variants
    const variantKey = Object.values(variants)
      .map(v => v.value)
      .sort()
      .join("-")
    const itemId = `${product.id}-${variantKey}`

    // Check if item already exists in cart
    const existingItemIndex = items.findIndex(item => item.id === itemId)

    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      const updatedItems = [...items]
      updatedItems[existingItemIndex].quantity += quantity
      updatedItems[existingItemIndex].totalPrice = updatedItems[existingItemIndex].price * updatedItems[existingItemIndex].quantity

      set({ items: updatedItems })
    } else {
      // Add new item
      const newItem: CartItem = {
        id: itemId,
        product,
        quantity,
        variants,
        price: product.salePrice || product.price,
        totalPrice: (product.salePrice || product.price) * quantity,
        addedAt: new Date(),
      }

      set({ items: [...items, newItem] })
    }

    get().calculateTotals()
  },

  removeItem: (id: string) => {
    const { items } = get()
    const updatedItems = items.filter(item => item.id !== id)
    set({ items: updatedItems })
    get().calculateTotals()
  },

  updateQuantity: (id: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(id)
      return
    }

    const { items } = get()
    const updatedItems = items.map(item =>
      item.id === id
        ? { ...item, quantity, totalPrice: item.price * quantity }
        : item
    )

    set({ items: updatedItems })
    get().calculateTotals()
  },

  clearCart: () => {
    set({
      items: [],
      couponCode: null,
      discount: 0,
      shipping: 0,
      shippingMethod: null,
    })
    get().calculateTotals()
  },

  toggleCart: () => {
    set({ isOpen: !get().isOpen })
  },

  openCart: () => {
    set({ isOpen: true })
  },

  closeCart: () => {
    set({ isOpen: false })
  },

  applyCoupon: async (code: string) => {
    set({ isUpdating: true })

    try {
      // TODO: Replace with actual API call
      const couponData = await mockValidateCoupon(code)

      set({
        couponCode: code,
        discount: couponData.discount,
        discountType: couponData.type,
        isUpdating: false,
      })

      get().calculateTotals()
    } catch (error) {
      set({
        isUpdating: false,
      })
      throw error
    }
  },

  removeCoupon: () => {
    set({
      couponCode: null,
      discount: 0,
      discountType: "percentage",
    })
    get().calculateTotals()
  },

  setShippingMethod: (method: string, cost: number) => {
    set({
      shippingMethod: method,
      shipping: cost,
    })
    get().calculateTotals()
  },

  increaseQuantity: (id: string) => {
    const { items } = get()
    const item = items.find(item => item.id === id)
    if (item) {
      get().updateQuantity(id, item.quantity + 1)
    }
  },

  decreaseQuantity: (id: string) => {
    const { items } = get()
    const item = items.find(item => item.id === id)
    if (item) {
      get().updateQuantity(id, item.quantity - 1)
    }
  },

  // Internal actions
  calculateTotals: () => {
    const { items, discount, discountType, shipping } = get()

    const itemCount = items.reduce((total, item) => total + item.quantity, 0)
    const subtotal = items.reduce((total, item) => total + item.totalPrice, 0)
    const totalWeight = items.reduce((total, item) => {
      const weight = item.product.weight || 0
      return total + (weight * item.quantity)
    }, 0)

    // Calculate discount
    let discountAmount = 0
    if (discountType === "percentage") {
      discountAmount = subtotal * (discount / 100)
    } else {
      discountAmount = Math.min(discount, subtotal)
    }

    const total = Math.max(0, subtotal - discountAmount + shipping)

    set({
      itemCount,
      subtotal,
      total,
      totalWeight,
    })
  },

  resetCart: () => {
    set({
      items: [],
      isOpen: false,
      isUpdating: false,
      couponCode: null,
      discount: 0,
      discountType: "percentage",
      shipping: 0,
      shippingMethod: null,
      itemCount: 0,
      subtotal: 0,
      total: 0,
      totalWeight: 0,
    })
  },
})

// Mock API function
async function mockValidateCoupon(code: string): Promise<{ discount: number; type: "percentage" | "fixed" }> {
  await new Promise(resolve => setTimeout(resolve, 500))

  // Mock coupon validation
  const coupons: Record<string, { discount: number; type: "percentage" | "fixed" }> = {
    "SAVE10": { discount: 10, type: "percentage" },
    "SAVE20": { discount: 20, type: "percentage" },
    "FLAT50": { discount: 50, type: "fixed" },
    "WELCOME": { discount: 15, type: "percentage" },
  }

  const coupon = coupons[code.toUpperCase()]
  if (!coupon) {
    throw new Error("Invalid coupon code")
  }

  return coupon
}

// Create and export the cart store hook
export const useCartStore = create<CartSlice>()(
  createCartStore(
    (set, get) => ({
      ...createCartStore(set, get),
      // Add a simpler addItem function for basic usage
      addItem: (item: { id: string; name: string; price: number; image: string; quantity: number; slug: string }, quantity?: number) => {
        const cartItem: CartItem = {
          id: item.id,
          name: item.name,
          slug: item.slug,
          price: item.price,
          image: item.image,
          quantity: quantity || 1,
          addedAt: new Date()
        }

        // Add item to cart (simplified implementation)
        const { items } = get()
        const existingItemIndex = items.findIndex(existingItem => existingItem.id === cartItem.id)

        if (existingItemIndex >= 0) {
          // Update existing item quantity
          const updatedItems = [...items]
          updatedItems[existingItemIndex].quantity += cartItem.quantity
          updatedItems[existingItemIndex].totalPrice = updatedItems[existingItemIndex].price * updatedItems[existingItemIndex].quantity
          set({ items: updatedItems })
        } else {
          // Add new item
          const newItem: CartItem = {
            ...cartItem,
            totalPrice: cartItem.price * cartItem.quantity
          }
          set({ items: [...items, newItem] })
        }
      }
    })
  )
)