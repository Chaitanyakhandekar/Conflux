import React from 'react'
import RequestItem from './RequestItem'

function RequestsList() {

    const handleAcceptRequest = () => {

    }

    const handleRejectRequest = () => {

    }

    return (

        <div className={`flex-1 overflow-y-auto`}>
            <div className="px-6 py-4">
                <span className="text-[13px] font-semibold text-white">All Conversations — { }</span>
            </div>

            <RequestItem
                requestId="6a3a4b557eeb1290475bc4ba"
                name="Chaitanya Khandekar"
                username="byte_builder"
                initials="CK"
                time="2h ago"
                onAccept={handleAcceptRequest}
                onReject={handleRejectRequest}
            />

        </div>
    )
}


export default RequestsList