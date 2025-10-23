"use client"

import { useState, useEffect } from "react"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number | null
  image: string
  rating: number
  reviews: number
  badge?: string
}
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Search, Star, Heart } from "lucide-react"
import { SHOP_INFO } from "@/lib/constants"

export default function CustomerHomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])

  useEffect(() => {
    // Mock data for demo
    setFeaturedProducts([
      {
        id: "1",
        name: "Ghế Sofa Hiện Đại",
        price: 12500000,
        originalPrice: 15000000,
        image: "/api/placeholder/300/200",
        rating: 4.5,
        reviews: 23,
        badge: "Hot"
      },
      {
        id: "2",
        name: "Bàn Ăn Gỗ Sồi",
        price: 8900000,
        originalPrice: null,
        image: "/api/placeholder/300/200",
        rating: 4.8,
        reviews: 45,
        badge: "New"
      },
      {
        id: "3",
        name: "Tủ Quần Áo 3 Cánh",
        price: 6700000,
        originalPrice: 7500000,
        image: "/api/placeholder/300/200",
        rating: 4.3,
        reviews: 18,
        badge: "Sale"
      }
    ])
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-wood-100 to-wood-200 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              {SHOP_INFO.name} Cao Cấp Cho Gia Đình Việt
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Khám phá bộ sưu tập nội thất tinh tế, chất lượng vượt trội
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Sản Phẩm Nổi Bật</h2>
            <p className="text-muted-foreground text-lg">
              Những sản phẩm được yêu thích nhất
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <div className="aspect-[4/3] bg-muted rounded-t-lg flex items-center justify-center">
                    <div className="text-muted-foreground text-6xl">
                      🪑
                    </div>
                  </div>
                  {product.badge && (
                    <Badge
                      variant="destructive"
                      className="absolute top-2 left-2"
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <CardHeader>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">
                      {product.price.toLocaleString('vi-VN')}đ
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString('vi-VN')}đ
                      </span>
                    )}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button className="w-full">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Thêm vào giỏ hàng
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Danh Mục Sản Phẩm</h2>
            <p className="text-muted-foreground text-lg">
              Khám phá theo không gian và phong cách
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Phòng Khách", icon: "🛋️", count: 45 },
              { name: "Phòng Ngủ", icon: "🛏️", count: 38 },
              { name: "Phòng Bếp", icon: "🍳", count: 27 },
              { name: "Văn Phòng", icon: "💼", count: 32 },
            ].map((category) => (
              <Card key={category.name} className="text-center p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-semibold mb-2">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} sản phẩm</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Cần Tư Vấn Thiết Kế Nội Thất?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn
          </p>
          <Button size="lg" variant="secondary">
            Liên Hệ Tư Vấn Miễn Phí
          </Button>
        </div>
      </section>
    </div>
  )
}