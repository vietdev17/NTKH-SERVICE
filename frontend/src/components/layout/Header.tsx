"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingCart,
  Search,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin
} from "lucide-react"
import { useCartStore } from "@/store/cartStoreSimple"
import { cn } from "@/lib/utils"
import { SHOP_INFO, CATEGORIES } from "@/lib/constants"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  const { items } = useCartStore()
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  // Categories cho dropdown menu
  const categories = CATEGORIES

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-wood-700 text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                <span>Hotline: {SHOP_INFO.hotline}</span>
              </div>
              <div className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                <span>{SHOP_INFO.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                <span className="hidden sm:inline">
                  {SHOP_INFO.address.street}, {SHOP_INFO.address.district}, {SHOP_INFO.address.city}
                </span>
              </div>
              <Link href="/showroom" className="hover:text-wood-200 transition">
                Showroom
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={cn(
        "sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b transition-all duration-200",
        isScrolled && "shadow-md"
      )}>
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-wood-600">
                {SHOP_INFO.name}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {/* Categories Dropdown */}
              <div className="group relative">
                <button className="flex items-center space-x-1 text-foreground hover:text-wood-600 transition font-medium">
                  <span>Danh Mục</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-screen max-w-md bg-white shadow-xl rounded-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2">
                  <div className="grid grid-cols-2 gap-8 p-6">
                    {categories.map((category) => (
                      <div key={category.name} className="space-y-3">
                        <Link
                          href={category.href}
                          className="font-semibold text-foreground hover:text-wood-600 transition block"
                        >
                          {category.name}
                        </Link>
                        <ul className="space-y-2">
                          {category.subcategories.map((sub) => (
                            <li key={sub}>
                              <Link
                                href={`${category.href}/${sub.toLowerCase().replace(/\s+/g, '-')}`}
                                className="text-sm text-muted-foreground hover:text-wood-600 transition block"
                              >
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="bg-wood-50 px-6 py-3 border-t">
                    <Link
                      href="/categories"
                      className="text-wood-600 font-medium text-sm hover:text-wood-700 transition"
                    >
                      Xem tất cả danh mục →
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/products" className="text-foreground hover:text-wood-600 transition font-medium">
                Sản Phẩm
              </Link>
              <Link href="/promotions" className="text-foreground hover:text-wood-600 transition font-medium">
                Khuyến Mãi
              </Link>
              <Link href="/about" className="text-foreground hover:text-wood-600 transition font-medium">
                Về Chúng Tôi
              </Link>
              <Link href="/contact" className="text-foreground hover:text-wood-600 transition font-medium">
                Liên Hệ
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="w-full relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 w-full"
                />
              </form>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {/* Wishlist */}
              <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="h-5 w-5" />
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                  >
                    0
                  </Badge>
                </Button>
              </Link>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
                    >
                      {totalItems > 99 ? '99+' : totalItems}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User Account */}
              <Link href="/profile">
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </Link>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden py-3 border-t">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 w-full"
                />
              </div>
            </form>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t bg-background">
            <nav className="container mx-auto px-4 py-4 space-y-3">
              <Link
                href="/categories"
                className="block py-2 text-foreground hover:text-wood-600 transition font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Danh Mục Sản Phẩm
              </Link>
              <Link
                href="/products"
                className="block py-2 text-foreground hover:text-wood-600 transition font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Tất Cả Sản Phẩm
              </Link>
              <Link
                href="/promotions"
                className="block py-2 text-foreground hover:text-wood-600 transition font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Khuyến Mãi
              </Link>
              <Link
                href="/about"
                className="block py-2 text-foreground hover:text-wood-600 transition font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Về Chúng Tôi
              </Link>
              <Link
                href="/contact"
                className="block py-2 text-foreground hover:text-wood-600 transition font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Liên Hệ
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}