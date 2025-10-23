import { Metadata } from "next"
import CustomerHomePage from "@/components/customer/CustomerHomePage"

export const metadata: Metadata = {
  title: "Trang chủ",
  description: "Khám phá bộ sưu tập nội thất cao cấp tại Nội Thất ABC",
}

export default function CustomerHome() {
  return <CustomerHomePage />
}