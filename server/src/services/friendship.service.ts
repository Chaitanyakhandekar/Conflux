import { ERROR_CODES } from "../constants/error-codes.ts";
import { Friendship } from "../models/friendship.model.ts";
import { User } from "../models/user.model.ts";
import { ApiError } from "../types/error.type";
import { FrindReqType, IFriendship } from "../types/friendship.type.ts";

const createFriendRequestService = async (requestData: FrindReqType): Promise<IFriendship> => {

    const { requesterId, recipientId } = requestData;

    const requestExists = await Friendship.exists({
        $or: [
            { requesterId, recipientId },
            {
                requesterId: recipientId,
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

    const isRecipientExists = await User.exists({ _id: recipientId })

    if (!isRecipientExists) {
        throw new ApiError(
            404,
            "Recipient With this ID not found.",
            ERROR_CODES.NOT_FOUND
        )
    }

    const newRequest = await Friendship.create(requestData);

    if (!newRequest) {
        throw new ApiError(
            500,
            "Error While Sending Friend Request.",
            ERROR_CODES.CREATE_FAILED
        )
    }

    return newRequest;

}

export {
    createFriendRequestService
}