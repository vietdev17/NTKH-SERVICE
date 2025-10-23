import { BaseEntity } from "./common"

export interface Warranty extends BaseEntity {
  warrantyNumber: string
  order: string
  product: string
  customer: string
  type: WarrantyType
  plan: WarrantyPlan
  status: WarrantyStatus
  startDate: Date
  endDate: Date
  duration: number
  durationUnit: DurationUnit
  coverage: WarrantyCoverage
  terms: WarrantyTerms
  documents: WarrantyDocument[]
  claims: WarrantyClaim[]
  extensions: WarrantyExtension[]
  notes?: string
  transferredTo?: string
  transferDate?: Date
  activationDate?: Date
  lastServiceDate?: Date
  nextServiceDate?: Date
  metadata: WarrantyMetadata
}

export enum WarrantyType {
  MANUFACTURER = "manufacturer",
  EXTENDED = "extended",
  SERVICE = "service",
  ACCIDENTAL = "accidental",
  THEFT_PROTECTION = "theft_protection",
  COMBINATION = "combination"
}

export enum WarrantyStatus {
  ACTIVE = "active",
  EXPIRED = "expired",
  SUSPENDED = "suspended",
  CANCELLED = "cancelled",
  PENDING = "pending",
  TRANSFERRED = "transferred"
}

export interface WarrantyPlan {
  name: string
  description: string
  price: number
  duration: number
  durationUnit: DurationUnit
  coverage: WarrantyCoverage
  benefits: string[]
  exclusions: string[]
  serviceType: ServiceType
  deductible: number
  maxClaims: number
  maxClaimAmount: number
  renewalAvailable: boolean
  transferable: boolean
  cancellationPolicy: CancellationPolicy
}

export enum DurationUnit {
  DAYS = "days",
  MONTHS = "months",
  YEARS = "years"
}

export interface WarrantyCoverage {
  parts: boolean
  labor: boolean
  onsite: boolean
  pickup: boolean
  international: boolean
  accidentalDamage: boolean
  liquidDamage: boolean
  powerSurge: boolean
  battery: boolean
  accessories: boolean
  software: boolean
  dataRecovery: boolean
  customCoverage?: Record<string, boolean>
}

export enum ServiceType {
  CARRY_IN = "carry_in",
  ONSITE = "onsite",
  PICKUP_DROP = "pickup_drop",
  REMOTE = "remote"
}

export interface WarrantyTerms {
  serviceResponseTime: number
  repairTime: number
  replacementPolicy: ReplacementPolicy
  loanDeviceAvailable: boolean
  customerResponsibilities: string[]
  providerResponsibilities: string[]
  limitations: string[]
  conditions: string[]
}

export enum ReplacementPolicy {
  REPAIR_FIRST = "repair_first",
  REPLACEMENT_FIRST = "replacement_first",
  LIKE_FOR_LIKE = "like_for_like",
  UPGRADE_AVAILABLE = "upgrade_available"
}

export enum CancellationPolicy {
  FULL_REFUND = "full_refund",
  PARTIAL_REFUND = "partial_refund",
  NO_REFUND = "no_refund",
  PRO_RATA = "pro_rata"
}

export interface WarrantyDocument {
  _id: string
  type: DocumentType
  name: string
  url: string
  fileId: string
  uploadedAt: Date
  uploadedBy: string
  expiresAt?: Date
  verified: boolean
  verifiedAt?: Date
  verifiedBy?: string
}

export enum DocumentType {
  WARRANTY_CERTIFICATE = "warranty_certificate",
  PURCHASE_INVOICE = "purchase_invoice",
  PRODUCT_IMAGES = "product_images",
  SERIAL_NUMBER = "serial_number",
  PROOF_OF_PURCHASE = "proof_of_purchase",
  SERVICE_REPORT = "service_report",
  CLAIM_DOCUMENT = "claim_document",
  EXTENSION_AGREEMENT = "extension_agreement",
  TRANSFER_FORM = "transfer_form",
  OTHER = "other"
}

export interface WarrantyClaim extends BaseEntity {
  claimNumber: string
  warranty: string
  customer: string
  type: ClaimType
  category: ClaimCategory
  description: string
  diagnosis?: string
  resolution?: string
  status: ClaimStatus
  priority: ClaimPriority
  assignedTo?: string
  estimatedCost?: number
  actualCost?: number
  approvedAmount?: number
  deductible: number
  customerPay: number
  warrantyPay: number
  reportedDate: Date
  resolutionDate?: Date
  resolutionMethod?: ResolutionMethod
  replacementProduct?: string
  serviceCenter?: string
  technician?: string
  partsUsed: ClaimPart[]
  labor: ClaimLabor
  documents: ClaimDocument[]
  timeline: ClaimTimeline[]
  customerFeedback?: ClaimFeedback
  followUpRequired: boolean
  followUpDate?: Date
  notes?: string
  internalNotes?: string
}

export enum ClaimType {
  REPAIR = "repair",
  REPLACEMENT = "replacement",
  REFUND = "refund",
  MAINTENANCE = "maintenance",
  INSPECTION = "inspection",
  CONSULTATION = "consultation"
}

export enum ClaimCategory {
  HARDWARE_FAILURE = "hardware_failure",
  SOFTWARE_ISSUE = "software_issue",
  ACCIDENTAL_DAMAGE = "accidental_damage",
  LIQUID_DAMAGE = "liquid_damage",
  POWER_ISSUE = "power_issue",
  PERFORMANCE_ISSUE = "performance_issue",
  COSMETIC_DAMAGE = "cosmetic_damage",
  BATTERY_ISSUE = "battery_issue",
  CONNECTIVITY_ISSUE = "connectivity_issue",
  DISPLAY_ISSUE = "display_issue",
  OTHER = "other"
}

export enum ClaimStatus {
  SUBMITTED = "submitted",
  UNDER_REVIEW = "under_review",
  APPROVED = "approved",
  REJECTED = "rejected",
  IN_PROGRESS = "in_progress",
  PARTS_ORDERED = "parts_ordered",
  AWAITING_CUSTOMER = "awaiting_customer",
  REPAIRING = "repairing",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  ESCALATED = "escalated"
}

export enum ClaimPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent",
  CRITICAL = "critical"
}

export enum ResolutionMethod {
  REPAIRED = "repaired",
  REPLACED = "replaced",
  REFUNDED = "refunded",
  EXCHANGED = "exchanged",
  CREDIT_ISSUED = "credit_issued",
  NO_FAULT_FOUND = "no_fault_found",
  CUSTOMER_DECLINED = "customer_declined"
}

export interface ClaimPart {
  partNumber: string
  name: string
  quantity: number
  unitPrice: number
  totalPrice: number
  warranty: boolean
  supplier?: string
  orderedAt?: Date
  receivedAt?: Date
  notes?: string
}

export interface ClaimLabor {
  hours: number
  hourlyRate: number
  totalCost: number
  description: string
  technician?: string
  warranty: boolean
}

export interface ClaimDocument {
  _id: string
  type: ClaimDocumentType
  name: string
  url: string
  fileId: string
  uploadedAt: Date
  uploadedBy: string
  description?: string
  visibleToCustomer: boolean
}

export enum ClaimDocumentType {
  DAMAGE_PHOTO = "damage_photo",
  PRODUCT_PHOTO = "product_photo",
  RECEIPT = "receipt",
  DIAGNOSTIC_REPORT = "diagnostic_report",
  REPAIR_ESTIMATE = "repair_estimate",
  TECHNICIAN_NOTES = "technician_notes",
  CUSTOMER_ID = "customer_id",
  PROOF_OF_DAMAGE = "proof_of_damage",
  COMMUNICATION = "communication",
  OTHER = "other"
}

export interface ClaimTimeline {
  _id: string
  status: ClaimStatus
  title: string
  description?: string
  timestamp: Date
  createdBy: string
  attachments?: string[]
  internal: boolean
  visibleToCustomer: boolean
}

export interface ClaimFeedback {
  rating: number
  comment?: string
  wouldRecommend: boolean
  submittedAt: Date
  followUpRequired: boolean
  followUpNotes?: string
}

export interface WarrantyExtension extends BaseEntity {
  warranty: string
  plan: WarrantyPlan
  price: number
  startDate: Date
  endDate: Date
  purchasedBy: string
  approvedBy?: string
  status: ExtensionStatus
  paymentMethod: string
  transactionId?: string
  notes?: string
}

export enum ExtensionStatus {
  PENDING = "pending",
  APPROVED = "approved",
  ACTIVE = "active",
  EXPIRED = "expired",
  CANCELLED = "cancelled",
  REJECTED = "rejected"
}

export interface WarrantyMetadata {
  serialNumber: string
  productImage?: string
  purchasePrice: number
  condition: "new" | "used" | "refurbished"
  registrationMethod: "online" | "in_store" | "phone" | "automatic"
  source: "sale" | "promotion" | "bundle" | "standalone"
  campaign?: string
  affiliate?: string
  gdprConsent: boolean
  marketingConsent: boolean
  lastUpdated: Date
  updatedBy: string
}

export interface WarrantyReport {
  period: {
    start: Date
    end: Date
  }
  summary: {
    totalWarranties: number
    activeWarranties: number
    expiredWarranties: number
    totalClaims: number
    approvedClaims: number
    rejectedClaims: number
    totalClaimAmount: number
    averageClaimAmount: number
    claimRate: number
  }
  warrantiesByType: Record<WarrantyType, number>
  claimsByCategory: Record<ClaimCategory, number>
  claimsByStatus: Record<ClaimStatus, number>
  topProducts: Array<{
    product: string
    warrantyCount: number
    claimCount: number
    claimRate: number
    totalClaimAmount: number
  }>
  serviceCenters: Array<{
    center: string
    claimsHandled: number
    averageResolutionTime: number
    customerRating: number
  }>
  monthlyTrends: Array<{
    month: string
    warrantiesSold: number
    claimsFiled: number
    claimAmount: number
  }>
  revenue: {
    warrantySales: number
    claimCosts: number
    netRevenue: number
    profitMargin: number
  }
}