import React from 'react'
import { friendshipApi } from '../api/friendship.api'
import { useFriendshipStore } from '../store/friendship.store';

function useFriendship() {

    const { updateReqCount } = useFriendshipStore()

    const getIncomingRequestCount = async (): Promise<void> => {

        const count = await friendshipApi.getIncomingRequestCount();
        updateReqCount(count)
    }

    return {
        getIncomingRequestCount
    }
}

export default useFriendship