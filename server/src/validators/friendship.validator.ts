import mongoose from "mongoose"
import { FrindReqType } from "../types/friendship.type.ts"
import { ApiError } from "../types/error.type.ts"
import { ERROR_CODES } from "../constants/error-codes.ts"


const sendFriendRequestValidator = (requestData: FrindReqType): void => {

    const { requesterId, recipientIdentifier } = requestData;

    if (!requesterId || requesterId && requesterId.toString().trim() === "") {
        throw new ApiError(
            400,
            "RequesterId Missing.",
            ERROR_CODES.REQUIRED_FIELDS_MISSING
        )
    }

    if (!recipientIdentifier || recipientIdentifier && recipientIdentifier.toString().toString() === "") {
        throw new ApiError(
            400,
            "RecipientId Missing",
            ERROR_CODES.REQUIRED_FIELDS_MISSING
        )
    }

    if (!mongoose.isObjectIdOrHexString(requesterId)) {
        throw new ApiError(400, "Invalid Requester ID.", ERROR_CODES.BAD_REQUEST)
    }

}

export {
    sendFriendRequestValidator
}