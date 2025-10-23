import { BaseEntity, Address } from "./common"

export interface Shipper extends BaseEntity {
  name: string
  email: string
  phone: string
  avatar?: string
  licenseNumber: string
  vehicleInfo: VehicleInfo
  currentLocation?: Location
  homeAddress: Address
  status: ShipperStatus
  isAvailable: boolean
  currentOrder?: string
  rating: ShipperRating
  earnings: ShipperEarnings
  documents: ShipperDocument[]
  emergencyContact: EmergencyContact
  workSchedule: WorkSchedule
  preferences: ShipperPreferences
  notes?: string
  joinedAt: Date
  lastActiveAt?: Date
  deviceTokens: string[]
}

export interface VehicleInfo {
  type: VehicleType
  brand: string
  model: string
  year: number
  licensePlate: string
  color: string
  capacity: {
    weight: number
    volume: number
  }
  insuranceExpiry?: Date
  registrationExpiry?: Date
  photo?: string
}

export enum VehicleType {
  MOTORCYCLE = "motorcycle",
  SCOOTER = "scooter",
  CAR = "car",
  VAN = "van",
  TRUCK = "truck",
  BICYCLE = "bicycle"
}

export interface Location {
  latitude: number
  longitude: number
  address: string
  timestamp: Date
  accuracy: number
}

export interface ShipperRating {
  average: number
  totalRatings: number
  ratings: {
    communication: number
    punctuality: number
    professionalism: number
    safety: number
  }
  recentReviews: Array<{
    order: string
    rating: number
    comment?: string
    createdAt: Date
    customer: string
  }>
}

export interface ShipperEarnings {
  totalEarned: number
  thisMonth: number
  thisWeek: number
  today: number
  pendingAmount: number
  lastPaymentAt?: Date
  paymentMethod: "bank_transfer" | "cash" | "digital_wallet"
  bankInfo?: {
    bankName: string
    accountNumber: string
    accountName: string
  }
}

export interface ShipperDocument {
  _id: string
  type: ShipperDocumentType
  name: string
  url: string
  fileId: string
  expiryDate?: Date
  status: "pending" | "approved" | "rejected"
  reviewedBy?: string
  reviewedAt?: Date
  rejectionReason?: string
  uploadedAt: Date
}

export enum ShipperDocumentType {
  DRIVER_LICENSE = "driver_license",
  VEHICLE_REGISTRATION = "vehicle_registration",
  INSURANCE = "insurance",
  ID_CARD = "id_card",
  BACKGROUND_CHECK = "background_check",
  CONTRACT = "contract"
}

export interface EmergencyContact {
  name: string
  relationship: string
  phone: string
  address?: string
}

export interface WorkSchedule {
  monday: WorkDay
  tuesday: WorkDay
  wednesday: WorkDay
  thursday: WorkDay
  friday: WorkDay
  saturday: WorkDay
  sunday: WorkDay
  holidays: Array<{
    date: Date
    type: "holiday" | "vacation" | "sick"
    approved: boolean
  }>
}

export interface WorkDay {
  isWorking: boolean
  startTime?: string
  endTime?: string
  breakStart?: string
  breakEnd?: string
}

export interface ShipperPreferences {
  preferredAreas: string[]
  maxDistance: number
  preferredVehicleTypes: VehicleType[]
  workingRadius: number
  notificationSettings: {
    newOrders: boolean
    orderUpdates: boolean
    payments: boolean
    schedule: boolean
  }
  language: string
}

export enum ShipperStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  ON_DUTY = "on_duty",
  OFF_DUTY = "off_duty",
  SUSPENDED = "suspended",
  ON_LEAVE = "on_leave",
  PENDING_VERIFICATION = "pending_verification"
}

export interface Delivery extends BaseEntity {
  order: string
  shipper: string
  status: DeliveryStatus
  pickupAddress: Address
  deliveryAddress: Address
  estimatedTime: Date
  actualTime?: Date
  distance: number
  duration: number
  earnings: number
  notes?: string
  proofOfDelivery: ProofOfDelivery[]
  timeline: DeliveryTimeline[]
  customerSignature?: string
  customerPhoto?: string
  specialInstructions?: string
  packageInfo: PackageInfo
  paymentCollected: number
  deliveryFee: number
}

export interface ProofOfDelivery {
  _id: string
  type: "photo" | "signature" | "note"
  url?: string
  data?: string
  timestamp: Date
  location?: Location
  uploadedBy: string
}

export interface DeliveryTimeline {
  _id: string
  status: DeliveryStatus
  title: string
  description?: string
  timestamp: Date
  location?: Location
  createdBy: string
  metadata?: Record<string, any>
}

export interface PackageInfo {
  description: string
  weight: number
  dimensions: {
    length: number
    width: number
    height: number
  }
  value: number
  fragile: boolean
  requiresSignature: boolean
  specialHandling?: string[]
}

export enum DeliveryStatus {
  ASSIGNED = "assigned",
  ACCEPTED = "accepted",
  PICKED_UP = "picked_up",
  IN_TRANSIT = "in_transit",
  OUT_FOR_DELIVERY = "out_for_delivery",
  DELIVERED = "delivered",
  FAILED = "failed",
  CANCELLED = "cancelled",
  RETURNED = "returned"
}

export interface ShipperFilters {
  status?: ShipperStatus[]
  isAvailable?: boolean
  vehicleType?: VehicleType[]
  rating?: number
  location?: {
    latitude: number
    longitude: number
    radius: number
  }
  search?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
}