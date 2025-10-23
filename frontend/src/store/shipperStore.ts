import { StateCreator } from "zustand"

export interface ShipperSlice {
  // State
  shippers: any[]
  deliveries: any[]
  currentDelivery: any | null
  isLoading: boolean
  error: string | null

  // Actions
  fetchShippers: () => Promise<void>
  fetchDeliveries: () => Promise<void>
  fetchDeliveryById: (id: string) => Promise<void>
  updateDeliveryStatus: (id: string, status: string, data?: any) => Promise<void>
  assignShipper: (orderId: string, shipperId: string) => Promise<void>
  resetShippers: () => void
}

export const createShipperStore: StateCreator<ShipperSlice> = (set, get) => ({
  shippers: [],
  deliveries: [],
  currentDelivery: null,
  isLoading: false,
  error: null,

  fetchShippers: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const shippers = await mockFetchShippers()
      set({ shippers, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch shippers",
        isLoading: false,
      })
    }
  },

  fetchDeliveries: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const deliveries = await mockFetchDeliveries()
      set({ deliveries, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch deliveries",
        isLoading: false,
      })
    }
  },

  fetchDeliveryById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const delivery = await mockFetchDeliveryById(id)
      set({ currentDelivery: delivery, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch delivery",
        isLoading: false,
      })
    }
  },

  updateDeliveryStatus: async (id: string, status: string, data?: any) => {
    try {
      // TODO: Replace with actual API call
      await mockUpdateDeliveryStatus(id, status, data)

      const { deliveries } = get()
      const updatedDeliveries = deliveries.map(delivery =>
        delivery._id === id ? { ...delivery, status, ...data } : delivery
      )
      set({ deliveries: updatedDeliveries })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update delivery status",
      })
    }
  },

  assignShipper: async (orderId: string, shipperId: string) => {
    try {
      // TODO: Replace with actual API call
      await mockAssignShipper(orderId, shipperId)
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to assign shipper",
      })
    }
  },

  resetShippers: () => {
    set({
      shippers: [],
      deliveries: [],
      currentDelivery: null,
      isLoading: false,
      error: null,
    })
  },
})

// Mock API functions
async function mockFetchShippers(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchDeliveries(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchDeliveryById(id: string): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 300))
  throw new Error("Delivery not found")
}

async function mockUpdateDeliveryStatus(id: string, status: string, data?: any): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300))
}

async function mockAssignShipper(orderId: string, shipperId: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300))
}