import type { Socket } from "socket.io-client";
import { socketEvents } from "../../constants/socketEvents";
import { useFriendshipStore } from "../../store/friendship.store";
import toast from "react-hot-toast";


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

        useFriendshipStore.getState().increamentReqCount(1);
        console.log('FriendShip Count Incremented');
    })


    socket.on(socketEvents.friendship.REQUEST_ACCEPTED, (friendship: any): void => {
        console.log(`${friendship.recipientId.username} has Accepted your Friend Request ::  `, friendship);
        toast.success(
            `${friendship.recipientId.username} Has Accepted Your Friend Request`
        )

    })

}


export {
    friendshipListner
}