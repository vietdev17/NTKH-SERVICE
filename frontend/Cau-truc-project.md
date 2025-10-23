# 🏗️ CẤU TRÚC PROJECT FRONTEND - HỆ THỐNG BÁN HÀNG NỘI THẤT

## 📁 Tổng quan cấu trúc thư mục

```
noi-that-ecommerce-frontend/
├── src/
│   ├── app/                          # Next.js App Router (v13+)
│   │   ├── (auth)/                   # Auth routes group
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── customer/                 # Website khách hàng
│   │   │   ├── page.tsx             # Trang chủ
│   │   │   ├── products/            # Danh sách sản phẩm
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/          # Chi tiết sản phẩm
│   │   │   ├── categories/          # Danh mục sản phẩm
│   │   │   │   └── [slug]/
│   │   │   ├── cart/                # Giỏ hàng
│   │   │   ├── checkout/            # Thanh toán COD
│   │   │   ├── orders/              # Lịch sử đơn hàng
│   │   │   ├── profile/             # Tài khoản khách hàng
│   │   │   └── wishlist/            # Danh sách yêu thích
│   │   ├── admin/                   # Trang quản trị
│   │   │   ├── dashboard/           # Tổng quan & báo cáo
│   │   │   ├── products/            # Quản lý sản phẩm
│   │   │   │   ├── page.tsx         # Danh sách sản phẩm
│   │   │   │   ├── new/             # Thêm sản phẩm mới
│   │   │   │   └── [id]/            # Chỉnh sửa sản phẩm
│   │   │   ├── categories/          # Quản lý danh mục (tree)
│   │   │   ├── orders/              # Quản lý đơn hàng
│   │   │   ├── inventory/           # Quản lý kho hàng
│   │   │   │   ├── stock/           # Tồn kho
│   │   │   │   ├── import/          # Nhập kho
│   │   │   │   └── export/          # Xuất kho
│   │   │   ├── shippers/            # Quản lý shipper
│   │   │   ├── customers/           # Quản lý khách hàng
│   │   │   ├── pos/                 # Bán tại quầy
│   │   │   ├── warranty/            # Quản lý bảo hành
│   │   │   ├── reports/             # Báo cáo & thống kê
│   │   │   └── settings/            # Cấu hình hệ thống
│   │   ├── shipper/                 # Giao diện shipper
│   │   │   ├── login/               # Đăng nhập shipper
│   │   │   ├── dashboard/           # Danh sách đơn giao
│   │   │   ├── orders/              # Chi tiết đơn hàng
│   │   │   └── profile/             # Thông tin shipper
│   │   ├── pos/                     # POS bán tại cửa hàng
│   │   │   ├── page.tsx             # Màn hình POS chính
│   │   │   ├── payment/             # Thanh toán
│   │   │   └── receipt/             # In hóa đơn
│   │   ├── api/                     # API Routes
│   │   │   ├── auth/                # Authentication API
│   │   │   ├── products/            # Product API
│   │   │   ├── orders/              # Order API
│   │   │   ├── inventory/           # Inventory API
│   │   │   ├── upload/              # File upload API
│   │   │   └── socket/              # Socket.IO integration
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   └── page.tsx                 # Home page
│   ├── components/                  # Reusable components
│   │   ├── ui/                      # Base UI components (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── table.tsx
│   │   │   ├── form.tsx
│   │   │   ├── card.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── loading.tsx
│   │   │   └── index.ts
│   │   ├── layout/                  # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Breadcrumb.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── customer/                # Customer-specific components
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductFilter.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   ├── CartItem.tsx
│   │   │   ├── CheckoutForm.tsx
│   │   │   ├── OrderSummary.tsx
│   │   │   ├── CategoryTree.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   └── WishlistButton.tsx
│   │   ├── admin/                   # Admin-specific components
│   │   │   ├── Dashboard/
│   │   │   │   ├── StatsCard.tsx
│   │   │   │   ├── Chart.tsx
│   │   │   │   └── RecentOrders.tsx
│   │   │   ├── Products/
│   │   │   │   ├── ProductForm.tsx
│   │   │   │   ├── ProductTable.tsx
│   │   │   │   ├── VariantManager.tsx
│   │   │   │   ├── ImageUpload.tsx
│   │   │   │   └── CategorySelector.tsx
│   │   │   ├── Orders/
│   │   │   │   ├── OrderTable.tsx
│   │   │   │   ├── OrderDetails.tsx
│   │   │   │   ├── OrderStatus.tsx
│   │   │   │   └── ShipperAssignment.tsx
│   │   │   ├── Inventory/
│   │   │   │   ├── StockTable.tsx
│   │   │   │   ├── ImportForm.tsx
│   │   │   │   ├── ExportForm.tsx
│   │   │   │   └── StockAlert.tsx
│   │   │   ├── POS/
│   │   │   │   ├── POSInterface.tsx
│   │   │   │   ├── ProductSearch.tsx
│   │   │   │   ├── CustomerSearch.tsx
│   │   │   │   ├── PaymentForm.tsx
│   │   │   │   └── ReceiptPrinter.tsx
│   │   │   └── Reports/
│   │   │       ├── RevenueChart.tsx
│   │   │       ├── ProductReport.tsx
│   │   │       └── CustomerReport.tsx
│   │   ├── shipper/                 # Shipper-specific components
│   │   │   ├── DeliveryList.tsx
│   │   │   ├── OrderCard.tsx
│   │   │   ├── StatusUpdate.tsx
│   │   │   ├── PhotoCapture.tsx
│   │   │   ├── MapView.tsx
│   │   │   └── DeliveryHistory.tsx
│   │   ├── forms/                   # Form components
│   │   │   ├── ProductForm.tsx
│   │   │   ├── CategoryForm.tsx
│   │   │   ├── CustomerForm.tsx
│   │   │   ├── ShipperForm.tsx
│   │   │   └── WarrantyForm.tsx
│   │   └── common/                  # Shared components
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── EmptyState.tsx
│   │       ├── ConfirmDialog.tsx
│   │       ├── FileUpload.tsx
│   │       ├── ImageGallery.tsx
│   │       ├── Pagination.tsx
│   │       └── SearchInput.tsx
│   ├── lib/                         # Utility libraries
│   │   ├── api.ts                   # API client (axios/fetch)
│   │   ├── auth.ts                  # Authentication utilities
│   │   ├── socket.ts                # Socket.IO client
│   │   ├── validation.ts            # Form validation schemas
│   │   ├── constants.ts             # Application constants
│   │   ├── utils.ts                 # Utility functions
│   │   ├── date.ts                  # Date formatting utilities
│   │   ├── currency.ts              # Currency formatting
│   │   ├── notifications.ts         # Notification helpers
│   │   └── pdf.ts                   # PDF generation (invoices/receipts)
│   ├── store/                       # State management (Zustand)
│   │   ├── index.ts                 # Store configuration
│   │   ├── authStore.ts             # Authentication state
│   │   ├── cartStore.ts             # Shopping cart state
│   │   ├── productStore.ts          # Products state
│   │   ├── orderStore.ts            # Orders state
│   │   ├── inventoryStore.ts        # Inventory state
│   │   ├── customerStore.ts         # Customer state
│   │   ├── shipperStore.ts          # Shipper state
│   │   ├── posStore.ts              # POS state
│   │   ├── notificationStore.ts     # Notifications state
│   │   └── uiStore.ts               # UI state (modals, sidebars)
│   ├── types/                       # TypeScript definitions
│   │   ├── index.ts                 # Main type exports
│   │   ├── auth.ts                  # Auth types
│   │   ├── product.ts               # Product types
│   │   ├── order.ts                 # Order types
│   │   ├── customer.ts              # Customer types
│   │   ├── shipper.ts               # Shipper types
│   │   ├── inventory.ts             # Inventory types
│   │   ├── pos.ts                   # POS types
│   │   ├── warranty.ts              # Warranty types
│   │   ├── api.ts                   # API response types
│   │   └── common.ts                # Common utility types
│   ├── hooks/                       # Custom React hooks
│   │   ├── useAuth.ts               # Authentication hook
│   │   ├── useCart.ts               # Cart management hook
│   │   ├── useProducts.ts           # Products data hook
│   │   ├── useOrders.ts             # Orders data hook
│   │   ├── useSocket.ts             # Socket.IO hook
│   │   ├── useNotification.ts       # Notification hook
│   │   ├── useLocalStorage.ts       # Local storage hook
│   │   ├── useDebounce.ts           # Debounce hook
│   │   ├── useImageUpload.ts        # Image upload hook
│   │   └── useGeolocation.ts        # Geolocation hook (shipper)
│   ├── utils/                       # Utility functions
│   │   ├── api.ts                   # API helpers
│   │   ├── format.ts                # Formatting utilities
│   │   ├── validation.ts            # Validation helpers
│   │   ├── storage.ts               # Storage utilities
│   │   ├── image.ts                 # Image processing utilities
│   │   ├── socket.ts                # Socket utilities
│   │   └── helpers.ts               # General helper functions
│   └── assets/                      # Static assets
│       ├── images/                  # Images
│       │   ├── products/
│       │   ├── icons/
│       │   └── placeholders/
│       ├── icons/                   # SVG icons
│       └── fonts/                   # Custom fonts
├── public/                          # Public files
│   ├── images/                      # Public images
│   ├── icons/                       # Favicon, app icons
│   ├── locales/                     # Translation files (if needed)
│   └── sw.js                        # Service worker (if PWA)
├── docs/                            # Documentation
│   ├── api.md                       # API documentation
│   ├── components.md                # Component documentation
│   └── deployment.md                # Deployment guide
├── .env.local                       # Environment variables (local)
├── .env.example                     # Environment variables template
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── next.config.js                   # Next.js configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── components.json                  # shadcn/ui configuration
├── .eslintrc.json                   # ESLint configuration
├── .prettierrc                      # Prettier configuration
├── .gitignore                       # Git ignore file
├── docker-compose.yml               # Docker configuration
├── Dockerfile                       # Docker image configuration
└── README.md                        # Project documentation
```

## 🎯 Mô tả chi tiết các thư mục chính

### `/src/app/` - Next.js App Router
Sử dụng App Router của Next.js 13+ với file-based routing
- **(auth)**: Route group cho authentication
- **customer**: Routes cho website khách hàng
- **admin**: Routes cho trang quản trị
- **shipper**: Routes cho giao diện shipper
- **pos**: Routes cho hệ thống POS
- **api**: API routes cho backend integration

### `/src/components/` - Component Library
- **ui**: Base UI components từ shadcn/ui
- **layout**: Layout components (header, footer, sidebar)
- **customer**: Components riêng cho khách hàng
- **admin**: Components riêng cho admin dashboard
- **shipper**: Components cho giao diện shipper
- **forms**: Form components với validation
- **common**: Shared components giữa các modules

### `/src/lib/` - Utility Libraries
- **api**: HTTP client configuration
- **socket**: Socket.IO client setup
- **validation**: Schemas cho form validation (zod/yup)
- **constants**: Constants và enums
- **utils**: Utility functions chung

### `/src/store/` - State Management (Zustand)
Quản lý state toàn ứng dụng với Zustand:
- **authStore**: Authentication state
- **cartStore**: Shopping cart state
- **productStore**: Products & categories state
- **orderStore**: Orders state
- **inventoryStore**: Inventory state
- **notificationStore**: Real-time notifications

### `/src/types/` - TypeScript Definitions
Định nghĩa types cho toàn bộ hệ thống:
- **product**: Product, Category, Variant types
- **order**: Order, OrderItem, OrderStatus types
- **customer**: Customer, Address types
- **shipper**: Shipper, Delivery types
- **inventory**: Stock, Import/Export types

### `/src/hooks/` - Custom React Hooks
Custom hooks cho các functionality phổ biến:
- **useAuth**: Authentication logic
- **useSocket**: Real-time communication
- **useProducts**: Product data fetching
- **useNotification**: Toast/popup notifications

## 🔥 Các Features chính theo module

### Customer Module
- Product catalog với category tree
- Shopping cart với localStorage persistence
- COD checkout flow
- Order tracking real-time
- User reviews & ratings

### Admin Module
- Product management với variants (màu sắc, kích thước)
- Inventory management real-time
- Order management với shipper assignment
- POS system với receipt printing
- Reports & analytics dashboard
- Warranty management

### Shipper Module
- Mobile-responsive interface
- Real-time order status updates
- Photo capture for delivery proof
- GPS location tracking

### POS Module
- Barcode/QR code scanning
- Customer lookup by phone
- Multiple payment methods
- Receipt printing (PDF/thermal)

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Charts**: Recharts / Chart.js
- **PDF Generation**: jsPDF / react-pdf
- **Image Upload**: react-dropzone
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **Development**: ESLint + Prettier + Husky

## 🚀 Key Features

1. **Real-time Updates**: Socket.IO cho order status, notifications
2. **Multi-vendor Support**: Admin, Customer, Shipper, POS interfaces
3. **Advanced Product Management**: Variants, categories tree, inventory tracking
4. **Mobile-responsive**: Tối ưu cho mọi thiết bị
5. **Offline Support**: PWA capabilities cho POS & Shipper
6. **Type Safety**: Full TypeScript coverage
7. **Performance**: Next.js optimizations, lazy loading
8. **Scalability**: Modular architecture, clean code principles