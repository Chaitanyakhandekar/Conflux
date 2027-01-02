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
    title?: string;
    content?: string;
    isRead: boolean;
    readAt?: string;
    createdAt: string;
}