import mongoose from "mongoose"
import { FrindReqType } from "../types/friendship.type.ts"
import { ApiError } from "../types/error.type.ts"
import { ERROR_CODES } from "../constants/error-codes.ts"


const sendFriendRequestValidator = async (requestData: FrindReqType): Promise<void> => {

    const { requesterId, recipientId } = requestData;

    if (!requesterId || requesterId && requesterId.toString().trim() === "") {
        throw new ApiError(
            400,
            "RequesterId Missing.",
            ERROR_CODES.REQUIRED_FIELDS_MISSING
        )
    }

    if (!recipientId || recipientId && recipientId.toString().toString() === "") {
        throw new ApiError(
            400,
            "RecipientId Missing",
            ERROR_CODES.REQUIRED_FIELDS_MISSING
        )
    }

    if (!mongoose.isObjectIdOrHexString(requesterId)) {
        throw new ApiError(400, "Invalid Requester ID.", ERROR_CODES.BAD_REQUEST)
    }
    if (!mongoose.isObjectIdOrHexString(recipientId)) {
        throw new ApiError(400, "Invalid Recipient ID.", ERROR_CODES.BAD_REQUEST)
    }

    if (recipientId.toString().toLocaleLowerCase() === requesterId.toString().toLocaleLowerCase()) {
        throw new ApiError(
            400,
            "You cannot send friend request to yourself.",
            ERROR_CODES.BAD_REQUEST
        )
    }
}

export {
    sendFriendRequestValidator
}