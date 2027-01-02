
export interface NotificationType {
    _id: string;
    userId: string;
    type: string;
    actorId?: {
        _id: string;
        username: string;
        fullName?: string;
        avatar?: {
            secure_url?: string;
        };
    };
    entityId?: string;
    entityType?: string;
    redirectUrl?: string;
    title?: string;
    content?: string;
    isRead: boolean;
    readAt?: string;
    createdAt: string;
}

export type NotificationStoreType = {

    notifications: NotificationType[] | [],
    notificationsCount: number

    setNotifications: (notifications: NotificationType[] | []) => void
    addNotification: (notification: NotificationType) => void
    removeNotification: (notificationId: string) => void
    setNotificationsCount: (count: number) => void
    incrementNotificationCount: (count: number) => void
    decrementNotificationCount: (count: number) => void

}