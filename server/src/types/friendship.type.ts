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
    recipientIdentifier: string
}

export type FriendRequestWithRequesterType = {
    requesterId: string | mongoose.Types.ObjectId,
    recipientIdentifier: string,
    requester: {
        _id: mongoose.Types.ObjectId | string,
        username: string,
        fullName: string,
        email: string,
        displayName: string,
        avatar: {
            secure_url: string,
            public_id: string
        }
    }
}
export type FriendRequestWithRecipientType = {
    requesterId: string | mongoose.Types.ObjectId,
    recipientIdentifier: string,
    recipient: {
        _id: mongoose.Types.ObjectId | string,
        username: string,
        fullName: string,
        email: string,
        displayName: string,
        avatar: {
            secure_url: string,
            public_id: string
        }
    }
}

export interface FriendshipModel extends Model<IFriendship, {}, IFriendshipMethods> { }

