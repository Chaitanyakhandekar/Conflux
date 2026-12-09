import { socketEvents } from "../constants/socketEvents.ts"
import { socket } from "./constants/socketInstance.ts"

export const initializeSocketListeners = () => {

    socket.on(socketEvents.connection.CONNECT, () => {
        console.log(`Socket ${socket.id} Connected to Socket Server.`);
        socket.emit(`${socketEvents.user.JOINED}`, {})
    })

    socket.io.on('reconnect_attempt', (attempt: number) => {
        console.log('Socket Attepmts for ', attempt, ' time for Reconnection.');

    })

}