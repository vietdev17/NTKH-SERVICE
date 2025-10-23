import { BaseEntity } from "./common"

export interface Inventory extends BaseEntity {
  product: string
  location: string
  quantity: number
  reserved: number
  available: number
  reorderPoint: number
  maxStock: number
  unitCost: number
  totalValue: number
  supplier?: string
  lastUpdated: Date
  updatedBy: string
  notes?: string
  batchNumber?: string
  expiryDate?: Date
  serialNumbers?: string[]
  variants: InventoryVariant[]
  movements: StockMovement[]
  alerts: InventoryAlert[]
}

export interface InventoryVariant {
  variantId: string
  combination: string[]
  quantity: number
  reserved: number
  available: number
  sku: string
  barcode?: string
  location?: string
  binLocation?: string
  lastUpdated: Date
}

export interface StockMovement extends BaseEntity {
  type: MovementType
  quantity: number
  reference: string
  referenceId?: string
  reason: string
  unitCost?: number
  totalValue?: number
  supplier?: string
  customer?: string
  performedBy: string
  approvedBy?: string
  approvedAt?: Date
  notes?: string
  attachments?: string[]
}

export enum MovementType {
  PURCHASE = "purchase",
  SALE = "sale",
  TRANSFER = "transfer",
  ADJUSTMENT = "adjustment",
  RETURN = "return",
  DAMAGE = "damage",
  THEFT = "theft",
  EXPIRED = "expired",
  PRODUCTION = "production",
  SAMPLE = "sample"
}

export interface InventoryAlert extends BaseEntity {
  type: AlertType
  severity: AlertSeverity
  product: string
  message: string
  threshold?: number
  currentValue?: number
  resolved: boolean
  resolvedBy?: string
  resolvedAt?: Date
  resolution?: string
}

export enum AlertType {
  LOW_STOCK = "low_stock",
  OUT_OF_STOCK = "out_of_stock",
  OVERSTOCK = "overstock",
  EXPIRING = "expiring",
  EXPIRED = "expired",
  DAMAGED = "damaged",
  REORDER = "reorder",
  DISCREPANCY = "discrepancy"
}

export enum AlertSeverity {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical"
}

export interface StockTransfer extends BaseEntity {
  fromLocation: string
  toLocation: string
  items: TransferItem[]
  status: TransferStatus
  initiatedBy: string
  approvedBy?: string
  approvedAt?: Date
  receivedBy?: string
  receivedAt?: Date
  notes?: string
  expectedDate?: Date
  actualDate?: Date
  trackingNumber?: string
  shippingMethod?: string
  shippingCost?: number
}

export interface TransferItem {
  product: string
  variant?: string
  quantity: number
  unitCost: number
  totalValue: number
  notes?: string
}

export enum TransferStatus {
  PENDING = "pending",
  APPROVED = "approved",
  IN_TRANSIT = "in_transit",
  DELIVERED = "delivered",
  RECEIVED = "received",
  CANCELLED = "cancelled",
  PARTIAL = "partial"
}

export interface StockAdjustment extends BaseEntity {
  product: string
  variant?: string
  location: string
  adjustmentType: AdjustmentType
  quantity: number
  reason: string
  unitCost?: number
  totalValue?: number
  performedBy: string
  approvedBy?: string
  approvedAt?: Date
  notes?: string
  attachments?: string[]
}

export enum AdjustmentType {
  PHYSICAL_COUNT = "physical_count",
  DAMAGE = "damage",
  THEFT = "theft",
  LOSS = "loss",
  RETURN = "return",
  CORRECTION = "correction",
  EXPIRED = "expired"
}

export interface InventoryReport {
  period: {
    start: Date
    end: Date
  }
  location?: string
  summary: {
    totalProducts: number
    totalValue: number
    totalStock: number
    lowStockItems: number
    outOfStockItems: number
    movementsCount: number
  }
  movements: StockMovement[]
  alerts: InventoryAlert[]
  topProducts: Array<{
    product: string
    movements: number
    value: number
  }>
  locations: Array<{
    location: string
    value: number
    itemCount: number
  }>
}

export interface InventoryFilters {
  location?: string
  product?: string
  category?: string
  supplier?: string
  lowStock?: boolean
  outOfStock?: boolean
  expiring?: boolean
  expired?: boolean
  movementType?: MovementType[]
  dateFrom?: Date
  dateTo?: Date
  search?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

export interface InventoryStats {
  totalProducts: number
  totalValue: number
  totalStock: number
  locationsCount: number
  lowStockCount: number
  outOfStockCount: number
  expiringCount: number
  expiredCount: number
  movementsThisMonth: number
  valueByLocation: Array<{
    location: string
    value: number
    percentage: number
  }>
  movementsByType: Record<MovementType, number>
  alertsByType: Record<AlertType, number>
  topMovingProducts: Array<{
    product: string
    movements: number
    volume: number
  }>
  recentMovements: StockMovement[]
}