import { socket } from "./constants/socketInstance.ts"
import { connectionListner } from "./listners/connection.listner.ts";
import { friendshipListner } from "./listners/friendship.listner.ts";
import { registerManagerListeners } from "./listners/manager.listner.ts";


export const initializeSocketListeners = () => {

    connectionListner(socket) // listener to listen to connection events

    friendshipListner(socket)  // listner to listen to friendship events

    registerManagerListeners(socket)    // listner to listen to socket manager events


}