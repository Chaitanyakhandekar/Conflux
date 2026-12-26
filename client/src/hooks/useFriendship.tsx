import React from 'react'
import { friendshipApi } from '../api/friendship.api'
import { useFriendshipStore } from '../store/friendship.store';
import toast from 'react-hot-toast';

function useFriendship() {

    const { updateReqCount } = useFriendshipStore()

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

    return {
        getIncomingRequestCount,
        sendFriendRequest
    }
}

export default useFriendship