import type { Socket } from "socket.io-client";
import { socketEvents } from "../../constants/socketEvents.ts";


/**
 * @description Registers client-side friendship event listeners
 * and handles incoming friend request notifications.
 *
 * @param {Socket} socket - Socket.IO client instance.
 * @returns {void}
 */

const friendshipListner = async (socket: Socket): Promise<void> => {

    socket.on(socketEvents.friendship.REQUEST_RECEIVED, (friendship: any): void => {
        console.log('FriendShip Event Recieved', friendship);
    })

}

export {
    friendshipListner
}