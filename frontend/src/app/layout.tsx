import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Toaster } from "sonner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Nội Thất ABC - Cửa hàng nội thất cao cấp",
    template: "%s | Nội Thất ABC"
  },
  description: "Cửa hàng nội thất cao cấp chuyên cung cấp các sản phẩm nội thất chất lượng cao cho gia đình và văn phòng",
  keywords: [
    "nội thất",
    "đồ nội thất",
    "bàn ghế",
    "tủ quần áo",
    "giường ngủ",
    "sofa",
    "nội thất gia đình",
    "nội thất văn phòng",
    "nội thất cao cấp"
  ],
  authors: [{ name: "Nội Thất ABC" }],
  creator: "Nội Thất ABC",
  publisher: "Nội Thất ABC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: "Nội Thất ABC",
    title: "Nội Thất ABC - Cửa hàng nội thất cao cấp",
    description: "Cửa hàng nội thất cao cấp chuyên cung cấp các sản phẩm nội thất chất lượng cao cho gia đình và văn phòng",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nội Thất ABC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nội Thất ABC - Cửa hàng nội thất cao cấp",
    description: "Cửa hàng nội thất cao cấp chuyên cung cấp các sản phẩm nội thất chất lượng cao cho gia đình và văn phòng",
    images: ["/images/og-image.jpg"],
  },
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
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://drive.google.com" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FurnitureStore",
              name: "Nội Thất ABC",
              description: "Cửa hàng nội thất cao cấp chuyên cung cấp các sản phẩm nội thất chất lượng cao",
              url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
              telephone: "+84-123-456-789",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Nguyễn Văn Linh",
                addressLocality: "Quận 7",
                addressRegion: "TP. Hồ Chí Minh",
                postalCode: "700000",
                addressCountry: "VN",
              },
              openingHours: "Mo-Sa 08:00-21:00",
              sameAs: [
                "https://www.facebook.com/noithatabc",
                "https://www.instagram.com/noithatabc",
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            expand={true}
            richColors
            closeButton
            toastOptions={{
              style: {
                background: "hsl(var(--background))",
                color: "hsl(var(--foreground))",
                border: "1px solid hsl(var(--border))",
              },
              classNames: {
                success: "border-green-500",
                error: "border-red-500",
                warning: "border-yellow-500",
                info: "border-blue-500",
              },
            }}
          />
        </Providers>

        {/* Audio for notifications */}
        <audio id="notification-sound" preload="auto">
          <source src="/sounds/notification.mp3" type="audio/mpeg" />
          <source src="/sounds/notification.wav" type="audio/wav" />
        </audio>
      </body>
    </html>
  )
}