import { Metadata } from "next"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Breadcrumb from "@/components/layout/Breadcrumb"

export const metadata: Metadata = {
  title: {
    template: "%s | Nội Thất ABC",
    default: "Nội Thất ABC - Cửa hàng nội thất cao cấp",
  },
  description: "Khám phá bộ sưu tập nội thất cao cấp tại Nội Thất ABC - Chất lượng vượt trội, thiết kế tinh tế",
  keywords: [
    "nội thất",
    "đồ nội thất",
    "bàn ghế",
    "tủ quần áo",
    "giường ngủ",
    "sofa",
    "nội thất gia đình",
    "nội thất văn phòng",
    "nội thất cao cấp",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Breadcrumb />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}