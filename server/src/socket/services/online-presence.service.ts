import { redisClient as cachedSocketMap } from "../../config/redis.config.ts"
import { presenceKeys } from "../constants/presence-keys.ts";


// TODO: If a backend instance crashes without removing its socket IDs from Redis, this function could incorrectly return true. You will need heartbeat-based stale connection cleanup to address that later.




/**
 * Registers a socket connection for a user.
 * Supports multiple connections per user.
 *
 * @param userId - Authenticated user's ID
 * @param socketId - Unique Socket.IO connection ID
 */
export const registerUserConnection = async (userId: string, socketId: string): Promise<boolean> => {

    const key = presenceKeys.USER_CONNECTIONS(userId.toString());
    const result = await cachedSocketMap
        .multi()
        .sadd(key, socketId)
        .scard(key)
        .exec();

    if (result && result[0][1] === 1 && result[1][1] === 1) {
        // TODO: Broadcast online event

        return true;
    }

    return false;
}


/**
 * Removes a socket connection for a user.
 * Removes the user when no active connections remain.
 *
 * @param userId - Authenticated user's ID
 * @param socketId - Disconnected socket ID
 */
export const removeUserConnection = async (userId: string, socketId: string): Promise<boolean> => {

    const key = presenceKeys.USER_CONNECTIONS(userId.toString());
    const result = await cachedSocketMap
        .multi()
        .srem(key, socketId)
        .scard(key)
        .exec();

    if (result && result[0][1] === 1 && result[1][1] === 0) {
        // TODO: Broadcast Offline Event

        return true;
    }

    return false;

}


/**
 * Checks whether a user has any registered socket connections.
 *
 * @param userId - Authenticated user's ID
 * @returns True if at least one connection exists, otherwise false.
 */
export const isUserOnline = async (userId: string): Promise<boolean> => {

    const key = presenceKeys.USER_CONNECTIONS(userId.toString());
    const userConnections = await cachedSocketMap.scard(key);

    return userConnections > 0;
}