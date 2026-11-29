import { socketMap } from "../constants/socketMap.ts"

/**
 * @description service to register user connections in socket map
 * @param userId 
 * @param socketId 
 */
export const registerUserConnection = (userId: string, socketId: string): void => {
    if (!socketMap.get(userId)) {
        socketMap.set(userId, new Set());
    }

    socketMap.get(userId)!.add(socketId)
}
