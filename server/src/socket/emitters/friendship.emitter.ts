import mongoose from "mongoose";
import { FriendRequestWithRecipientType, FriendRequestWithRequesterType, IFriendship } from "../../types/friendship.type.ts";
import { getIO } from "../constants/socketInstance.ts";
import { socketEvents } from "../../constants/socketEvents.ts";

/**
 * @description Emits a friend request event to the recipient's personal socket room.
 *
 * @param {string | mongoose.Types.ObjectId} emitTo - Recipient's user ID.
 * @param {IFriendship} friendship - Newly created friend request.
 * @returns {void}
 */

const emitFriendRequest = (emitTo: string | mongoose.Types.ObjectId, friendship: IFriendship): void => {

    const io = getIO();

    io
        .to(emitTo.toString())
        .emit(socketEvents.friendship.REQUEST_RECEIVED, friendship)

}


/**
 * @description Emits a friend request accepted event to the reuester's personal socket room.
 *
 * @param {string | mongoose.Types.ObjectId} emitTo - Requester's user ID.
 * @param {IFriendship} friendship - Accepted Friend Request
 * @returns {void}
 */

const emitFriendRequestAccepted = (emitTo: string, friendship: FriendRequestWithRecipientType): void => {

    const io = getIO();

    io
        .to(emitTo)
        .emit(socketEvents.friendship.REQUEST_ACCEPTED, friendship)
}


export {
    emitFriendRequest,
    emitFriendRequestAccepted
}