// Shop Information Constants
export const SHOP_INFO = {
  name: "Nội Thất Khánh Huyền",
  shortName: "Khánh Huyền",
  slug: "noi-that-khanh-huyen",
  domain: "noithatkhanhhuyen.vn",
  email: "support@noithatkhanhhuyen.vn",
  hotline: "1900 1234",
  phone: "0909 123 456",

  // Address
  address: {
    full: "123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh",
    street: "123 Nguyễn Văn Linh",
    district: "Quận 7",
    city: "TP. Hồ Chí Minh",
    country: "Việt Nam"
  },

  // Working hours
  workingHours: {
    weekdays: "Thứ 2 - Thứ 7: 8:00 - 21:00",
    weekend: "Chủ Nhật: 9:00 - 18:00",
    full: "Thứ 2 - Chủ Nhật: 8:00 - 21:00"
  },

  // Social Media
  social: {
    facebook: "https://facebook.com/noithatkhanhhuyen",
    instagram: "https://instagram.com/noithatkhanhhuyen",
    youtube: "https://youtube.com/noithatkhanhhuyen",
    twitter: "https://twitter.com/noithatkhanhhuyen",
    zalo: "0909123456"
  },

  // SEO
  seo: {
    title: "Nội Thất Khánh Huyền",
    description: "Chuyên cung cấp các sản phẩm nội thất cao cấp, chất lượng vượt trội cho gia đình và văn phòng Việt Nam",
    keywords: [
      "nội thất Khánh Huyền",
      "đồ nội thất",
      "bàn ghế",
      "tủ quần áo",
      "giường ngủ",
      "sofa",
      "nội thất gia đình",
      "nội thất văn phòng",
      "nội thất cao cấp",
      "noi that khanh huyen"
    ]
  },

  // Services
  services: {
    freeShipping: "Đơn hàng từ 5.000.000đ",
    warranty: "5 năm",
    returnDays: "30 ngày",
    support: "24/7"
  },

  // Colors
  colors: {
    primary: "#8B4513", // Wood brown
    secondary: "#A0522D", // Sienna
    accent: "#D2691E", // Chocolate
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6"
  }
}

// Categories
export const CATEGORIES = [
  {
    id: "phong-khach",
    name: "Phòng Khách",
    description: "Sofa, bàn trà, kệ TV, ghế thư giãn",
    icon: "🛋️",
    image: "/images/categories/phong-khach.jpg",
    subcategories: [
      { id: "sofa", name: "Sofa", icon: "🛋️" },
      { id: "ban-tra", name: "Bàn Trà", icon: "☕" },
      { id: "ke-tv", name: "Kệ TV", icon: "📺" },
      { id: "ghe-thu-gian", name: "Ghế Thư Giãn", icon: "🪑" }
    ]
  },
  {
    id: "phong-ngu",
    name: "Phòng Ngủ",
    description: "Giường ngủ, tủ quần áo, bàn trang điểm, ghế ngồi",
    icon: "🛏️",
    image: "/images/categories/phong-ngu.jpg",
    subcategories: [
      { id: "giuong-ngu", name: "Giường Ngủ", icon: "🛏️" },
      { id: "tu-quan-ao", name: "Tủ Quần Áo", icon: "🚪" },
      { id: "ban-trang-diem", name: "Bàn Trang Điểm", icon: "💄" },
      { id: "ghe-ngoi", name: "Ghế Ngồi", icon: "🪑" }
    ]
  },
  {
    id: "phong-bep",
    name: "Phòng Bếp",
    description: "Bàn ăn, ghế ăn, tủ bếp, kệ bát đĩa",
    icon: "🍳",
    image: "/images/categories/phong-bep.jpg",
    subcategories: [
      { id: "ban-an", name: "Bàn Ăn", icon: "🍽️" },
      { id: "ghe-an", name: "Ghế Ăn", icon: "🪑" },
      { id: "tu-bep", name: "Tủ Bếp", icon: "🗄️" },
      { id: "ke-bat-dia", name: "Kệ Bát Đĩa", icon: "🍽️" }
    ]
  },
  {
    id: "van-phong",
    name: "Văn Phòng",
    description: "Bàn làm việc, ghế văn phòng, tủ tài liệu, kệ sách",
    icon: "💼",
    image: "/images/categories/van-phong.jpg",
    subcategories: [
      { id: "ban-lam-viec", name: "Bàn Làm Việc", icon: "🪑" },
      { id: "ghe-van-phong", name: "Ghế Văn Phòng", icon: "🪑" },
      { id: "tu-tai-lieu", name: "Tủ Tài Liệu", icon: "📁" },
      { id: "ke-sach", name: "Kệ Sách", icon: "📚" }
    ]
  }
]

// Product filters
export const PRODUCT_FILTERS = {
  priceRanges: [
    { id: "0-5000000", name: "Dưới 5 triệu", min: 0, max: 5000000 },
    { id: "5000000-10000000", name: "5 - 10 triệu", min: 5000000, max: 10000000 },
    { id: "10000000-20000000", name: "10 - 20 triệu", min: 10000000, max: 20000000 },
    { id: "20000000-50000000", name: "20 - 50 triệu", min: 20000000, max: 50000000 },
    { id: "50000000+", name: "Trên 50 triệu", min: 50000000, max: null }
  ],

  materials: [
    { id: "go-soi", name: "Gỗ Sồi" },
    { id: "go-xoan", name: "Gỗ Xoan" },
    { id: "go-huong", name: "Gỗ Hương" },
    { id: "go-gu", name: "Gỗ Gụ" },
    { id: "go-cam-lai", name: "Gỗ Cam Lai" },
    { id: "cong-nghiep", name: "Gỗ Công Nghiệp" }
  ],

  colors: [
    { id: "tu-nhien", name: "Màu Tự Nhiên", hex: "#8B4513" },
    { id: "den", name: "Màu Đen", hex: "#000000" },
    { id: "trang", name: "Màu Trắng", hex: "#FFFFFF" },
    { id: "xam", name: "Màu Xám", hex: "#808080" },
    { id: "nau", name: "Màu Nâu", hex: "#964B00" }
  ],

  styles: [
    { id: "hien-dai", name: "Hiện Đại" },
    { id: "co-dien", name: "Cổ Điển" },
    { id: "tan-co-dien", name: "Tân Cổ Điển" },
    { id: "tinh-gan", name: "Tối Giản" },
    { id: "phong-cach-au", name: "Phong Cách Âu" }
  ]
}

// Default pagination
export const PAGINATION = {
  defaultLimit: 12,
  maxLimit: 100,
  limits: [12, 24, 48, 96]
}

// Cart settings
export const CART_SETTINGS = {
  maxQuantity: 99,
  minQuantity: 1,
  freeShippingThreshold: 5000000, // 5 triệu VND
  taxRate: 0.1 // 10%
}

// Order statuses
export const ORDER_STATUSES = {
  pending: { id: "pending", name: "Chờ xác nhận", color: "#f59e0b" },
  confirmed: { id: "confirmed", name: "Đã xác nhận", color: "#3b82f6" },
  processing: { id: "processing", name: "Đang xử lý", color: "#3b82f6" },
  shipping: { id: "shipping", name: "Đang giao hàng", color: "#8b5cf6" },
  delivered: { id: "delivered", name: "Đã giao hàng", color: "#22c55e" },
  cancelled: { id: "cancelled", name: "Đã hủy", color: "#ef4444" },
  returned: { id: "returned", name: "Đã trả hàng", color: "#f59e0b" }
}

// Payment methods
export const PAYMENT_METHODS = {
  cod: { id: "cod", name: "Thanh toán khi nhận hàng (COD)", description: "Thanh toán bằng tiền mặt khi nhận hàng" },
  bank_transfer: { id: "bank_transfer", name: "Chuyển khoản ngân hàng", description: "Chuyển khoản trước khi giao hàng" },
  atm_card: { id: "atm_card", name: "Thẻ ATM/Visa/Master", description: "Thanh toán trực tuyến bằng thẻ" },
  e_wallet: { id: "e_wallet", name: "Ví điện tử", description: "Thanh toán qua ví điện tử" }
}

// Shipping methods
export const SHIPPING_METHODS = {
  standard: { id: "standard", name: "Giao hàng tiêu chuẩn", time: "3-5 ngày", price: 30000 },
  express: { id: "express", name: "Giao hàng nhanh", time: "1-2 ngày", price: 50000 },
  same_day: { id: "same_day", name: "Giao hàng trong ngày", time: "2-4 giờ", price: 100000 }
}

// SEO templates
export const SEO_TEMPLATES = {
  home: {
    title: `${SHOP_INFO.name} - Cửa hàng nội thất cao cấp`,
    description: `${SHOP_INFO.description}`,
    keywords: SHOP_INFO.seo.keywords.join(", ")
  },

  category: (categoryName: string) => ({
    title: `${categoryName} Cao Cấp | ${SHOP_INFO.name}`,
    description: `Mua ${categoryName.toLowerCase()} cao cấp tại ${SHOP_INFO.name}. Chất lượng vượt trội, giá cả cạnh tranh, bảo hành 5 năm.`
  }),

  product: (productName: string, price: number) => ({
    title: `${productName} - ${price.toLocaleString('vi-VN')}đ | ${SHOP_INFO.name}`,
    description: `Mua ${productName.toLowerCase()} với giá ${price.toLocaleString('vi-VN')}đ tại ${SHOP_INFO.name}. Sản phẩm cao cấp, chính hãng, bảo hành dài hạn.`
  }),

  cart: {
    title: `Giỏ Hàng | ${SHOP_INFO.name}`,
    description: `Giỏ hàng của bạn tại ${SHOP_INFO.name}. Kiểm tra lại sản phẩm và tiến hành đặt hàng dễ dàng.`
  },

  checkout: {
    title: `Thanh Toán | ${SHOP_INFO.name}`,
    description: `Hoàn tất đơn hàng tại ${SHOP_INFO.name}. Thanh toán an toàn, giao hàng nhanh chóng.`
  }
}