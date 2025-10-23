import { StateCreator } from "zustand"
import { Product, ProductFilterOptions } from "@/types"

export interface ProductSlice {
  // State
  products: Product[]
  categories: Product[]
  featuredProducts: Product[]
  currentProduct: Product | null
  isLoading: boolean
  error: string | null
  filters: ProductFilterOptions
  searchQuery: string
  selectedCategory: string | null

  // Actions
  fetchProducts: (filters?: any) => Promise<void>
  fetchProductById: (id: string) => Promise<void>
  fetchFeaturedProducts: () => Promise<void>
  fetchCategories: () => Promise<void>
  setSearchQuery: (query: string) => void
  setSelectedCategory: (categoryId: string | null) => void
  setFilters: (filters: Partial<ProductFilterOptions>) => void
  clearCurrentProduct: () => void
  resetProducts: () => void
}

export const createProductStore: StateCreator<ProductSlice> = (set, get) => ({
  // Initial state
  products: [],
  categories: [],
  featuredProducts: [],
  currentProduct: null,
  isLoading: false,
  error: null,
  filters: {
    categories: [],
    brands: [],
    priceRange: { min: 0, max: 100000000 },
    materials: [],
    colors: [],
    sizes: [],
    ratings: [],
  },
  searchQuery: "",
  selectedCategory: null,

  // Actions
  fetchProducts: async (filters) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const products = await mockFetchProducts(filters || {})
      set({ products, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch products",
        isLoading: false,
      })
    }
  },

  fetchProductById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const product = await mockFetchProductById(id)
      set({ currentProduct: product, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch product",
        isLoading: false,
      })
    }
  },

  fetchFeaturedProducts: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const products = await mockFetchFeaturedProducts()
      set({ featuredProducts: products, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch featured products",
        isLoading: false,
      })
    }
  },

  fetchCategories: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const categories = await mockFetchCategories()
      set({ categories, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch categories",
        isLoading: false,
      })
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },

  setSelectedCategory: (categoryId: string | null) => {
    set({ selectedCategory: categoryId })
  },

  setFilters: (filters: Partial<ProductFilterOptions>) => {
    set({ filters: { ...get().filters, ...filters } })
  },

  clearCurrentProduct: () => {
    set({ currentProduct: null })
  },

  resetProducts: () => {
    set({
      products: [],
      categories: [],
      featuredProducts: [],
      currentProduct: null,
      isLoading: false,
      error: null,
      searchQuery: "",
      selectedCategory: null,
    })
  },
})

// Mock API functions
async function mockFetchProducts(filters: any): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  // Return mock products
  return []
}

async function mockFetchProductById(id: string): Promise<Product> {
  await new Promise(resolve => setTimeout(resolve, 300))
  throw new Error("Product not found")
}

async function mockFetchFeaturedProducts(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchCategories(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}