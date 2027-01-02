import { create } from "zustand";
import type { FriendRequestWithRequesterType, FriendshipStoreType, FriendshipType } from "../types/friendship.type";


export const useFriendshipStore = create<FriendshipStoreType>()(
    (set) => ({
        requests: [],
        totalRequests: 0,

        setRequests: (reqs: FriendRequestWithRequesterType[]) => {
            set({
                requests: reqs
            })
        },

        removeRequest: (requestId: string) => {
            set((prev) => ({
                requests: prev.requests.filter((req) => req._id !== requestId)
            }))
        },

        updateReqCount: (count: number) => {
            set({
                totalRequests: count
            })
        },

        increamentReqCount: (count: number) => {
            set((prev) => ({
                totalRequests: prev.totalRequests + count
            }))
        }
    })
)