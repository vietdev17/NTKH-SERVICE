import { StateCreator } from "zustand"
import { Notification } from "@/types"

export interface NotificationSlice {
  // State
  notifications: Notification[]
  unreadCount: number
  soundEnabled: boolean

  // Actions
  addNotification: (notification: Omit<Notification, "_id" | "createdAt">) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  removeNotification: (id: string) => void
  clearAllNotifications: () => void
  toggleSound: () => void
  playNotificationSound: () => void
  resetNotifications: () => void
}

export const createNotificationStore: StateCreator<NotificationSlice> = (set, get) => ({
  notifications: [],
  unreadCount: 0,
  soundEnabled: true,

  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      _id: Date.now().toString(),
      createdAt: new Date(),
    }

    const { notifications, soundEnabled } = get()
    const updatedNotifications = [newNotification, ...notifications]
    const unreadCount = updatedNotifications.filter(n => !n.read).length

    set({
      notifications: updatedNotifications,
      unreadCount,
    })

    // Play sound if enabled
    if (soundEnabled) {
      get().playNotificationSound()
    }
  },

  markAsRead: (id: string) => {
    const { notifications } = get()
    const updatedNotifications = notifications.map(notification =>
      notification._id === id ? { ...notification, read: true } : notification
    )
    const unreadCount = updatedNotifications.filter(n => !n.read).length

    set({
      notifications: updatedNotifications,
      unreadCount,
    })
  },

  markAllAsRead: () => {
    const { notifications } = get()
    const updatedNotifications = notifications.map(notification => ({
      ...notification,
      read: true,
    }))

    set({
      notifications: updatedNotifications,
      unreadCount: 0,
    })
  },

  removeNotification: (id: string) => {
    const { notifications } = get()
    const updatedNotifications = notifications.filter(
      notification => notification._id !== id
    )
    const unreadCount = updatedNotifications.filter(n => !n.read).length

    set({
      notifications: updatedNotifications,
      unreadCount,
    })
  },

  clearAllNotifications: () => {
    set({
      notifications: [],
      unreadCount: 0,
    })
  },

  toggleSound: () => {
    set({ soundEnabled: !get().soundEnabled })
  },

  playNotificationSound: () => {
    if (typeof window !== "undefined") {
      const audio = document.getElementById("notification-sound") as HTMLAudioElement
      if (audio) {
        audio.play().catch(() => {
          // Ignore errors from autoplay policies
        })
      }
    }
  },

  resetNotifications: () => {
    set({
      notifications: [],
      unreadCount: 0,
      soundEnabled: true,
    })
  },
})