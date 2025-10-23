import { BaseEntity } from "./common"

export interface POSSale extends BaseEntity {
  saleNumber: string
  customer?: string
  items: POSSaleItem[]
  subtotal: number
  tax: number
  discount: {
    type: "percentage" | "fixed"
    value: number
    reason?: string
  }
  total: number
  paid: number
  change: number
  paymentMethods: POSPaymentMethod[]
  status: SaleStatus
  staff: string
  register: string
  store: string
  notes?: string
  tags: string[]
  metadata: SaleMetadata
  receipts: Receipt[]
  refunds: Refund[]
}

export interface POSSaleItem {
  product: string
  variant?: string
  name: string
  sku: string
  price: number
  cost: number
  quantity: number
  discount?: number
  total: number
  tax: number
  weight?: number
  serialNumbers?: string[]
  notes?: string
  returned: boolean
  returnedQuantity: number
}

export interface POSPaymentMethod {
  type: PaymentType
  amount: number
  reference?: string
  cardDetails?: {
    last4: string
    brand: string
    authCode: string
  }
  bankDetails?: {
    bankName: string
    accountNumber: string
    transactionId: string
  }
  giftCard?: {
    cardNumber: string
    balance: number
  }
}

export enum PaymentType {
  CASH = "cash",
  CARD = "card",
  BANK_TRANSFER = "bank_transfer",
  GIFT_CARD = "gift_card",
  STORE_CREDIT = "store_credit",
  MOBILE_PAYMENT = "mobile_payment",
  CHECK = "check"
}

export enum SaleStatus {
  DRAFT = "draft",
  PENDING = "pending",
  PAID = "paid",
  PARTIAL_REFUND = "partial_refund",
  REFUNDED = "refunded",
  VOIDED = "voided"
}

export interface SaleMetadata {
  source: "pos" | "mobile" | "online"
  device?: string
  ip?: string
  userAgent?: string
  sessionId?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
}

export interface Receipt extends BaseEntity {
  type: ReceiptType
  sale: string
  number: string
  format: "thermal" | "a4" | "digital"
  content: string
  printedAt?: Date
  emailedTo?: string
  smsTo?: string
  template: string
  metadata?: Record<string, any>
}

export enum ReceiptType {
  SALE = "sale",
  REFUND = "refund",
  EXCHANGE = "exchange",
  QUOTE = "quote",
  ORDER = "order"
}

export interface Refund extends BaseEntity {
  sale: string
  items: RefundItem[]
  amount: number
  reason: RefundReason
  status: RefundStatus
  method: PaymentType
  processedBy: string
  approvedBy?: string
  notes?: string
  receipts: Receipt[]
}

export interface RefundItem {
  saleItem: string
  quantity: number
  amount: number
  reason: string
  condition: "new" | "used" | "damaged"
  restock: boolean
}

export enum RefundReason {
  DAMAGED = "damaged",
  WRONG_ITEM = "wrong_item",
  NOT_NEEDED = "not_needed",
  WRONG_SIZE = "wrong_size",
  DEFECTIVE = "defective",
  CHANGE_OF_MIND = "change_of_mind",
  BETTER_PRICE = "better_price",
  GIFT = "gift",
  OTHER = "other"
}

export enum RefundStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
  PROCESSED = "processed"
}

export interface POSRegister extends BaseEntity {
  name: string
  code: string
  location: string
  status: RegisterStatus
  currentStaff?: string
  openingBalance: number
  currentBalance: number
  cashMovements: CashMovement[]
  sessions: RegisterSession[]
  settings: RegisterSettings
  lastClosedAt?: Date
  openedAt?: Date
  notes?: string
}

export interface CashMovement extends BaseEntity {
  type: CashMovementType
  amount: number
  reason: string
  performedBy: string
  notes?: string
  reference?: string
}

export enum CashMovementType {
  FLOAT_IN = "float_in",
  FLOAT_OUT = "float_out",
  PETTY_CASH_IN = "petty_cash_in",
  PETTY_CASH_OUT = "petty_cash_out",
  BANK_DEPOSIT = "bank_deposit",
  SAFE_TRANSFER = "safe_transfer"
}

export interface RegisterSession extends BaseEntity {
  staff: string
  openingTime: Date
  closingTime?: Date
  openingBalance: number
  closingBalance?: number
  salesCount: number
  salesAmount: number
  refundsCount: number
  refundsAmount: number
  cashMovements: CashMovement[]
  payments: Record<PaymentType, number>
  discrepancies?: {
    cash: number
    card: number
    total: number
  }
  notes?: string
  status: SessionStatus
}

export enum RegisterStatus {
  OPEN = "open",
  CLOSED = "closed",
  MAINTENANCE = "maintenance",
  SUSPENDED = "suspended"
}

export enum SessionStatus {
  ACTIVE = "active",
  CLOSED = "closed",
  SUSPENDED = "suspended"
}

export interface RegisterSettings {
  allowRefunds: boolean
  requireManagerApproval: {
    refunds: boolean
    discounts: boolean
    priceChanges: boolean
  }
  autoPrintReceipt: boolean
  receiptEmail: boolean
  receiptSms: boolean
  taxCalculation: boolean
  inventoryDeduction: boolean
  customerRequired: boolean
  defaultPaymentMethod: PaymentType
  cashManagement: {
    allowOverShort: boolean
    maxOverShort: number
    requireCount: boolean
  }
  display: {
    showCost: boolean
    showProfit: boolean
    showInventory: boolean
  }
}

export interface POSReport {
  period: {
    start: Date
    end: Date
  }
  register?: string
  staff?: string
  location?: string
  summary: {
    totalSales: number
    totalRefunds: number
    netSales: number
    totalItems: number
    averageSale: number
    topStaff: string
    topHour: string
    topDay: string
  }
  salesByStaff: Array<{
    staff: string
    salesCount: number
    salesAmount: number
    refundsAmount: number
    netAmount: number
  }>
  salesByHour: Array<{
    hour: number
    sales: number
    amount: number
    items: number
  }>
  salesByPaymentMethod: Record<PaymentType, number>
  topProducts: Array<{
    product: string
    quantity: number
    revenue: number
    profit: number
  }>
  categories: Array<{
    category: string
    quantity: number
    revenue: number
    percentage: number
  }>
  refunds: Array<{
    reason: RefundReason
    count: number
    amount: number
    percentage: number
  }>
  registerSessions: RegisterSession[]
}