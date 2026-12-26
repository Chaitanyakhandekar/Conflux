import axios from "axios";
import { env } from "../config/env.config";

class FriendshipApi {

    baseUrl: string

    constructor() {
        this.baseUrl = env.VITE_ENV === "production" ? env.VITE_SERVER_URL_PRODUCTION : env.VITE_SERVER_URL_LOCAL;
    }

    sendFriendRequest = async (recipientIdentifier: string): Promise<any> => {
        try {
            const response = await axios.post(`${this.baseUrl}/friendships/request`)
        } catch (error) {
            console.log('Send Friend Request :: Error :: ', error);

        }
    }

    getIncomingRequestCount = async (): Promise<number> => {
        try {
            const response = await axios.get(
                `${this.baseUrl}/api/v1/friendships/incoming/count`,
                {
                    withCredentials: true
                }
            )

            // console.log("Requests Count :: API ::  ", response.data.data.requestCount)

            return response.data.data.requestCount;
        } catch (error) {
            return 0;
        }
    }
}

export const friendshipApi = new FriendshipApi();