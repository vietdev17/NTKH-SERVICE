import { StateCreator } from "zustand"

export interface UIState {
  // Sidebar
  sidebarOpen: boolean
  sidebarCollapsed: boolean

  // Modals
  modals: {
    cart: boolean
    product: boolean
    customer: boolean
    order: boolean
    search: boolean
  }

  // Theme
  theme: "light" | "dark" | "system"

  // Loading states
  globalLoading: boolean
  pageLoading: boolean

  // Breadcrumb
  breadcrumbs: Array<{ label: string; href?: string }>

  // Preferences
  preferences: {
    language: string
    currency: string
    notifications: boolean
    autoSave: boolean
  }
}

export interface UISlice extends UIState {
  // Actions
  setSidebarOpen: (open: boolean) => void
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
  toggleSidebarCollapse: () => void

  // Modal actions
  openModal: (modal: keyof UIState["modals"]) => void
  closeModal: (modal: keyof UIState["modals"]) => void
  closeAllModals: () => void

  // Theme actions
  setTheme: (theme: "light" | "dark" | "system") => void
  toggleTheme: () => void

  // Loading actions
  setGlobalLoading: (loading: boolean) => void
  setPageLoading: (loading: boolean) => void

  // Breadcrumb actions
  setBreadcrumbs: (breadcrumbs: Array<{ label: string; href?: string }>) => void
  addBreadcrumb: (breadcrumb: { label: string; href?: string }) => void

  // Preference actions
  setPreference: (key: keyof UIState["preferences"], value: any) => void
  updatePreferences: (preferences: Partial<UIState["preferences"]>) => void

  // Reset
  resetUI: () => void
}

export const createUIStore: StateCreator<UISlice> = (set, get) => ({
  // Initial state
  sidebarOpen: true,
  sidebarCollapsed: false,
  modals: {
    cart: false,
    product: false,
    customer: false,
    order: false,
    search: false,
  },
  theme: "light",
  globalLoading: false,
  pageLoading: false,
  breadcrumbs: [],
  preferences: {
    language: "vi",
    currency: "VND",
    notifications: true,
    autoSave: true,
  },

  // Actions
  setSidebarOpen: (open: boolean) => {
    set({ sidebarOpen: open })
  },

  setSidebarCollapsed: (collapsed: boolean) => {
    set({ sidebarCollapsed: collapsed })
  },

  toggleSidebar: () => {
    set({ sidebarOpen: !get().sidebarOpen })
  },

  toggleSidebarCollapse: () => {
    set({ sidebarCollapsed: !get().sidebarCollapsed })
  },

  openModal: (modal) => {
    set({
      modals: {
        ...get().modals,
        [modal]: true,
      },
    })
  },

  closeModal: (modal) => {
    set({
      modals: {
        ...get().modals,
        [modal]: false,
      },
    })
  },

  closeAllModals: () => {
    set({
      modals: {
        cart: false,
        product: false,
        customer: false,
        order: false,
        search: false,
      },
    })
  },

  setTheme: (theme) => {
    set({ theme })
    // Apply theme to document
    if (typeof window !== "undefined") {
      document.documentElement.classList.remove("light", "dark")
      if (theme === "system") {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        document.documentElement.classList.add(systemTheme)
      } else {
        document.documentElement.classList.add(theme)
      }
    }
  },

  toggleTheme: () => {
    const { theme } = get()
    const newTheme = theme === "light" ? "dark" : "light"
    get().setTheme(newTheme)
  },

  setGlobalLoading: (loading: boolean) => {
    set({ globalLoading: loading })
  },

  setPageLoading: (loading: boolean) => {
    set({ pageLoading: loading })
  },

  setBreadcrumbs: (breadcrumbs) => {
    set({ breadcrumbs })
  },

  addBreadcrumb: (breadcrumb) => {
    set({
      breadcrumbs: [...get().breadcrumbs, breadcrumb],
    })
  },

  setPreference: (key, value) => {
    set({
      preferences: {
        ...get().preferences,
        [key]: value,
      },
    })
  },

  updatePreferences: (preferences) => {
    set({
      preferences: {
        ...get().preferences,
        ...preferences,
      },
    })
  },

  resetUI: () => {
    set({
      sidebarOpen: true,
      sidebarCollapsed: false,
      modals: {
        cart: false,
        product: false,
        customer: false,
        order: false,
        search: false,
      },
      theme: "light",
      globalLoading: false,
      pageLoading: false,
      breadcrumbs: [],
      preferences: {
        language: "vi",
        currency: "VND",
        notifications: true,
        autoSave: true,
      },
    })
  },
})