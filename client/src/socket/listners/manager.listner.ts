import type { Socket } from "socket.io-client";

/**
 * @description Registers Socket.IO Manager lifecycle
 * and reconnection event listeners.
 *
 * @param {Socket} socket - Socket.IO client instance.
 */
const registerManagerListeners = (socket: Socket): void => {

    socket.io.on('reconnect_attempt', (attempt: number) => {
        console.log('Socket Attepmts for ', attempt, ' time for Reconnection.');

    })

};

export { registerManagerListeners };