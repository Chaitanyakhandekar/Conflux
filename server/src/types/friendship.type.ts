import mongoose, { Document, Model } from "mongoose";

export interface IFriendship extends Document {
    requesterId: mongoose.Types.ObjectId,
    recipientId: mongoose.Types.ObjectId,
    status: "ACCEPTED" | "PENDING" | "REJECTED",
}

export interface IFriendshipMethods {
    getMyFriends(userId: string): Promise<[]>;
}

export interface FriendshipModel extends Model<IFriendship, {}, IFriendshipMethods> { }

