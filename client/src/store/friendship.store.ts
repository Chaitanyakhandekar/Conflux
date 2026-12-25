import { create } from "zustand";
import type { FriendshipStoreType, FriendshipType } from "../types/friendship.type";


export const useFriendshipStore = create<FriendshipStoreType>()(
    (set) => ({
        requests: [],
        totalRequests: 0,

        setRequests: (reqs: FriendshipType[]) => {
            set({
                requests: reqs
            })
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