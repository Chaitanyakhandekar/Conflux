import mongoose, { Document, Model } from "mongoose";

export interface IFriends extends Document {
    user1: mongoose.Types.ObjectId,
    user2: mongoose.Types.ObjectId,
}

export interface IFriendsMethods {

}


export interface FriendsModel extends Model<IFriends, {}, IFriendsMethods> { }

