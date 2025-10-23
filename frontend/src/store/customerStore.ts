import { StateCreator } from "zustand"

export interface CustomerSlice {
  // State
  customers: any[]
  currentCustomer: any | null
  isLoading: boolean
  error: string | null

  // Actions
  fetchCustomers: () => Promise<void>
  fetchCustomerById: (id: string) => Promise<void>
  createCustomer: (customerData: any) => Promise<void>
  updateCustomer: (id: string, data: any) => Promise<void>
  searchCustomers: (query: string) => Promise<void>
  resetCustomers: () => void
}

export const createCustomerStore: StateCreator<CustomerSlice> = (set, get) => ({
  customers: [],
  currentCustomer: null,
  isLoading: false,
  error: null,

  fetchCustomers: async () => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const customers = await mockFetchCustomers()
      set({ customers, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch customers",
        isLoading: false,
      })
    }
  },

  fetchCustomerById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const customer = await mockFetchCustomerById(id)
      set({ currentCustomer: customer, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch customer",
        isLoading: false,
      })
    }
  },

  createCustomer: async (customerData: any) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const customer = await mockCreateCustomer(customerData)
      set({
        customers: [customer, ...get().customers],
        currentCustomer: customer,
        isLoading: false
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to create customer",
        isLoading: false,
      })
    }
  },

  updateCustomer: async (id: string, data: any) => {
    try {
      // TODO: Replace with actual API call
      await mockUpdateCustomer(id, data)

      const { customers } = get()
      const updatedCustomers = customers.map(customer =>
        customer._id === id ? { ...customer, ...data } : customer
      )
      set({ customers: updatedCustomers })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update customer",
      })
    }
  },

  searchCustomers: async (query: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const customers = await mockSearchCustomers(query)
      set({ customers, isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to search customers",
        isLoading: false,
      })
    }
  },

  resetCustomers: () => {
    set({
      customers: [],
      currentCustomer: null,
      isLoading: false,
      error: null,
    })
  },
})

// Mock API functions
async function mockFetchCustomers(): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}

async function mockFetchCustomerById(id: string): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 300))
  throw new Error("Customer not found")
}

async function mockCreateCustomer(customerData: any): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return { _id: "1", ...customerData, createdAt: new Date() }
}

async function mockUpdateCustomer(id: string, data: any): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300))
}

async function mockSearchCustomers(query: string): Promise<any[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return []
}