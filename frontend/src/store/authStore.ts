import { StateCreator } from "zustand"
import { User, LoginCredentials, RegisterData, AuthResponse } from "@/types"

// Auth store interface
export interface AuthSlice {
  // State
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  // Actions
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  refreshAccessToken: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  forgotPassword: (email: string) => Promise<void>
  resetPassword: (token: string, password: string) => Promise<void>

  // Internal actions
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setUser: (user: User | null) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  clearAuth: () => void
  resetAuth: () => void
}

// Create auth store
export const createAuthStore: StateCreator<AuthSlice> = (set, get) => ({
  // Initial state
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // Actions
  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const response: AuthResponse = await mockLogin(credentials)

      set({
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      })

      // Store tokens in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", response.accessToken)
        localStorage.setItem("refreshToken", response.refreshToken)
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Login failed",
        isLoading: false,
      })
    }
  },

  register: async (data: RegisterData) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const response: AuthResponse = await mockRegister(data)

      set({
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      })

      // Store tokens in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", response.accessToken)
        localStorage.setItem("refreshToken", response.refreshToken)
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Registration failed",
        isLoading: false,
      })
    }
  },

  logout: () => {
    get().clearAuth()
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken")
      localStorage.removeItem("refreshToken")
    }
  },

  refreshAccessToken: async () => {
    const { refreshToken } = get()
    if (!refreshToken) {
      get().logout()
      return
    }

    try {
      // TODO: Replace with actual API call
      const response = await mockRefreshToken(refreshToken)

      set({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      })

      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", response.accessToken)
        localStorage.setItem("refreshToken", response.refreshToken)
      }
    } catch (error) {
      get().logout()
    }
  },

  updateProfile: async (data: Partial<User>) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      const updatedUser = await mockUpdateProfile(data)

      set({
        user: updatedUser,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Profile update failed",
        isLoading: false,
      })
    }
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      await mockChangePassword(currentPassword, newPassword)

      set({ isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Password change failed",
        isLoading: false,
      })
    }
  },

  forgotPassword: async (email: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      await mockForgotPassword(email)

      set({ isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Password reset failed",
        isLoading: false,
      })
    }
  },

  resetPassword: async (token: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      // TODO: Replace with actual API call
      await mockResetPassword(token, password)

      set({ isLoading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Password reset failed",
        isLoading: false,
      })
    }
  },

  // Internal actions
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  setError: (error: string | null) => set({ error }),
  setUser: (user: User | null) => set({ user }),
  setTokens: (accessToken: string, refreshToken: string) => set({ accessToken, refreshToken }),
  clearAuth: () => set({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    error: null,
  }),
  resetAuth: () => set({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  }),
})

// Mock API functions (replace with real API calls)
async function mockLogin(credentials: LoginCredentials): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 1000))

  if (credentials.email === "test@example.com" && credentials.password === "password") {
    return {
      user: {
        _id: "1",
        name: "Test User",
        email: "test@example.com",
        phone: "0123456789",
        role: "customer",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      accessToken: "mock-access-token",
      refreshToken: "mock-refresh-token",
      expiresIn: 3600,
    }
  }

  throw new Error("Invalid credentials")
}

async function mockRegister(data: RegisterData): Promise<AuthResponse> {
  await new Promise(resolve => setTimeout(resolve, 1000))

  return {
    user: {
      _id: "1",
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: "customer",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    accessToken: "mock-access-token",
    refreshToken: "mock-refresh-token",
    expiresIn: 3600,
  }
}

async function mockRefreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string; expiresIn: number }> {
  await new Promise(resolve => setTimeout(resolve, 500))

  if (refreshToken === "mock-refresh-token") {
    return {
      accessToken: "new-mock-access-token",
      refreshToken: "new-mock-refresh-token",
      expiresIn: 3600,
    }
  }

  throw new Error("Invalid refresh token")
}

async function mockUpdateProfile(data: Partial<User>): Promise<User> {
  await new Promise(resolve => setTimeout(resolve, 500))

  return {
    _id: "1",
    name: data.name || "Test User",
    email: "test@example.com",
    phone: data.phone || "0123456789",
    role: "customer",
    status: "active",
    createdAt: new Date(),
    updatedAt: new Date(),
    ...data,
  }
}

async function mockChangePassword(currentPassword: string, newPassword: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500))

  if (currentPassword !== "password") {
    throw new Error("Current password is incorrect")
  }
}

async function mockForgotPassword(email: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500))
  // Mock sending password reset email
}

async function mockResetPassword(token: string, password: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500))
  // Mock password reset
}