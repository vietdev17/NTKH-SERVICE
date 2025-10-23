import { BaseEntity, FileUpload } from "./common"

// Category interface
export interface Category extends BaseEntity {
  name: string
  slug: string
  description?: string
  image?: FileUpload
  parentId?: string
  level: number
  order: number
  isActive: boolean
  seo: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
  children?: Category[]
  productCount?: number
}

// Product variant options
export interface ProductVariant {
  _id: string
  name: string
  type: "color" | "size" | "material"
  values: ProductVariantValue[]
}

export interface ProductVariantValue {
  _id: string
  value: string
  label: string
  image?: FileUpload
  price?: number
  stock?: number
  sku?: string
  isActive: boolean
}

// Product specification
export interface ProductSpecification {
  _id: string
  name: string
  value: string
  unit?: string
  order: number
}

// Product dimension types
export interface ProductDimensions {
  type: "chair" | "table" | "bed" | "cabinet" | "shelf" | "custom"
  dimensions: {
    width?: number
    height?: number
    depth?: number
    length?: number
    diameter?: number
    seatHeight?: number
    seatDepth?: number
    backHeight?: number
  }
  unit: "cm" | "inch"
}

// Product interface
export interface Product extends BaseEntity {
  name: string
  slug: string
  description: string
  shortDescription?: string
  sku: string
  barcode?: string
  price: number
  salePrice?: number
  costPrice: number
  categories: string[]
  brand?: string
  supplier?: string
  tags: string[]
  images: FileUpload[]
  variants: ProductVariant[]
  specifications: ProductSpecification[]
  dimensions: ProductDimensions
  weight?: number
  weightUnit?: "kg" | "g" | "lb" | "oz"
  stock: number
  stockAlert: number
  trackInventory: boolean
  isActive: boolean
  isFeatured: boolean
  isDigital: boolean
  requiresShipping: boolean
  taxRate?: number
  seo: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
  }
  viewCount: number
  soldCount: number
  rating: {
    average: number
    count: number
  }
  reviews: ProductReview[]
}

// Product review
export interface ProductReview extends BaseEntity {
  product: string
  customer: string
  rating: number
  title: string
  content: string
  images?: FileUpload[]
  helpful: number
  verified: boolean
  visible: boolean
}

// Product filter options
export interface ProductFilterOptions {
  categories: Category[]
  brands: string[]
  priceRange: {
    min: number
    max: number
  }
  materials: string[]
  colors: string[]
  sizes: string[]
  ratings: number[]
}

// Product search result
export interface ProductSearchResult {
  products: Product[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  filters: ProductFilterOptions
  suggestions: string[]
}

// Product inventory
export interface ProductInventory {
  product: string
  variants: VariantInventory[]
  totalStock: number
  reservedStock: number
  availableStock: number
  lastUpdated: Date
}

export interface VariantInventory {
  variantId: string
  combination: string[]
  stock: number
  reserved: number
  available: number
  sku?: string
  price?: number
}