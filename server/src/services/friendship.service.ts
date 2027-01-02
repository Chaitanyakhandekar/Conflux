import mongoose, { ObjectId } from "mongoose";
import { ERROR_CODES } from "../constants/error-codes.ts";
import { Friendship } from "../models/friendship.model.ts";
import { User } from "../models/user.model.ts";
import { ApiError } from "../types/error.type";
import { FriendRequestWithRecipientType, FriendRequestWithRequesterType, FrindReqType, IFriendship } from "../types/friendship.type.ts";
import { Friends } from "../models/friends.model.ts";
import { log } from "node:console";


/**
 * @description Resolves the recipient by email or username,
 * prevents self-requests and duplicate friendships, and creates a friend request.
 *
 * @param {FrindReqType} requestData - Friend request details.
 * @returns {Promise<IFriendship>} Newly created friend request.
 * @throws {ApiError} If the recipient is not found, a self-request
 * is attempted, or a friendship already exists.
 */

const createFriendRequestService = async (requestData: FrindReqType): Promise<IFriendship> => {

    const { requesterId, recipientIdentifier } = requestData;

    const recipient = await User.exists({
        $or: [
            { email: recipientIdentifier },
            { username: recipientIdentifier }
        ]
    })

    if (!recipient) {
        throw new ApiError(
            404,
            "Recipient With this ID not found.",
            ERROR_CODES.NOT_FOUND
        )
    }

    if (requesterId.toString().toLowerCase() === recipient._id.toString().toLowerCase()) {
        throw new ApiError(
            400,
            "You cannot send friend request to yourself.",
            ERROR_CODES.BAD_REQUEST
        )
    }


    const requestExists = await Friendship.exists({
        $or: [
            { requesterId, recipientId: recipient._id },
            {
                requesterId: recipient._id,
                recipientId: requesterId
            }
        ]
    });

    if (requestExists) {
        throw new ApiError(
            400,
            "Friend Request Already Sent.",
            ERROR_CODES.ALREADY_EXISTS
        )
    }


    const newRequest = await Friendship.create({
        requesterId,
        recipientId: recipient._id
    });

    if (!newRequest) {
        throw new ApiError(
            500,
            "Error While Sending Friend Request.",
            ERROR_CODES.CREATE_FAILED
        )
    }

    return newRequest;

}


/**
 * @description Service to Return Incoming Requests Count
 * @param userId 
 * @returns 
 */
const getIncomingFriendRequestCountService = async (userId: string): Promise<number> => {

    return await Friendship.countDocuments({
        recipientId: userId,
        status: "PENDING"
    });
}


/**
 * @description Service to get user's Friend Requests 
 * @param userId 
 * @returns 
 */
const getIncomingFriendRequestsService = async (userId: string): Promise<FriendRequestWithRequesterType[] | []> => {
    const requests = await Friendship.aggregate([
        {
            $match: {
                recipientId: new mongoose.Types.ObjectId(userId),
                status: "PENDING"
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "requesterId",
                foreignField: "_id",
                as: "requester",

                pipeline: [

                    {
                        $project: {
                            username: 1,
                            fullName: 1,
                            email: 1,
                            displayName: 1,
                            avatar: 1
                        }
                    },

                ]
            }
        },
        {
            $unwind: "$requester"
        }
    ])

    return !requests.length ? [] : requests;
}

/**
 * @description Service for accepting friend request
 * @param requestId 
 */
const acceptFriendRequestService = async (requestId: string, recipientId: string): Promise<FriendRequestWithRecipientType | null> => {

    const session = await mongoose.startSession();
    let request = null
    let friends

    try {

        await session.withTransaction(async () => {

            request = await Friendship.findOneAndUpdate(          // First Operation of Transaction - Find and Update Request as Accepted
                {
                    _id: requestId,
                    recipientId: recipientId,
                    status: "PENDING"
                },
                {
                    $set: {
                        status: "ACCEPTED"
                    }
                },
                {
                    returnDocument: "after",
                    session
                }
            ).populate({
                path: "recipientId",
                select: "username fullName email displayName avatar",
                options: { session }
            })

            console.log('Request :: ', request);




            if (!request) {

                throw new ApiError(404, "Request Might Already Resolved.", ERROR_CODES.NOT_FOUND);
            }

            const [user1, user2] = [                // Normalizing User IDS
                request?.requesterId.toString(),
                request?.recipientId?._id.toString()
            ].sort();

            friends = await Friends.create(       // Second Transaction - Create Friends 
                [
                    {
                        user1,
                        user2
                    }
                ],
                { session }
            )

            return request;

        });
    }
    finally {
        await session.endSession()
    }

    return request;
}


/**
 * @description Service for rejecting friend request
 * @param requestId 
 * @returns Boolean
 */
const rejectFriendRequestService = async (requestId: string, recipientId: string): Promise<boolean> => {

    const request = await Friendship.deleteOne({
        _id: requestId,
        recipientId,
        status: "PENDING"
    })

    return true;



}


export {
    createFriendRequestService,
    getIncomingFriendRequestCountService,
    getIncomingFriendRequestsService,
    acceptFriendRequestService,
    rejectFriendRequestService
}