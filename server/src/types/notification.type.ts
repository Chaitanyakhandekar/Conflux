import mongoose, { Document, Model } from "mongoose";

export interface INotification extends Document {
    userId: mongoose.Types.ObjectId;
    type: string;
    actorId?: mongoose.Types.ObjectId;
    entityId?: mongoose.Types.ObjectId;
    entityType?: string;
    requestId?: mongoose.Types.ObjectId;
    redirectUrl?: string,
    title?: string;
    content?: string;
    isRead: boolean;
    readAt?: Date;
    metaData?: object;
}

export interface INotificationMethods {
    markRead(): Promise<void>;
}

export enum NotificationType {
    FRIEND_REQUEST = "FRIEND_REQUEST",
    FRIEND_REQUEST_ACCEPTED = "FRIEND_REQUEST_ACCEPTED",
    SERVER_INVITATION = "SERVER_INVITATION",
    SERVER_JOINED = "SERVER_JOINED",
    MESSAGE = "MESSAGE",
    MENTION = "MENTION",
    NOTITY = "NOTIFY"
}

export interface NotificationModel extends Model<INotification, {}, INotificationMethods> { }
