import mongoose from "mongoose";
import { IFriendship } from "../../types/friendship.type.ts";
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


export {
    emitFriendRequest
}