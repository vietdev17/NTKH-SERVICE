// Store index file - exports all stores
import { create } from "zustand"
import { devtools, persist } from "zustand/middleware"

// Import individual stores
import { createAuthStore, AuthSlice } from "./authStore"
import { createCartStore, CartSlice } from "./cartStore"
import { createProductStore, ProductSlice } from "./productStore"
import { createOrderStore, OrderSlice } from "./orderStore"
import { createInventoryStore, InventorySlice } from "./inventoryStore"
import { createCustomerStore, CustomerSlice } from "./customerStore"
import { createShipperStore, ShipperSlice } from "./shipperStore"
import { createPosStore, PosSlice } from "./posStore"
import { createNotificationStore, NotificationSlice } from "./notificationStore"
import { createUIStore, UISlice } from "./uiStore"

// Combined store type
export type AppStore = AuthSlice &
  CartSlice &
  ProductSlice &
  OrderSlice &
  InventorySlice &
  CustomerSlice &
  ShipperSlice &
  PosSlice &
  NotificationSlice &
  UISlice

// Create combined store
export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (set, get, api) => ({
        // Auth store
        ...createAuthStore(set, get, api),

        // Cart store
        ...createCartStore(set, get, api),

        // Product store
        ...createProductStore(set, get, api),

        // Order store
        ...createOrderStore(set, get, api),

        // Inventory store
        ...createInventoryStore(set, get, api),

        // Customer store
        ...createCustomerStore(set, get, api),

        // Shipper store
        ...createShipperStore(set, get, api),

        // POS store
        ...createPosStore(set, get, api),

        // Notification store
        ...createNotificationStore(set, get, api),

        // UI store
        ...createUIStore(set, get, api),
      }),
      {
        name: "noi-that-ecommerce-store",
        partialize: (state) => ({
          // Only persist these parts of the store
          user: state.user,
          accessToken: state.accessToken,
          refreshToken: state.refreshToken,
          cart: state.cart,
          preferences: state.preferences,
        }),
      }
    ),
    {
      name: "noi-that-ecommerce",
    }
  )
)

// Export individual store hooks for better TypeScript support
export const useAuthStore = () => useAppStore((state) => state)
export const useCartStore = () => useAppStore((state) => state)
export const useProductStore = () => useAppStore((state) => state)
export const useOrderStore = () => useAppStore((state) => state)
export const useInventoryStore = () => useAppStore((state) => state)
export const useCustomerStore = () => useAppStore((state) => state)
export const useShipperStore = () => useAppStore((state) => state)
export const usePosStore = () => useAppStore((state) => state)
export const useNotificationStore = () => useAppStore((state) => state)
export const useUIStore = () => useAppStore((state) => state)

// Store reset utility
export const resetStore = () => {
  useAppStore.getState().resetAuth()
  useAppStore.getState().resetCart()
  useAppStore.getState().resetProducts()
  useAppStore.getState().resetOrders()
  useAppStore.getState().resetInventory()
  useAppStore.getState().resetCustomers()
  useAppStore.getState().resetShippers()
  useAppStore.getState().resetPOS()
  useAppStore.getState().resetNotifications()
  useAppStore.getState().resetUI()
}