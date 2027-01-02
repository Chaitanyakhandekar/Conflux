import { create } from "zustand";
import type { NotificationStoreType, NotificationType } from "../types/notification.type";

export const useNotificationStore = create<NotificationStoreType>()(
    (set) => ({
        notifications: [],
        notificationsCount: 0,

        incrementNotificationCount: (count: number = 1) => {
            set((prev) => ({
                notificationsCount: prev.notificationsCount + count
            }))
        },

        decrementNotificationCount: (count: number = 1) => {
            set((prev) => ({
                notificationsCount: prev.notificationsCount - count
            }))
        },

        setNotifications: (notifications: NotificationType[] | []) => {
            set({
                notifications: notifications
            })
        },

        addNotification: (notification: NotificationType) => {
            set((prev) => ({
                notifications: [...prev.notifications, notification],
                notificationsCount: prev.notificationsCount + 1
            }))
        },

        removeNotification: (notificationId: string) => {
            set((prev) => ({
                notifications: prev.notifications.filter((noti: NotificationType) => noti._id !== notificationId),
                notificationsCount: prev.notificationsCount - 1
            }))
        },

        setNotificationsCount: (count: number) => {
            set({
                notificationsCount: count
            })
        }

    })
) 