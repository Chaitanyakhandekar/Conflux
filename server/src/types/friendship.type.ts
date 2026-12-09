import mongoose, { Document, Model } from "mongoose";

export interface IFriendship extends Document {
    requesterId: mongoose.Types.ObjectId,
    recipientId: mongoose.Types.ObjectId,
    status: "ACCEPTED" | "PENDING" | "REJECTED",
}

export interface IFriendshipMethods {
    getMyFriends(userId: string): Promise<[]>;
}

export type FrindReqType = {
    requesterId: string | mongoose.Types.ObjectId,
    recipientId: string | mongoose.Types.ObjectId
}

export interface FriendshipModel extends Model<IFriendship, {}, IFriendshipMethods> { }

