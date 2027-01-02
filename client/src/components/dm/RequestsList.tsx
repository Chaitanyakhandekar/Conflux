import React from 'react'
import RequestItem from './RequestItem'
import { useFriendshipStore } from '../../store/friendship.store'
import useFriendship from '../../hooks/useFriendship';

function RequestsList() {

    const { requests } = useFriendshipStore();
    const { acceptFriendRequest,rejectFriendRequest } = useFriendship();

    const handleAcceptRequest = async (requestId: string) => {
        await acceptFriendRequest(requestId)
    }

    const handleRejectRequest = async (requestId: string) => {
        await rejectFriendRequest(requestId)
    }

    return (

        <div className={`flex-1 overflow-y-auto`}>
            <div className="px-6 py-4">
                <span className="text-[13px] font-semibold text-white">All Conversations — { }</span>
            </div>

            {
                requests.map((req) => (
                    <RequestItem
                        requestId={req._id}
                        name={req.requester.username}
                        username={req.requester.username}
                        initials="CH"
                        time="2h ago"
                        onAccept={handleAcceptRequest}
                        onReject={handleRejectRequest}
                    />
                ))
            }

        </div>
    )
}


export default RequestsList