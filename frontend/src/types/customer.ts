import { BaseEntity, Address } from "./common"

export interface Customer extends BaseEntity {
  name: string
  email: string
  phone: string
  avatar?: string
  dateOfBirth?: Date
  gender?: "male" | "female" | "other"
  addresses: CustomerAddress[]
  defaultAddress?: string
  preferences: CustomerPreferences
  tags: string[]
  notes?: string
  internalNotes?: string
  status: CustomerStatus
  source: CustomerSource
  lastOrderAt?: Date
  totalOrders: number
  totalSpent: number
  averageOrderValue: number
  loyaltyPoints: number
  creditLimit?: number
  currentBalance: number
  wishlist: string[]
  reviews: CustomerReview[]
  communicationHistory: CommunicationRecord[]
  referredBy?: string
  referralCode?: string
  referredCustomers: string[]
  blacklisted: boolean
  blacklistReason?: string
  verified: boolean
  verificationMethod?: "email" | "phone" | "id"
  marketingConsent: {
    email: boolean
    sms: boolean
    phone: boolean
    post: boolean
  }
}

export interface CustomerAddress extends Address {
  _id: string
  name: string
  phone: string
  isDefault: boolean
  addressType: "home" | "work" | "other"
}

export interface CustomerPreferences {
  language: string
  currency: string
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  privacy: {
    shareData: boolean
    marketing: boolean
  }
  interests: string[]
  preferredCategories: string[]
  budgetRange?: {
    min: number
    max: number
  }
}

export enum CustomerStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  PROSPECT = "prospect",
  LEAD = "lead",
  VIP = "vip",
  BLACKLISTED = "blacklisted"
}

export enum CustomerSource {
  WEBSITE = "website",
  SOCIAL_MEDIA = "social_media",
  REFERRAL = "referral",
  WALK_IN = "walk_in",
  PHONE = "phone",
  EMAIL = "email",
  ADVERTISEMENT = "advertisement",
  TRADE_SHOW = "trade_show",
  PARTNER = "partner",
  OTHER = "other"
}

export interface CustomerReview {
  _id: string
  product: string
  rating: number
  title: string
  content: string
  images: string[]
  helpful: number
  verified: boolean
  createdAt: Date
}

export interface CommunicationRecord {
  _id: string
  type: "email" | "phone" | "sms" | "meeting" | "note"
  subject?: string
  content: string
  direction: "inbound" | "outbound"
  status: "sent" | "delivered" | "read" | "failed"
  sentBy: string
  sentAt: Date
  attachments?: string[]
  metadata?: Record<string, any>
}

export interface CustomerFilters {
  status?: CustomerStatus[]
  source?: CustomerSource[]
  dateFrom?: Date
  dateTo?: Date
  minOrders?: number
  maxOrders?: number
  minSpent?: number
  maxSpent?: number
  tags?: string[]
  search?: string
  blacklisted?: boolean
  verified?: boolean
  hasRecentOrders?: boolean
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export interface CustomerStats {
  totalCustomers: number
  activeCustomers: number
  newCustomersThisMonth: number
  customersByStatus: Record<CustomerStatus, number>
  customersBySource: Record<CustomerSource, number>
  topCustomers: Array<{
    customer: Customer
    orderCount: number
    totalSpent: number
  }>
  recentCustomers: Customer[]
  customerRetentionRate: number
  averageLifetimeValue: number
}