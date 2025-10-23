import { Metadata } from "next"
import { Suspense } from "react"
import { SearchParams } from "@/types/common"
import ProductsPage from "@/components/customer/ProductsPage"

export const metadata: Metadata = {
  title: "Tất Cả Sản Phẩm",
  description: "Khám phá bộ sưu tập nội thất cao cấp tại Nội Thất ABC - Sofa, giường, tủ, bàn và nhiều hơn nữa với chất lượng vượt trội và giá cả phải chăng.",
  openGraph: {
    title: "Tất Cả Sản Phẩm | Nội Thất ABC",
    description: "Khám phá bộ sưu tập nội thất cao cấp tại Nội Thất ABC",
    url: "/customer/products",
  },
}

interface PageProps {
  searchParams: Promise<SearchParams>
}

export default async function Products({ searchParams }: PageProps) {
  const params = await searchParams

  return (
    <Suspense fallback={<div>Đang tải...</div>}>
      <ProductsPage searchParams={params} />
    </Suspense>
  )
}