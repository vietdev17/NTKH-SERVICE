"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import {
  Search,
  Filter,
  Grid,
  List,
  Star,
  Heart,
  ShoppingCart,
  ChevronDown,
  X
} from "lucide-react"
import { SHOP_INFO, CATEGORIES, PRODUCT_FILTERS, PAGINATION } from "@/lib/constants"
import { MOCK_PRODUCTS } from "@/lib/mockData"
import { useCartStore } from "@/store/cartStoreSimple"
import { Product } from "@/types/product"
import { formatCurrency } from "@/lib/utils"

export default function ProductsPage({ searchParams }: { searchParams: any }) {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedMaterial, setSelectedMaterial] = useState("")
  const [selectedColor, setSelectedColor] = useState("")
  const [selectedStyle, setSelectedStyle] = useState("")
  const [priceRange, setPriceRange] = useState([0, 50000000])
  const [sortBy, setSortBy] = useState("name-asc")
  const [searchQuery, setSearchQuery] = useState("")

  const { addItem } = useCartStore()

  // Get search params from URL
  const params = useSearchParams()
  const categoryParam = params?.get("category")
  const searchParam = params?.get("search")

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
    if (searchParam) {
      setSearchQuery(searchParam)
    }
  }, [categoryParam, searchParam])

  // Filter and sort products
  const processedProducts = useMemo(() => {
    let filtered = products

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product =>
        product.category.id === selectedCategory
      )
    }

    // Filter by material
    if (selectedMaterial) {
      filtered = filtered.filter(product =>
        product.material === selectedMaterial
      )
    }

    // Filter by color
    if (selectedColor) {
      filtered = filtered.filter(product =>
        product.color === selectedColor
      )
    }

    // Filter by style
    if (selectedStyle) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(selectedStyle.toLowerCase())
      )
    }

    // Filter by price range
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Sort products
    const [sortField, sortOrder] = sortBy.split("-")
    filtered = [...filtered].sort((a, b) => {
      if (sortField === "price") {
        return sortOrder === "asc" ? a.price - b.price : b.price - a.price
      } else if (sortField === "name") {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name, "vi-VN")
          : b.name.localeCompare(a.name, "vi-VN")
      } else if (sortField === "rating") {
        return sortOrder === "asc" ? a.rating - b.rating : b.rating - a.rating
      }
      return 0
    })

    return filtered
  }, [products, searchQuery, selectedCategory, selectedMaterial, selectedColor, selectedStyle, priceRange, sortBy])

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
      slug: product.slug
    })
  }

  const clearFilters = () => {
    setSelectedCategory("")
    setSelectedMaterial("")
    setSelectedColor("")
    setSelectedStyle("")
    setPriceRange([0, 50000000])
    setSearchQuery("")
  }

  const activeFiltersCount = [
    selectedCategory,
    selectedMaterial,
    selectedColor,
    selectedStyle,
    searchQuery
  ].filter(Boolean).length + (priceRange[0] > 0 || priceRange[1] < 50000000 ? 1 : 0)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Tất Cả Sản Phẩm</h1>
          <p className="text-muted-foreground">
            Tìm thấy {processedProducts.length} sản phẩm
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full lg:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 w-full lg:w-80"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <aside className={`${showFilters ? "block" : "hidden"} lg:block w-64 flex-shrink-0`}>
          <div className="bg-background rounded-lg border p-6 sticky top-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Bộ Lọc</h3>
              <div className="flex gap-2">
                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                    Xóa
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Categories Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Danh Mục</h4>
              <div className="space-y-2">
                {CATEGORIES.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`category-${category.id}`}
                      checked={selectedCategory === category.id}
                      onCheckedChange={(checked) => {
                        setSelectedCategory(checked ? category.id : "")
                      }}
                    />
                    <label
                      htmlFor={`category-${category.id}`}
                      className="text-sm cursor-pointer hover:text-foreground transition"
                    >
                      {category.icon} {category.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Material Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Chất Liệu</h4>
              <div className="space-y-2">
                {PRODUCT_FILTERS.materials.map((material) => (
                  <div key={material.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`material-${material.id}`}
                      checked={selectedMaterial === material.id}
                      onCheckedChange={(checked) => {
                        setSelectedMaterial(checked ? material.id : "")
                      }}
                    />
                    <label
                      htmlFor={`material-${material.id}`}
                      className="text-sm cursor-pointer hover:text-foreground transition"
                    >
                      {material.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Màu Sắc</h4>
              <div className="space-y-2">
                {PRODUCT_FILTERS.colors.map((color) => (
                  <div key={color.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`color-${color.id}`}
                      checked={selectedColor === color.id}
                      onCheckedChange={(checked) => {
                        setSelectedColor(checked ? color.id : "")
                      }}
                    />
                    <label
                      htmlFor={`color-${color.id}`}
                      className="text-sm cursor-pointer hover:text-foreground transition flex items-center gap-2"
                    >
                      <div
                        className="w-4 h-4 rounded border border-border"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Style Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Phong Cách</h4>
              <div className="space-y-2">
                {PRODUCT_FILTERS.styles.map((style) => (
                  <div key={style.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`style-${style.id}`}
                      checked={selectedStyle === style.id}
                      onCheckedChange={(checked) => {
                        setSelectedStyle(checked ? style.id : "")
                      }}
                    />
                    <label
                      htmlFor={`style-${style.id}`}
                      className="text-sm cursor-pointer hover:text-foreground transition"
                    >
                      {style.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Khoảng Giá</h4>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={50000000}
                min={0}
                step={1000000}
                className="mb-2"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatCurrency(priceRange[0])}</span>
                <span>{formatCurrency(priceRange[1])}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4" />
                Bộ Lọc
                {activeFiltersCount > 0 && (
                  <Badge variant="destructive" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>

              <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
                <span>Sắp xếp theo:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name-asc">Tên: A-Z</SelectItem>
                    <SelectItem value="name-desc">Tên: Z-A</SelectItem>
                    <SelectItem value="price-asc">Giá: Thấp đến Cao</SelectItem>
                    <SelectItem value="price-desc">Giá: Cao đến Thấp</SelectItem>
                    <SelectItem value="rating-desc">Đánh giá cao nhất</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Products Grid/List */}
          {processedProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Không tìm thấy sản phẩm nào</h3>
              <p className="text-muted-foreground mb-6">
                Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác
              </p>
              <Button onClick={clearFilters}>
                Xóa Tất Cả Bộ Lọc
              </Button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {processedProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                  <div className="relative">
                    <div className="aspect-[4/3] bg-muted rounded-t-lg flex items-center justify-center overflow-hidden">
                      <div className="text-6xl">
                        {product.category.icon}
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

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-2 mb-3">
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

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {formatCurrency(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatCurrency(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <Button
                      className="w-full"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Thêm vào giỏ hàng
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {processedProducts.map((product) => (
                <Card key={product.id} className="p-6">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-5xl">
                        {product.category.icon}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-xl mb-2">{product.name}</h3>
                          <div className="flex items-center gap-2 mb-3">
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
                              ({product.reviews} đánh giá)
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-3 line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="text-right ml-4">
                          {product.badge && (
                            <Badge variant="destructive" className="mb-2">
                              {product.badge}
                            </Badge>
                          )}
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-2xl font-bold text-primary">
                              {formatCurrency(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                {formatCurrency(product.originalPrice)}
                              </span>
                            )}
                          </div>
                          <Button
                            onClick={() => handleAddToCart(product)}
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Thêm vào giỏ
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}