import { StateCreator } from "zustand"

export interface InventorySlice {
  // State
  inventory: any[]
  lowStockItems: any[]
  isLoading: boolean
  error: string | null

  // Actions
  fetchInventory: () => Promise<void>
  fetchLowStockItems: () => Promise<void>
  updateStock: (productId: string, quantity: number) => Promise<void>
  resetInventory: () => void
}

export const createInventoryStore: StateCreator<InventorySlice> = (set, get) => ({
  inventory: [],
  lowStockItems: [],
  isLoading: false,
  error: null,

  fetchInventory: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const inventory = await mockFetchInventory()
      set({ inventory, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch inventory",
        isLoading: false,
      })
    }
  },

  fetchLowStockItems: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const lowStockItems = await mockFetchLowStockItems()
      set({ lowStockItems, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch low stock items",
        isLoading: false,
      })
    }
  },

  updateStock: async (productId: string, quantity: number) => {
    try {
      // TODO: Replace with actual API call
      await mockUpdateStock(productId, quantity)

      const { inventory } = get()
      const updatedInventory = inventory.map(item =>
        item.product === productId ? { ...item, stock: quantity } : item
      )
      set({ inventory: updatedInventory })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update stock",
      })
    }
  },

  resetInventory: () => {
    set({
      inventory: [],
      lowStockItems: [],
      isLoading: false,
      error: null,
    })
  },
})

// Mock API functions
async function mockFetchInventory(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchLowStockItems(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockUpdateStock(productId: string, quantity: number): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300))
}