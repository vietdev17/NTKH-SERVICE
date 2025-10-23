import { BaseEntity, Address } from "./common"

export interface Order extends BaseEntity {
  orderNumber: string
  customer: string | OrderCustomer
  items: OrderItem[]
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod
  shippingAddress: Address
  billingAddress?: Address
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  paidAmount: number
  remainingAmount: number
  notes?: string
  internalNotes?: string
  estimatedDelivery?: Date
  deliveredAt?: Date
  shippedBy?: string
  trackingNumber?: string
  source: "online" | "pos" | "phone" | "email"
  assignedTo?: string
  tags: string[]
  documents: OrderDocument[]
  timeline: OrderTimeline[]
  createdBy: string
}

export interface OrderCustomer {
  _id: string
  name: string
  email: string
  phone: string
}

export interface OrderItem {
  product: string
  variant?: string
  name: string
  sku: string
  price: number
  originalPrice?: number
  quantity: number
  total: number
  image?: string
  notes?: string
}

export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
  RETURNED = "returned"
}

export enum PaymentStatus {
  PENDING = "pending",
  PARTIAL = "partial",
  PAID = "paid",
  FAILED = "failed",
  REFUNDED = "refunded"
}

export enum PaymentMethod {
  COD = "cod",
  BANK_TRANSFER = "bank_transfer",
  CREDIT_CARD = "credit_card",
  PAYPAL = "paypal",
  CASH = "cash"
}

export interface OrderDocument {
  _id: string
  name: string
  type: "invoice" | "receipt" | "warranty" | "custom"
  url: string
  fileId: string
  uploadedAt: Date
  uploadedBy: string
}

export interface OrderTimeline {
  _id: string
  status: OrderStatus
  title: string
  description?: string
  timestamp: Date
  createdBy: string
  metadata?: Record<string, any>
}

export interface OrderFilters {
  status?: OrderStatus[]
  paymentStatus?: PaymentStatus[]
  paymentMethod?: PaymentMethod[]
  customer?: string
  dateFrom?: Date
  dateTo?: Date
  minTotal?: number
  maxTotal?: number
  source?: string[]
  assignedTo?: string
  tags?: string[]
  search?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export interface OrderStats {
  totalOrders: number
  totalRevenue: number
  averageOrderValue: number
  ordersByStatus: Record<OrderStatus, number>
  revenueByStatus: Record<OrderStatus, number>
  ordersByPaymentMethod: Record<PaymentMethod, number>
  topCustomers: Array<{
    customer: OrderCustomer
    orderCount: number
    totalSpent: number
  }>
  recentOrders: Order[]
}