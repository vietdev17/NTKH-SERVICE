import { redirect } from "next/navigation"

export default function Home() {
  // Redirect to customer home page
  redirect("/customer")
}