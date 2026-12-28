import React from 'react'
import { friendshipApi } from '../api/friendship.api'
import { useFriendshipStore } from '../store/friendship.store';
import toast from 'react-hot-toast';

function useFriendship() {

    const { updateReqCount, setRequests } = useFriendshipStore()

    const getIncomingRequestCount = async (): Promise<void> => {

        const count = await friendshipApi.getIncomingRequestCount();
        updateReqCount(count)
    }

    const sendFriendRequest = async (recipientIdentifier: string): Promise<void> => {
        const response = await friendshipApi.sendFriendRequest(recipientIdentifier);

        if (response.success) {
            toast.success(
                "Friend Request Sent."
            )
        }

    }

    const getIncomingFriendRequests = async (): Promise<void> => {
        const response = await friendshipApi.getIncomingRequests();
        if (response.success) {
            setRequests(response.data);
        }
    }

    return {
        getIncomingRequestCount,
        sendFriendRequest,
        getIncomingFriendRequests
    }
}

export default useFriendship