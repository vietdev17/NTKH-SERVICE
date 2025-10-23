import { Metadata } from "next"
import { Suspense } from "react"
import ProductDetailPage from "@/components/customer/ProductDetailPage"

export const metadata: Metadata = {
  title: "Chi Tiết Sản Phẩm",
  description: "Xem chi tiết sản phẩm nội thất cao cấp tại Nội Thất Khánh Huyền",
  openGraph: {
    title: "Chi Tiết Sản Phẩm | Nội Thất Khánh Huyền",
    description: "Xem chi tiết sản phẩm nội thất cao cấp tại Nội Thất Khánh Huyền",
    url: "/customer/products",
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductDetail({ params }: PageProps) {
  const { slug } = await params

  return (
    <Suspense fallback={<div>Đang tải...</div>}>
      <ProductDetailPageSimple slug={slug} />
    </Suspense>
  )
}