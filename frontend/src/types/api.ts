import { Pagination } from "./common"

// Base API response
export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
  errors?: string[]
  pagination?: Pagination
  meta?: Record<string, any>
}

// API error response
export interface ApiError {
  success: false
  message: string
  errors?: string[]
  code?: string
  statusCode: number
  timestamp: string
  path: string
}

// Request configuration
export interface ApiRequestConfig {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  url: string
  data?: any
  params?: Record<string, any>
  headers?: Record<string, string>
  timeout?: number
  retries?: number
  skipAuth?: boolean
  onUploadProgress?: (progressEvent: any) => void
}

// File upload response
export interface FileUploadResponse {
  file: {
    _id: string
    filename: string
    originalName: string
    mimetype: string
    size: number
    url: string
    fileId?: string
  }
  success: boolean
  message?: string
}

// Bulk operation response
export interface BulkOperationResponse {
  success: boolean
  processed: number
  successful: number
  failed: number
  errors?: Array<{
    index: number
    error: string
    item?: any
  }>
  results?: any[]
}

// Export/Import response
export interface ExportResponse {
  success: boolean
  downloadUrl: string
  filename: string
  size: number
  expiresAt: string
}

export interface ImportResponse {
  success: boolean
  imported: number
  failed: number
  errors?: Array<{
    row: number
    field: string
    error: string
    value: any
  }>
  results?: any[]
}

// Search response
export interface SearchResponse<T> {
  results: T[]
  suggestions: string[]
  facets: Record<string, Array<{
    value: string
    count: number
  }>>
  pagination: Pagination
  searchTime: number
}

// Health check response
export interface HealthCheckResponse {
  status: "healthy" | "unhealthy" | "degraded"
  timestamp: string
  uptime: number
  version: string
  services: Record<string, {
    status: "healthy" | "unhealthy" | "degraded"
    responseTime: number
    lastCheck: string
    error?: string
  }>
  metrics: {
    memory: {
      used: number
      total: number
      percentage: number
    }
    cpu: {
      usage: number
    }
    disk: {
      used: number
      total: number
      percentage: number
    }
  }
}

// Queue status response
export interface QueueStatusResponse {
  queueName: string
  status: "active" | "paused" | "stopped"
  size: number
  processing: number
  completed: number
  failed: number
  workers: number
  maxWorkers: number
  lastProcessedAt: string
}

// Analytics response
export interface AnalyticsResponse {
  period: {
    start: string
    end: string
  }
  metrics: Record<string, number | string>
  dimensions: Record<string, Array<{
    name: string
    value: number | string
    percentage?: number
  }>>
  trends: Array<{
    date: string
    metrics: Record<string, number>
  }>
  comparisons: {
    previousPeriod: Record<string, number>
    percentageChange: Record<string, number>
  }
}

// Notification response
export interface NotificationResponse {
  _id: string
  type: string
  title: string
  message: string
  data?: any
  read: boolean
  createdAt: string
  expiresAt?: string
}

// Real-time event types
export enum RealTimeEventType {
  ORDER_CREATED = "order.created",
  ORDER_UPDATED = "order.updated",
  ORDER_CANCELLED = "order.cancelled",
  ORDER_PAID = "order.paid",
  PRODUCT_CREATED = "product.created",
  PRODUCT_UPDATED = "product.updated",
  PRODUCT_STOCK_LOW = "product.stock_low",
  PRODUCT_OUT_OF_STOCK = "product.out_of_stock",
  CUSTOMER_CREATED = "customer.created",
  CUSTOMER_UPDATED = "customer.updated",
  SHIPPER_ASSIGNED = "shipper.assigned",
  SHIPPER_LOCATION_UPDATED = "shipper.location_updated",
  DELIVERY_STATUS_UPDATED = "delivery.status_updated",
  PAYMENT_RECEIVED = "payment.received",
  INVENTORY_UPDATED = "inventory.updated",
  WARRANTY_CLAIM_CREATED = "warranty.claim_created",
  WARRANTY_CLAIM_UPDATED = "warranty.claim_updated",
  SYSTEM_ANNOUNCEMENT = "system.announcement",
  USER_ONLINE = "user.online",
  USER_OFFLINE = "user.offline"
}

// Real-time event payload
export interface RealTimeEvent {
  type: RealTimeEventType
  data: any
  timestamp: string
  userId?: string
  sessionId?: string
  room?: string
}

// WebSocket connection status
export enum WebSocketStatus {
  CONNECTING = "connecting",
  CONNECTED = "connected",
  DISCONNECTED = "disconnected",
  ERROR = "error",
  RECONNECTING = "reconnecting"
}

// API version info
export interface ApiVersionResponse {
  version: string
  buildNumber: string
  buildDate: string
  environment: string
  features: string[]
  deprecations: Array<{
    feature: string
    removalDate: string
    alternative: string
  }>
}

// Rate limit response
export interface RateLimitResponse {
  limit: number
  remaining: number
  reset: number
  retryAfter?: number
}

// Cache response
export interface CacheResponse {
  hit: boolean
  key: string
  ttl?: number
  cachedAt?: string
}

// Debug information
export interface DebugInfo {
  requestId: string
  timestamp: string
  duration: number
  memoryUsage: number
  queryCount: number
  cacheHits: number
  user?: string
  permissions: string[]
}