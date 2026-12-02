import mongoose, { Schema } from "mongoose";
import { FriendshipModel, IFriendship, IFriendshipMethods } from "../types/friendship.type.ts";

const friendshipSchema = new Schema<IFriendship, FriendshipModel, IFriendshipMethods>({
    requesterId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    recipientId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true

    },
    status: {
        type: String,
        enum: ["ACCEPTED", "PENDING", "REJECTED"],
        default: "PENDING"
    }
}, { timestamps: true })

export const Friendship = mongoose.model<IFriendship, FriendshipModel>("Friendship", friendshipSchema);
