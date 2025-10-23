// Simple mock data for demo purposes
export const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Ghế Sofa Hiện Đại",
    slug: "ghe-sofa-hien-dai",
    price: 15990000,
    originalPrice: 21000000,
    images: ["/api/placeholder/400/300"],
    description: "Ghế sofa hiện đại bọc da thật cao cấp, thiết kế tinh tế.",
    features: ["Bọc da thật", "Khung gỗ chắc chắn"],
    brand: "Khánh Huyền Furniture",
    sku: "SOFA-001",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    stock: 15,
    category: { id: "phong-khach", name: "Phòng Khách", icon: "🛋️" }
  },
  {
    id: "2",
    name: "Bàn Ăn Gỗ Sồi",
    slug: "ban-an-go-soi",
    price: 28900000,
    images: ["/api/placeholder/400/300"],
    description: "Bàn ăn gỗ sồi tự nhiên 6 chỗ ngồi, thiết kế đẹp.",
    features: ["Gỗ sồi nhập khẩu", "Chân bàn chắc chắn"],
    brand: "Khánh Huyền Furniture",
    sku: "TABLE-001",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    stock: 8,
    category: { id: "phong-bep", name: "Phòng Bếp", icon: "🍳" }
  }
]

export const MOCK_REVIEWS = [
  {
    id: "1",
    productId: "1",
    customerName: "Nguyễn Văn A",
    rating: 5,
    comment: "Sofa rất đẹp, chất liệu da thật êm ái. Rất hài lòng!",
    date: "2024-03-15",
    verified: true
  },
  {
    id: "2",
    productId: "2",
    customerName: "Trần Thị B",
    rating: 4,
    comment: "Bàn ăn gỗ sồi chất lượng tốt. Giá cả hợp lý.",
    date: "2024-03-10",
    verified: true
  }
]