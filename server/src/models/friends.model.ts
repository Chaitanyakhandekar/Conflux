import mongoose, { Schema } from "mongoose";
import { FriendsModel, IFriends, IFriendsMethods } from "../types/friends.type";

const friendsSchema = new Schema<IFriends, FriendsModel, IFriendsMethods>({
    user1: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    user2: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true })

export const Friends = mongoose.model<IFriends, FriendsModel>("Friends", friendsSchema)