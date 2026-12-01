export const presenceKeys = {

    /**
     * @description Function which generates key for user connection
     * @param userId 
     * @returns presence:user:{userId}:connection
     */
    USER_CONNECTIONS: (userId: string): string => {
        return `presence:user:${userId}:connections`;
    }

}