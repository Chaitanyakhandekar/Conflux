import axios from "axios";
import { env } from "../config/env.config";
import type { FriendRequestWithRequesterType } from "../types/friendship.type";

class FriendshipApi {

    baseUrl: string

    constructor() {
        this.baseUrl = `${env.VITE_ENV === "production" ? env.VITE_SERVER_URL_PRODUCTION : env.VITE_SERVER_URL_LOCAL}/api/v1`;
    }

    /**
     * @description Api function for sending friend request
     * @param recipientIdentifier 
     * @method POST
     * @returns 
     */
    sendFriendRequest = async (recipientIdentifier: string): Promise<any> => {
        try {
            const response = await axios.post(
                `${this.baseUrl}/friendships/request`,
                { recipientIdentifier },
                {
                    withCredentials: true
                }
            )

            console.log('Friend Request :: Response :: ', response.data);

            return {
                success: true,
                data: response.data
            }

        } catch (error) {
            console.log('Send Friend Request :: Error :: ', error);
            return {
                success: false,
                error
            }

        }
    }


    /**
     * @description Api function for fetching Incoming requests count
     * @method GET
     * @returns reuests count (number) 
     */
    getIncomingRequestCount = async (): Promise<number> => {
        try {
            const response = await axios.get(
                `${this.baseUrl}/friendships/incoming/count`,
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


    /**
     * @description Api function for fetching incoming friend requests to user
     * @method GET
     * @returns array of requests (FriendRequestWithRequesterTypw)
     */
    getIncomingRequests = async (): Promise<{ success: boolean, data: FriendRequestWithRequesterType[] | [], error?: any }> => {
        try {
            const response = await axios.get(
                `${this.baseUrl}/friendships/incoming`,
                {
                    withCredentials: true
                }
            )

            console.log('Get Incoming Requests :: Response :: ', response.data);


            return {
                success: true,
                data: response.data.data
            }
        } catch (error) {
            console.log('Get Incoming Requests :: Error :: ', error);
            return {
                success: false,
                data: [],
                error
            }
        }
    }

    acceptFriendRequest = async (requestId: string): Promise<any> => {
        try {
            const response = await axios.post(
                `${this.baseUrl}/friendships/accept`,
                { requestId },
                {
                    withCredentials: true
                }
            )

            console.log('Accept Friend Request :: Response :: ', response.data);


            return {
                success: true,
                data: response.data.data
            }
        } catch (error) {
            console.log('Accept Friend Request :: Error :: ', error);
            return {
                success: false,
                data: [],
                error
            }
        }
    }


    rejectFriendRequest = async (requestId: string): Promise<any> => {
        try {
            const response = await axios.post(
                `${this.baseUrl}/friendships/reject`,
                { requestId },
                {
                    withCredentials: true
                }
            )

            console.log('Reject Friend Request :: Response :: ', response.data);


            return {
                success: true,
                data: response.data.data
            }
        } catch (error) {
            console.log('Reject Friend Request :: Error :: ', error);
            return {
                success: false,
                data: [],
                error
            }
        }
    }
}

export const friendshipApi = new FriendshipApi();