# DATABASE SCHEMA - HỆ THỐNG BÁN HÀNG NỘI THẤT

## 1. USER SCHEMAS

### 1.1 Users (Người dùng)
```javascript
{
  _id: ObjectId,
  username: String, // tên đăng nhập
  email: String, // email đăng ký
  password: String, // mật khẩu đã hash
  phone: String, // số điện thoại
  fullName: String, // họ tên đầy đủ
  role: String, // 'customer', 'admin', 'staff', 'shipper'
  avatar: String, // URL ảnh đại diện
  addresses: [{
    type: String, // 'home', 'work', 'other'
    street: String,
    ward: String,
    district: String,
    city: String,
    province: String,
    postalCode: String,
    isDefault: Boolean
  }],
  isActive: Boolean,
  emailVerified: Boolean,
  phoneVerified: Boolean,
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date,
  metadata: {
    totalOrders: Number,
    totalSpent: Number,
    loyaltyPoints: Number,
    customerType: String // 'new', 'regular', 'vip', 'premium'
  }
}
```

### 1.2 CustomerNotes (Ghi chú khách hàng)
```javascript
{
  _id: ObjectId,
  customerId: ObjectId, // ref: Users
  staffId: ObjectId, // ref: Users (admin/staff)
  note: String,
  type: String, // 'general', 'payment', 'delivery', 'complaint', 'compliment'
  isInternal: Boolean, // chỉ hiển thị nội bộ
  createdAt: Date,
  updatedAt: Date
}
```

## 2. PRODUCT SCHEMAS

### 2.1 Categories (Danh mục sản phẩm - Cây phân cấp)
```javascript
{
  _id: ObjectId,
  name: String, // tên danh mục
  slug: String, // SEO-friendly URL
  description: String,
  image: String, // URL ảnh danh mục
  parentId: ObjectId, // ref: Categories (null = root category)
  level: Number, // cấp độ trong cây (0 = root)
  path: String, // đường dẫn đầy đủ "tủ-go/tủ-go-3-cánh"
  isActive: Boolean,
  sortOrder: Number,
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  attributes: [{
    name: String, // 'material', 'style', 'color'
    type: String, // 'text', 'select', 'multiselect', 'number'
    required: Boolean,
    options: [String] // cho type select/multiselect
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### 2.2 Products (Sản phẩm)
```javascript
{
  _id: ObjectId,
  name: String, // tên sản phẩm
  slug: String, // SEO-friendly URL
  description: String, // mô tả chi tiết
  shortDescription: String, // mô tả ngắn
  sku: String, // mã sản phẩm unique
  barcode: String, // mã vạch
  categoryId: ObjectId, // ref: Categories
  brandId: ObjectId, // ref: Brands
  supplierId: ObjectId, // ref: Suppliers
  tags: [String], // tags tìm kiếm
  images: [{
    url: String,
    alt: String,
    isMain: Boolean,
    order: Number
  }],
  specifications: {
    material: String, // chất liệu
    style: String, // phong cách
    origin: String, // xuất xứ
    warranty: Number, // thời gian bảo hành (tháng)
    weight: Number, // trọng lượng (kg)
    dimensions: {
      type: String, // 'cabinet', 'chair', 'table', 'bed'
      width: Number, // chiều rộng (cm)
      height: Number, // chiều cao (cm)
      depth: Number, // chiều sâu (cm)
      length: Number // chiều dài (cm cho bàn, giường)
    },
    customFields: Map // các trường tùy chỉnh theo danh mục
  },
  basePrice: Number, // giá cơ bản
  costPrice: Number, // giá nhập
  isActive: Boolean,
  isFeatured: Boolean,
  isNew: Boolean,
  stockTracking: Boolean, // có theo dõi tồn kho không
  allowPreorder: Boolean,
  preorderDays: Number,
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId // ref: Users
}
```

### 2.3 ProductVariants (Biến thể sản phẩm - Màu sắc, Kích thước)
```javascript
{
  _id: ObjectId,
  productId: ObjectId, // ref: Products
  sku: String, // SKU riêng cho biến thể
  variantType: String, // 'color', 'size', 'material'
  variantValue: String, // tên giá trị: 'đỏ', '180x80x200', 'gỗ sồi'
  price: Number, // giá riêng cho biến thể
  costPrice: Number, // giá nhập riêng
  stock: Number, // tồn kho riêng
  images: [{
    url: String,
    alt: String,
    order: Number
  }],
  isActive: Boolean,
  barcode: String,
  weight: Number, // trọng lượng riêng
  dimensions: {
    width: Number,
    height: Number,
    depth: Number,
    length: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 2.4 ProductCombinations (Kết hợp biến thể sản phẩm)
```javascript
{
  _id: ObjectId,
  productId: ObjectId, // ref: Products
  sku: String, // SKU hoàn chỉnh
  variantIds: [ObjectId], // [colorVariant, sizeVariant]
  price: Number, // giá cho kết hợp này
  costPrice: Number,
  stock: Number,
  isActive: Boolean,
  images: [{
    url: String,
    alt: String,
    order: Number
  }],
  barcode: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 2.5 Brands (Thương hiệu)
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  logo: String,
  description: String,
  website: String,
  country: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 2.6 Suppliers (Nhà cung cấp)
```javascript
{
  _id: ObjectId,
  name: String,
  code: String, // mã nhà cung cấp
  contactPerson: String,
  phone: String,
  email: String,
  address: String,
  taxCode: String, // mã số thuế
  website: String,
  paymentTerms: String, // điều khoản thanh toán
  deliveryTime: Number, // thời gian giao hàng (ngày)
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 3. INVENTORY SCHEMAS

### 3.1 StockTransactions (Giao dịch tồn kho)
```javascript
{
  _id: ObjectId,
  type: String, // 'import', 'export', 'adjustment', 'return'
  productId: ObjectId, // ref: Products
  variantId: ObjectId, // ref: ProductVariants (optional)
  combinationId: ObjectId, // ref: ProductCombinations (optional)
  quantity: Number, // số lượng (âm cho xuất, dương cho nhập)
  unitPrice: Number, // đơn giá
  totalPrice: Number, // tổng giá trị
  reason: String, // lý do giao dịch
  referenceId: ObjectId, // ID tham chiếu (order, purchase, etc.)
  referenceType: String, // 'order', 'purchase', 'adjustment', 'return'
  staffId: ObjectId, // ref: Users
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 3.2 StockAlerts (Cảnh báo tồn kho)
```javascript
{
  _id: ObjectId,
  productId: ObjectId, // ref: Products
  variantId: ObjectId, // ref: ProductVariants (optional)
  combinationId: ObjectId, // ref: ProductCombinations (optional)
  currentStock: Number,
  minStock: Number, // mức tồn kho tối thiểu
  maxStock: Number, // mức tồn kho tối đa
  alertType: String, // 'low_stock', 'out_of_stock', 'overstock'
  isActive: Boolean,
  lastNotification: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 3.3 PurchaseOrders (Đơn nhập hàng)
```javascript
{
  _id: ObjectId,
  code: String, // mã phiếu nhập
  supplierId: ObjectId, // ref: Suppliers
  items: [{
    productId: ObjectId, // ref: Products
    variantId: ObjectId, // ref: ProductVariants
    combinationId: ObjectId, // ref: ProductCombinations
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number,
    tax: Number,
    discount: Number
  }],
  subtotal: Number,
  tax: Number,
  discount: Number,
  totalAmount: Number,
  status: String, // 'draft', 'confirmed', 'partial', 'completed', 'cancelled'
  expectedDate: Date,
  receivedDate: Date,
  paymentStatus: String, // 'pending', 'partial', 'paid', 'overdue'
  paymentMethod: String,
  notes: String,
  createdBy: ObjectId, // ref: Users
  approvedBy: ObjectId, // ref: Users
  createdAt: Date,
  updatedAt: Date
}
```

## 4. ORDER SCHEMAS

### 4.1 Orders (Đơn hàng)
```javascript
{
  _id: ObjectId,
  orderNumber: String, // mã đơn hàng unique
  customerId: ObjectId, // ref: Users
  customerInfo: {
    fullName: String,
    phone: String,
    email: String,
    address: {
      street: String,
      ward: String,
      district: String,
      city: String,
      province: String,
      postalCode: String
    }
  },
  items: [{
    productId: ObjectId, // ref: Products
    variantId: ObjectId, // ref: ProductVariants
    combinationId: ObjectId, // ref: ProductCombinations
    name: String, // lưu tên tại thời điểm đặt hàng
    sku: String,
    image: String,
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number,
    discount: Number,
    tax: Number
  }],
  subtotal: Number,
  shippingFee: Number,
  tax: Number,
  discount: Number,
  totalAmount: Number,
  paidAmount: Number,
  remainingAmount: Number,
  status: String, // 'pending', 'confirmed', 'processing', 'shipping', 'delivered', 'cancelled', 'returned'
  paymentStatus: String, // 'pending', 'cod', 'paid', 'refunded'
  paymentMethod: String, // 'cod', 'bank_transfer', 'pos'
  shipping: {
    method: String, // 'standard', 'express', 'pickup'
    fee: Number,
    carrier: String, // 'giao hàng nhanh', 'viettel post', 'internal'
    trackingNumber: String,
    estimatedDelivery: Date,
    actualDelivery: Date
  },
  staffId: ObjectId, // ref: Users (nhân viên xử lý)
  shipperId: ObjectId, // ref: Users (shipper giao hàng)
  notes: String,
  internalNotes: String, // ghi chú nội bộ
  source: String, // 'website', 'pos', 'phone', 'social'
  createdAt: Date,
  updatedAt: Date,
  confirmedAt: Date,
  shippedAt: Date,
  deliveredAt: Date,
  cancelledAt: Date,
  cancelReason: String
}
```

### 4.2 OrderStatusHistory (Lịch sử trạng thái đơn hàng)
```javascript
{
  _id: ObjectId,
  orderId: ObjectId, // ref: Orders
  fromStatus: String,
  toStatus: String,
  notes: String,
  updatedBy: ObjectId, // ref: Users
  createdAt: Date
}
```

### 4.3 OrderNotes (Ghi chú đơn hàng)
```javascript
{
  _id: ObjectId,
  orderId: ObjectId, // ref: Orders
  staffId: ObjectId, // ref: Users
  note: String,
  type: String, // 'internal', 'customer', 'shipping', 'payment'
  isCustomerVisible: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 5. SHIPPING SCHEMAS

### 5.1 ShippingAssignments (Phân công giao hàng)
```javascript
{
  _id: ObjectId,
  orderId: ObjectId, // ref: Orders
  shipperId: ObjectId, // ref: Users
  assignedBy: ObjectId, // ref: Users
  assignedAt: Date,
  status: String, // 'assigned', 'picked_up', 'in_transit', 'delivered', 'failed', 'returned'
  pickupTime: Date,
  deliveryTime: Date,
  notes: String,
  proofOfDelivery: {
    image: String, // URL ảnh xác nhận
    signature: String, // chữ ký base64
    recipientName: String,
    recipientRelation: String, // 'self', 'family', 'neighbor', 'other'
    notes: String
  },
  failedReason: String, // lý do thất bại
  retryCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 5.2 ShipperLocations (Vị trí shipper - Realtime)
```javascript
{
  _id: ObjectId,
  shipperId: ObjectId, // ref: Users
  orderId: ObjectId, // ref: Orders
  location: {
    latitude: Number,
    longitude: Number,
    address: String,
    timestamp: Date
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 6. WARRANTY SCHEMAS

### 6.1 WarrantyCards (Phiếu bảo hành)
```javascript
{
  _id: ObjectId,
  warrantyCode: String, // mã bảo hành unique
  orderId: ObjectId, // ref: Orders
  customerId: ObjectId, // ref: Users
  productId: ObjectId, // ref: Products
  variantId: ObjectId, // ref: ProductVariants
  serialNumber: String, // số serial sản phẩm
  purchaseDate: Date,
  warrantyPeriod: Number, // tháng bảo hành
  expiryDate: Date,
  warrantyType: String, // 'standard', 'extended', 'premium'
  terms: String, // điều khoản bảo hành
  isActive: Boolean,
  images: [{
    url: String,
    type: String, // 'product', 'receipt', 'serial'
    uploadedAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### 6.2 WarrantyClaims (Yêu cầu bảo hành)
```javascript
{
  _id: ObjectId,
  claimCode: String, // mã yêu cầu
  warrantyCardId: ObjectId, // ref: WarrantyCards
  customerId: ObjectId, // ref: Users
  issueDescription: String, // mô tả vấn đề
  issueCategory: String, // 'damage', 'defect', 'wear', 'accident'
  images: [{
    url: String,
    description: String,
    uploadedAt: Date
  }],
  status: String, // 'submitted', 'assessing', 'approved', 'repairing', 'completed', 'rejected', 'cancelled'
  priority: String, // 'low', 'medium', 'high', 'urgent'
  diagnosis: String, // chẩn đoán của kỹ thuật
  repairActions: String, // hành động sửa chữa
  cost: Number, // chi phí sửa chữa (nếu không bảo hành)
  warrantyCoverage: String, // 'full', 'partial', 'none'
  estimatedCompletion: Date,
  actualCompletion: Date,
  technicianId: ObjectId, // ref: Users
  notes: String,
  customerFeedback: String,
  rating: Number, // 1-5 sao
  createdAt: Date,
  updatedAt: Date
}
```

### 6.3 ReturnRequests (Yêu cầu đổi trả)
```javascript
{
  _id: ObjectId,
  requestCode: String, // mã yêu cầu
  orderId: ObjectId, // ref: Orders
  customerId: ObjectId, // ref: Users
  items: [{
    productId: ObjectId, // ref: Products
    variantId: ObjectId, // ref: ProductVariants
    quantity: Number,
    reason: String, // 'defective', 'wrong_item', 'damaged', 'changed_mind', 'wrong_size'
    condition: String, // 'new', 'used', 'damaged'
    images: [String]
  }],
  returnType: String, // 'refund', 'exchange', 'store_credit'
  refundAmount: Number,
  exchangeItems: [{
    productId: ObjectId, // ref: Products
    variantId: ObjectId, // ref: ProductVariants
    quantity: Number
  }],
  status: String, // 'submitted', 'approved', 'received', 'processing', 'completed', 'rejected'
  pickupAddress: {
    street: String,
    ward: String,
    district: String,
    city: String,
    province: String,
    postalCode: String
  },
  notes: String,
  adminNotes: String,
  processedBy: ObjectId, // ref: Users
  createdAt: Date,
  updatedAt: Date
}
```

## 7. POS SCHEMAS

### 7.1 POSTransactions (Giao dịch POS)
```javascript
{
  _id: ObjectId,
  transactionCode: String, // mã giao dịch POS
  orderId: ObjectId, // ref: Orders (tạo đơn hàng liên kết)
  staffId: ObjectId, // ref: Users
  customerId: ObjectId, // ref: Users (null = khách vãng lai)
  customerInfo: {
    fullName: String,
    phone: String,
    address: String
  },
  items: [{
    productId: ObjectId, // ref: Products
    variantId: ObjectId, // ref: ProductVariants
    combinationId: ObjectId, // ref: ProductCombinations
    name: String,
    sku: String,
    quantity: Number,
    unitPrice: Number,
    discount: Number,
    totalPrice: Number
  }],
  subtotal: Number,
  tax: Number,
  discount: Number,
  totalAmount: Number,
  paymentMethod: String, // 'cash', 'card', 'transfer', 'mixed'
  payments: [{
    method: String,
    amount: Number,
    reference: String // mã giao dịch, số thẻ
  }],
  changeAmount: Number,
  status: String, // 'active', 'completed', 'refunded', 'voided'
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 7.2 POSDailyReports (Báo cáo doanh thu ngày POS)
```javascript
{
  _id: ObjectId,
  reportDate: Date,
  staffId: ObjectId, // ref: Users
  shiftStart: Date,
  shiftEnd: Date,
  openingBalance: Number, // số dư đầu ca
  closingBalance: Number, // số dư cuối ca
  sales: {
    totalTransactions: Number,
    totalAmount: Number,
    cashAmount: Number,
    cardAmount: Number,
    transferAmount: Number
  },
  refunds: {
    totalTransactions: Number,
    totalAmount: Number
  },
  discounts: {
    totalAmount: Number,
    details: [{
      type: String, // 'percentage', 'fixed'
      amount: Number,
      reason: String
    }]
  },
  notes: String,
  createdBy: ObjectId, // ref: Users
  createdAt: Date,
  updatedAt: Date
}
```

## 8. REPORT & ANALYTICS SCHEMAS

### 8.1 SalesReports (Báo cáo doanh thu)
```javascript
{
  _id: ObjectId,
  reportDate: Date,
  reportType: String, // 'daily', 'weekly', 'monthly', 'yearly'
  period: {
    startDate: Date,
    endDate: Date
  },
  metrics: {
    totalOrders: Number,
    totalRevenue: Number,
    averageOrderValue: Number,
    totalCustomers: Number,
    newCustomers: Number,
    returningCustomers: Number
  },
  topProducts: [{
    productId: ObjectId, // ref: Products
    productName: String,
    quantity: Number,
    revenue: Number
  }],
  topCategories: [{
    categoryId: ObjectId, // ref: Categories
    categoryName: String,
    quantity: Number,
    revenue: Number
  }],
  paymentMethods: [{
    method: String,
    count: Number,
    amount: Number,
    percentage: Number
  }],
  createdAt: Date
}
```

### 8.2 InventoryReports (Báo cáo tồn kho)
```javascript
{
  _id: ObjectId,
  reportDate: Date,
  reportType: String, // 'daily', 'weekly', 'monthly'
  period: {
    startDate: Date,
    endDate: Date
  },
  summary: {
    totalProducts: Number,
    totalStock: Number,
    totalValue: Number, // giá trị tồn kho theo giá nhập
    lowStockItems: Number,
    outOfStockItems: Number
  },
  stockMovements: {
    imports: Number,
    exports: Number,
    adjustments: Number,
    returns: Number
  },
  topSelling: [{
    productId: ObjectId, // ref: Products
    productName: String,
    quantity: Number,
    revenue: Number
  }],
  slowMoving: [{
    productId: ObjectId, // ref: Products
    productName: String,
    daysInStock: Number,
    currentStock: Number
  }],
  createdAt: Date
}
```

## 9. SYSTEM SCHEMAS

### 9.1 Settings (Cài đặt hệ thống)
```javascript
{
  _id: ObjectId,
  key: String, // 'company_info', 'payment_settings', 'shipping_settings'
  value: Mixed, // lưu dạng JSON
  description: String,
  isActive: Boolean,
  updatedBy: ObjectId, // ref: Users
  createdAt: Date,
  updatedAt: Date
}
```

### 9.2 Notifications (Thông báo)
```javascript
{
  _id: ObjectId,
  recipientId: ObjectId, // ref: Users
  type: String, // 'order', 'shipping', 'warranty', 'promotion', 'system'
  title: String,
  message: String,
  data: Mixed, // dữ liệu liên quan
  isRead: Boolean,
  priority: String, // 'low', 'medium', 'high', 'urgent'
  channels: [String], // ['web', 'email', 'sms', 'push']
  sentVia: [String], // các kênh đã gửi
  createdAt: Date,
  readAt: Date
}
```

### 9.3 ActivityLogs (Nhật ký hoạt động)
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // ref: Users
  action: String, // 'create', 'update', 'delete', 'login', 'logout'
  resourceType: String, // 'product', 'order', 'customer', 'category'
  resourceId: ObjectId,
  details: String, // mô tả chi tiết
  ipAddress: String,
  userAgent: String,
  createdAt: Date
}
```

### 9.4 Files (Quản lý file)
```javascript
{
  _id: ObjectId,
  originalName: String,
  fileName: String, // tên file sau khi upload
  mimeType: String,
  size: Number,
  path: String, // đường dẫn lưu trữ
  url: String, // URL truy cập
  uploadedBy: ObjectId, // ref: Users
  entityType: String, // 'product', 'warranty', 'order', 'user'
  entityId: ObjectId,
  isPublic: Boolean,
  metadata: Mixed, // thông tin thêm (EXIF, etc.)
  createdAt: Date,
  updatedAt: Date
}
```

## 10. INDEXES & PERFORMANCE

### 10.1 Recommended Indexes
```javascript
// Products collection
db.products.createIndex({ "sku": 1 }, { unique: true })
db.products.createIndex({ "categoryId": 1, "isActive": 1 })
db.products.createIndex({ "name": "text", "description": "text", "tags": "text" })
db.products.createIndex({ "brandId": 1 })
db.products.createIndex({ "createdAt": -1 })

// Orders collection
db.orders.createIndex({ "orderNumber": 1 }, { unique: true })
db.orders.createIndex({ "customerId": 1, "createdAt": -1 })
db.orders.createIndex({ "status": 1, "createdAt": -1 })
db.orders.createIndex({ "staffId": 1, "createdAt": -1 })
db.orders.createIndex({ "phone": 1 })

// Stock Transactions
db.stocktransactions.createIndex({ "productId": 1, "createdAt": -1 })
db.stocktransactions.createIndex({ "type": 1, "createdAt": -1 })
db.stocktransactions.createIndex({ "createdAt": -1 })

// Users
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "phone": 1 }, { unique: true, sparse: true })
db.users.createIndex({ "role": 1, "isActive": 1 })

// Categories
db.categories.createIndex({ "slug": 1 }, { unique: true })
db.categories.createIndex({ "parentId": 1, "level": 1 })
db.categories.createIndex({ "path": 1 })
```

## 11. DATA VALIDATION RULES

### 11.1 Product Validation
- SKU must be unique across all products and variants
- Price cannot be negative
- Stock cannot be negative
- At least one main image required
- Category must be active

### 11.2 Order Validation
- Order number must be unique and sequential
- Customer phone number must be valid Vietnamese mobile number
- Total amount must match sum of items + shipping - discount
- At least one item required
- Payment status must be consistent with order status

### 11.3 Inventory Validation
- Stock transactions must maintain inventory integrity
- Cannot export more than current stock
- All stock movements must have valid reason and reference
- Cost price cannot be greater than selling price

## 12. BUSINESS LOGIC IMPLEMENTATION

### 12.1 Automatic Stock Updates
```javascript
// Khi tạo đơn hàng mới
function createOrder(orderData) {
  // Validate stock availability
  for (const item of orderData.items) {
    const stock = getProductStock(item.productId, item.variantId);
    if (stock < item.quantity) {
      throw new Error('Insufficient stock');
    }
  }

  // Create order
  const order = new Order(orderData);
  await order.save();

  // Reserve stock (temporary hold)
  for (const item of orderData.items) {
    await updateStockReservation(item.productId, item.variantId, item.quantity, 'reserve');
  }

  // Send notifications
  await sendNewOrderNotification(order);

  return order;
}

// Khi xác nhận đơn hàng
function confirmOrder(orderId) {
  const order = await Order.findById(orderId);

  // Deduct actual stock
  for (const item of order.items) {
    await updateStockReservation(item.productId, item.variantId, item.quantity, 'deduct');
    await createStockTransaction({
      type: 'export',
      productId: item.productId,
      variantId: item.variantId,
      quantity: -item.quantity,
      referenceId: order._id,
      referenceType: 'order'
    });
  }

  order.status = 'confirmed';
  await order.save();
}
```

### 12.2 Real-time Notifications (Socket.IO Events)
```javascript
// Events emitted by the system
socketEvents = {
  'order:new', // Khi có đơn hàng mới
  'order:status_changed', // Khi trạng thái đơn hàng thay đổi
  'stock:low', // Khi tồn kho xuống thấp
  'warranty:new_claim', // Khi có yêu cầu bảo hành mới
  'shipping:location_update', // Khi shipper cập nhật vị trí
  'pos:sale_completed', // Khi hoàn tất giao dịch POS
  'system:maintenance' // Khi hệ thống bảo trì
}

// Event handlers
io.on('connection', (socket) => {
  // Join rooms based on user role
  if (user.role === 'admin' || user.role === 'staff') {
    socket.join('admin_room');
    socket.join('notifications');
  }

  if (user.role === 'shipper') {
    socket.join(`shipper_${user._id}`);
  }

  // Handle real-time order status updates
  socket.on('order:track', (orderId) => {
    socket.join(`order_${orderId}`);
  });
});
```

## 13. SECURITY CONSIDERATIONS

### 13.1 Data Protection
- All passwords hashed with bcrypt
- JWT tokens with refresh mechanism
- Rate limiting on API endpoints
- Input validation and sanitization
- File upload security checks
- Audit trail for all data modifications

### 13.2 Access Control
- Role-based permissions (RBAC)
- API key authentication for external integrations
- IP whitelisting for admin access
- Two-factor authentication for sensitive operations

## 14. BACKUP & RECOVERY

### 14.1 Backup Strategy
- Daily automated backups of MongoDB
- Incremental backups every 4 hours
- Weekly full database exports
- Backup retention: 30 days daily, 12 weeks weekly, 12 months monthly

### 14.2 Recovery Procedures
- Point-in-time recovery capability
- Replica set for high availability
- Regular backup integrity checks
- Disaster recovery documentation

---

**Notes:**
- All ObjectId fields reference corresponding collections
- Date fields use UTC timezone
- Currency values stored in smallest unit (VND)
- All text fields support Unicode (Vietnamese characters)
- Soft delete implementation for critical data (isActive flag)