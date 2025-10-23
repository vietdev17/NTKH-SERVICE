"use client"

import { ReactNode, useEffect } from "react"
import { useAppStore } from "@/store"

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const { setUser, setTokens, isAuthenticated } = useAppStore()

  useEffect(() => {
    // Initialize auth state from localStorage on app load
    if (typeof window !== "undefined") {
      const accessToken = localStorage.getItem("accessToken")
      const refreshToken = localStorage.getItem("refreshToken")
      const userStr = localStorage.getItem("user")

      if (accessToken && refreshToken && userStr) {
        try {
          const user = JSON.parse(userStr)
          setUser(user)
          setTokens(accessToken, refreshToken)
        } catch (error) {
          console.error("Failed to parse user data:", error)
          // Clear invalid data
          localStorage.removeItem("accessToken")
          localStorage.removeItem("refreshToken")
          localStorage.removeItem("user")
        }
      }
    }
  }, [setUser, setTokens])

  return <>{children}</>
}