import { StateCreator } from "zustand"

export interface OrderSlice {
  // State
  orders: any[]
  currentOrder: any | null
  isLoading: boolean
  error: string | null

  // Actions
  fetchOrders: () => Promise<void>
  fetchOrderById: (id: string) => Promise<void>
  createOrder: (orderData: any) => Promise<void>
  updateOrderStatus: (id: string, status: string) => Promise<void>
  resetOrders: () => void
}

export const createOrderStore: StateCreator<OrderSlice> = (set, get) => ({
  orders: [],
  currentOrder: null,
  isLoading: false,
  error: null,

  fetchOrders: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const orders = await mockFetchOrders()
      set({ orders, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch orders",
        isLoading: false,
      })
    }
  },

  fetchOrderById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const order = await mockFetchOrderById(id)
      set({ currentOrder: order, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch order",
        isLoading: false,
      })
    }
  },

  createOrder: async (orderData: any) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const order = await mockCreateOrder(orderData)
      set({
        orders: [order, ...get().orders],
        currentOrder: order,
        isLoading: false
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to create order",
        isLoading: false,
      })
    }
  },

  updateOrderStatus: async (id: string, status: string) => {
    try {
      // TODO: Replace with actual API call
      await mockUpdateOrderStatus(id, status)

      const { orders } = get()
      const updatedOrders = orders.map(order =>
        order._id === id ? { ...order, status } : order
      )
      set({ orders: updatedOrders })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update order status",
      })
    }
  },

  resetOrders: () => {
    set({
      orders: [],
      currentOrder: null,
      isLoading: false,
      error: null,
    })
  },
})

// Mock API functions
async function mockFetchOrders(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchOrderById(id: string): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 300))
  throw new Error("Order not found")
}

async function mockCreateOrder(orderData: any): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return { _id: "1", ...orderData, status: "pending", createdAt: new Date() }
}

async function mockUpdateOrderStatus(id: string, status: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300))
}