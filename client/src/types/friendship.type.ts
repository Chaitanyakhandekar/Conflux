type FriendshipStatus = "PENDING" | "ACCEPTED" | "REJECTED";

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
    requests: FriendshipType[],
    totalRequests: number

    setRequests: (requests: FriendshipType[]) => void
    updateReqCount: (count: number) => void
    increamentReqCount: (count: number) => void

}

export type {
    FriendshipStatus,
    FriendshipStoreType,
    FriendshipType
}