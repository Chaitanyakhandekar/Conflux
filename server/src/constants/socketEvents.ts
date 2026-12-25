import { Friendship } from "../models/friendship.model";

export const socketEvents = {
    connection: {
        CONNECT: "connect",
        DISCONNECT: "disconnect",
        CONNECT_ERROR: "connect_error",
    },

    server: {
        INVITE: "server:invitation",
        JOINED: "server:joined",
        UPDATED: "server:updated",
        DELETED: "server:deleted",
    },

    channel: {
        CREATED: "channel:created",
        UPDATED: "channel:updated",
        DELETED: "channel:deleted",
        JOINED: "channel:joined",
        LEFT: "channel:left"
    },

    message: {
        NEW: "message:new",
        UPDATED: "message:updated",
        DELETED: "message:deleted",
        TYPING: "message:typing",
    },

    member: {
        JOINED: "member:joined",
        LEFT: "member:left",
        UPDATED: "member:updated",
    },

    notification: {
        NEW: "notification:new",
    },

    user: {
        JOINED: "user:joined",
        LEFT: "user:left"
    },

    friendship: {
        REQUEST_RECEIVED: "friendship:request:received",
        REQUEST_SENT: "friendship:request:sent",
        REQUEST_ACCEPTED: "friendship:request:accepted",
        REQUEST_REJECTED: "friendship:request:rejected",
        REQUEST_CANCELLED: "friendship:request:cancelled",
        FRIEND_REMOVED: "friendship:removed",
    }
} as const;