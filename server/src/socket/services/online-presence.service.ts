import { connection } from "mongoose";
import { socketMap } from "../constants/socketMap.ts"

/**
 * Registers a socket connection for a user.
 * Supports multiple connections per user.
 *
 * @param userId - Authenticated user's ID
 * @param socketId - Unique Socket.IO connection ID
 */
export const registerUserConnection = (userId: string, socketId: string): void => {

    let connections = socketMap.get(userId);

    if (!connections) {
        connections = new Set<string>();
        socketMap.set(userId, connections)
    }

    connections.add(socketId)
}


/**
 * Removes a socket connection for a user.
 * Removes the user when no active connections remain.
 *
 * @param userId - Authenticated user's ID
 * @param socketId - Disconnected socket ID
 */
export const removeUserConnection = (userId: string, socketId: string): void => {

    let connections = socketMap.get(userId);

    if (!connections) return;

    let removed = connections.delete(socketId)

    if (removed && connections.size === 0) {
        socketMap.delete(userId)
    }

}