type FriendshipStatus = "PENDING" | "ACCEPTED" | "REJECTED";

type FriendRequestWithRequesterType = {
    _id: string,
    requesterId: string,
    recipientIdentifier: string,
    createdAt: string,
    updatedAt: string,
    requester: {
        _id: string,
        username: string,
        fullName: string,
        email: string,
        displayName: string,
        avatar: {
            secure_url: string,
            public_id: string
        }
    }
}

type FriendshipType = {
    _id: string;
    requesterId: string;
    recipientId: string;
    status: FriendshipStatus;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}


type FriendshipStoreType = {
    requests: FriendRequestWithRequesterType[],
    totalRequests: number

    setRequests: (requests: FriendRequestWithRequesterType[]) => void
    removeRequest: (requestId: string) => void
    updateReqCount: (count: number) => void
    increamentReqCount: (count: number) => void

}

type FriendReqType = {
    requesterId: string,
    recipientIdentifier: string
}




export type {
    FriendshipStatus,
    FriendshipStoreType,
    FriendshipType,
    FriendReqType,
    FriendRequestWithRequesterType
}