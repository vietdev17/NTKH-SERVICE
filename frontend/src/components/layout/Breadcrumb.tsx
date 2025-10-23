"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"

interface BreadcrumbItem {
  name: string
  href: string
}

export default function Breadcrumb() {
  const pathname = usePathname()

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [
      { name: "Trang chủ", href: "/" }
    ]

    if (pathname === "/") return items

    const pathSegments = pathname.split("/").filter(Boolean)
    let currentPath = ""

    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`

      // Convert URL segment to readable name
      let name = segment.replace(/-/g, " ")
      name = name.charAt(0).toUpperCase() + name.slice(1)

      // Handle special cases
      if (segment === "customer") {
        name = "Trang khách hàng"
      } else if (segment === "products") {
        name = "Sản phẩm"
      } else if (segment === "categories") {
        name = "Danh mục"
      } else if (segment === "cart") {
        name = "Giỏ hàng"
      } else if (segment === "checkout") {
        name = "Thanh toán"
      } else if (segment === "wishlist") {
        name = "Yêu thích"
      } else if (segment === "profile") {
        name = "Tài khoản"
      } else if (segment === "orders") {
        name = "Đơn hàng"
      } else if (segment === "phong-khach") {
        name = "Phòng khách"
      } else if (segment === "phong-ngu") {
        name = "Phòng ngủ"
      } else if (segment === "phong-bep") {
        name = "Phòng bếp"
      } else if (segment === "van-phong") {
        name = "Văn phòng"
      }

      // Don't add the last item if it's a dynamic segment (like product ID)
      if (index === pathSegments.length - 1 && /^\d+$/.test(segment)) {
        return
      }

      items.push({
        name,
        href: currentPath
      })
    })

    return items
  }

  const breadcrumbs = generateBreadcrumbs()

  if (breadcrumbs.length <= 1) return null

  return (
    <nav className="bg-muted/50 py-3">
      <div className="container mx-auto px-4">
        <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
          {breadcrumbs.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index === 0 ? (
                <Link
                  href={item.href}
                  className="flex items-center hover:text-foreground transition"
                >
                  <Home className="h-4 w-4" />
                  <span className="ml-1">{item.name}</span>
                </Link>
              ) : (
                <>
                  <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground/60" />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-foreground font-medium">{item.name}</span>
                  ) : (
                    <Link
                      href={item.href}
                      className="hover:text-foreground transition"
                    >
                      {item.name}
                    </Link>
                  )}
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}