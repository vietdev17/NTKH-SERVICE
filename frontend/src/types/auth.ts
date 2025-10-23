import { User } from "./common"

// Login credentials
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

// Register data
export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  confirmPassword: string
}

// Auth response
export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// Refresh token response
export interface RefreshTokenResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// Password reset request
export interface PasswordResetRequest {
  email: string
}

// Password reset confirmation
export interface PasswordResetConfirmation {
  token: string
  password: string
  confirmPassword: string
}

// Change password
export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

// Update profile
export interface UpdateProfileData {
  name?: string
  phone?: string
  avatar?: string
  preferences?: {
    language?: string
    theme?: "light" | "dark"
    notifications?: boolean
  }
}