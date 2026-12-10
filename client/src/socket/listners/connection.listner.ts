import type { Socket } from "socket.io-client";
import { socketEvents } from "../../constants/socketEvents.ts";


/**
 * @description Registers the socket connection listener and emits
 * the user joined event upon successful connection.
 *
 * @param {Socket} socket - Socket.IO client instance.
 * @returns {Promise<void>}
 */

export const connectionListner = async (socket: Socket): Promise<void> => {

    socket.on(socketEvents.connection.CONNECT, () => {
        console.log(`Socket ${socket.id} Connected to Socket Server.`);
        socket.emit(`${socketEvents.user.JOINED}`, {})
    })

}