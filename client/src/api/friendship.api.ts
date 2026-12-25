import axios from "axios";
import { env } from "../config/env.config";

class FriendshipApi {

    baseUrl: string

    constructor() {
        this.baseUrl = env.VITE_ENV === "production" ? env.VITE_SERVER_URL_PRODUCTION : env.VITE_SERVER_URL_LOCAL;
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