"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Clock,
  Truck,
  Shield,
  RefreshCw
} from "lucide-react"
import { SHOP_INFO, CATEGORIES } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="bg-wood-900 text-white">
      {/* Services Banner */}
      <div className="bg-wood-800 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <div className="bg-wood-700 p-3 rounded-full">
                <Truck className="h-6 w-6 text-wood-200" />
              </div>
              <div>
                <h3 className="font-semibold">Giao Hàng Miễn Phí</h3>
                <p className="text-sm text-wood-300">Đơn hàng từ {SHOP_INFO.services.freeShipping}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-wood-700 p-3 rounded-full">
                <Shield className="h-6 w-6 text-wood-200" />
              </div>
              <div>
                <h3 className="font-semibold">Bảo Hành {SHOP_INFO.services.warranty}</h3>
                <p className="text-sm text-wood-300">Chất lượng đảm bảo</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-wood-700 p-3 rounded-full">
                <RefreshCw className="h-6 w-6 text-wood-200" />
              </div>
              <div>
                <h3 className="font-semibold">Đổi Trả {SHOP_INFO.services.returnDays} Ngày</h3>
                <p className="text-sm text-wood-300">Nếu không hài lòng</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-wood-700 p-3 rounded-full">
                <Phone className="h-6 w-6 text-wood-200" />
              </div>
              <div>
                <h3 className="font-semibold">Hỗ Trợ {SHOP_INFO.services.support}</h3>
                <p className="text-sm text-wood-300">Hotline: {SHOP_INFO.hotline}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-wood-100">{SHOP_INFO.name}</h3>
              <p className="text-wood-300 leading-relaxed">
                {SHOP_INFO.seo.description}
              </p>
              <div className="flex space-x-3">
                <a
                  href={SHOP_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-wood-700 hover:bg-wood-600 p-2 rounded-full transition"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href={SHOP_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-wood-700 hover:bg-wood-600 p-2 rounded-full transition"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href={SHOP_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-wood-700 hover:bg-wood-600 p-2 rounded-full transition"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href={SHOP_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-wood-700 hover:bg-wood-600 p-2 rounded-full transition"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Products Categories */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-wood-100">Danh Mục Sản Phẩm</h4>
              <ul className="space-y-3">
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link href={`/categories/${category.id}`} className="text-wood-300 hover:text-white transition">
                      {category.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/products" className="text-wood-300 hover:text-white transition">
                    Tất Cả Sản Phẩm
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-wood-100">Dịch Vụ Khách Hàng</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-wood-300 hover:text-white transition">
                    Về Chúng Tôi
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-policy" className="text-wood-300 hover:text-white transition">
                    Chính Sách Giao Hàng
                  </Link>
                </li>
                <li>
                  <Link href="/return-policy" className="text-wood-300 hover:text-white transition">
                    Chính Sách Đổi Trả
                  </Link>
                </li>
                <li>
                  <Link href="/warranty" className="text-wood-300 hover:text-white transition">
                    Bảo Hành & Bảo Trì
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-wood-300 hover:text-white transition">
                    Câu Hỏi Thường Gặp
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-wood-300 hover:text-white transition">
                    Liên Hệ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter & Contact */}
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-wood-100">Đăng Ký Nhận Tin</h4>
                <p className="text-wood-300 mb-4">
                  Nhận thông tin khuyến mãi và sản phẩm mới nhất
                </p>
                <form className="space-y-2">
                  <Input
                    type="email"
                    placeholder="Email của bạn"
                    className="bg-wood-800 border-wood-700 text-white placeholder:text-wood-400"
                  />
                  <Button className="w-full bg-wood-600 hover:bg-wood-500 text-white">
                    Đăng Ký
                  </Button>
                </form>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4 text-wood-100">Liên Hệ</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-wood-300">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {SHOP_INFO.address.full}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-wood-300">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{SHOP_INFO.hotline}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-wood-300">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{SHOP_INFO.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-wood-300">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">
                      {SHOP_INFO.workingHours.weekdays}<br />
                      {SHOP_INFO.workingHours.weekend}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-wood-950 border-t border-wood-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-wood-400 text-sm">
              © {new Date().getFullYear()} {SHOP_INFO.name}. Tất cả quyền được bảo lưu.
            </div>
            <div className="flex flex-wrap items-center space-x-6 text-sm">
              <Link href="/privacy" className="text-wood-400 hover:text-white transition">
                Chính Sách Bảo Mật
              </Link>
              <Link href="/terms" className="text-wood-400 hover:text-white transition">
                Điều Khoản Sử Dụng
              </Link>
              <Link href="/sitemap" className="text-wood-400 hover:text-white transition">
                Sitemap
              </Link>
            </div>
            <div className="text-wood-400 text-sm">
              Thi kế kế bởi <span className="text-wood-200">{SHOP_INFO.shortName} Agency</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}