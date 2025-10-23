// Base entity interface
export interface BaseEntity {
  _id: string
  createdAt: Date
  updatedAt: Date
}

// Pagination interface
export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

// API Response interface is imported from api.ts

// File Upload interface
export interface FileUpload {
  _id: string
  filename: string
  originalName: string
  mimetype: string
  size: number
  url: string
  fileId?: string // Google Drive ID
}

// Address interface
export interface Address {
  street: string
  ward: string
  district: string
  city: string
  postalCode?: string
  isDefault?: boolean
}

// Search/Filter interface
export interface SearchFilters {
  query?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  brands?: string[]
  materials?: string[]
  colors?: string[]
  sizes?: string[]
  sortBy?: string
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

// SearchParams type for Next.js 13+ searchParams
export type SearchParams = {
  [key: string]: string | string[] | undefined
}

// Notification interface
export interface Notification {
  _id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  read: boolean
  recipient: string
  data?: any
  createdAt: Date
}

// User interface (base)
export interface User extends BaseEntity {
  name: string
  email: string
  phone: string
  avatar?: string
  role: "customer" | "admin" | "shipper" | "staff"
  status: "active" | "inactive" | "suspended"
  lastLogin?: Date
  preferences?: {
    language: string
    theme: "light" | "dark"
    notifications: boolean
  }
}

// Settings interface
export interface Settings {
  siteName: string
  siteDescription: string
  contactEmail: string
  contactPhone: string
  address: Address
  socialMedia: {
    facebook?: string
    instagram?: string
    youtube?: string
    zalo?: string
  }
  shipping: {
    freeShippingMinAmount: number
    shippingFee: number
  }
  payment: {
    codEnabled: boolean
    bankTransferEnabled: boolean
    onlinePaymentEnabled: boolean
  }
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string[]
  }
}