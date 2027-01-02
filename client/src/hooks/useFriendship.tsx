import React from 'react'
import { friendshipApi } from '../api/friendship.api'
import { useFriendshipStore } from '../store/friendship.store';
import toast from 'react-hot-toast';

function useFriendship() {

    const { updateReqCount, setRequests, removeRequest, increamentReqCount } = useFriendshipStore()

    const getIncomingRequestCount = async (): Promise<void> => {

        const count = await friendshipApi.getIncomingRequestCount();
        updateReqCount(count)
    }

    const sendFriendRequest = async (recipientIdentifier: string): Promise<void> => {
        const response = await friendshipApi.sendFriendRequest(recipientIdentifier);
        console.log("HOOK Friend Respose :: ", response.data.success);


        if (response.data.success) {
            toast.success(
                "Friend Request Sent."
            )
        }

        else if (response.success) {
            toast.success(
                response.data.message
            )
        }

    }

    const getIncomingFriendRequests = async (): Promise<void> => {
        const response = await friendshipApi.getIncomingRequests();
        if (response.success) {
            setRequests(response.data);
        }
    }

    const acceptFriendRequest = async (requestId: string): Promise<void> => {
        const response = await friendshipApi.acceptFriendRequest(requestId);
        console.log("HOOK REQ ACCEPT :: ", response);


        if (response.success) {
            removeRequest(requestId)

            toast.success(
                "You Have Accepted Friend Request."
            )
        }
    }

    const rejectFriendRequest = async (requestId: string): Promise<void> => {
        const response = await friendshipApi.rejectFriendRequest(requestId);
        console.log("HOOK REQ REJECT :: ", response);


        if (response.success) {
            removeRequest(requestId)
            increamentReqCount(-1)

            toast.success(
                "You Have Rejected Friend Request."
            )
        }
    }

    return {
        getIncomingRequestCount,
        sendFriendRequest,
        getIncomingFriendRequests,
        acceptFriendRequest,
        rejectFriendRequest
    }
}

export default useFriendship