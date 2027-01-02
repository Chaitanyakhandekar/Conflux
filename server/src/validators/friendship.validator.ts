import mongoose, { isValidObjectId } from "mongoose"
import { FrindReqType } from "../types/friendship.type.ts"
import { ApiError } from "../types/error.type.ts"
import { ERROR_CODES } from "../constants/error-codes.ts"
import { isUserExists } from "./document-existance-check.validator.ts"
import { IUser } from "../types/user.type.ts"


/**
 * @description Validates required friend request fields
 * and the requester's MongoDB ObjectId.
 *
 * @param {FrindReqType} requestData - Friend request details.
 * @returns {void}
 * @throws {ApiError} If required fields are missing or the requester ID is invalid.
 */

const sendFriendRequestValidator = (requestData: FrindReqType): void => {

    const { requesterId, recipientIdentifier } = requestData;

    if (!requesterId || requesterId && requesterId.toString().trim() === "") {
        throw new ApiError(
            400,
            "RequesterId Missing.",
            ERROR_CODES.REQUIRED_FIELDS_MISSING
        )
    }

    if (!recipientIdentifier || recipientIdentifier && recipientIdentifier.toString().trim() === "") {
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


const getIncomingFriendRequestsValidator = async (userId: string): Promise<IUser | null> => {
    const user = await isUserExists(userId);
    return !user ? null : user;
}

const acceptFriendRequestValidator = (requestId: string, recipientId: string): { requestId: string, recipientId: string } => {

    if (!requestId || (requestId && requestId.trim() === "")) {
        throw new ApiError(400, "Missing Request ID", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }
    if (!isValidObjectId(requestId)) {
        throw new ApiError(400, "Invalid Request ID", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }
    if (!recipientId || (recipientId && recipientId.trim() === "")) {
        throw new ApiError(400, "Missing Recipient ID", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }
    if (!isValidObjectId(recipientId)) {
        throw new ApiError(400, "Invalid Recipient ID", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }

    return {
        requestId,
        recipientId
    }
}

export {
    sendFriendRequestValidator,
    getIncomingFriendRequestsValidator,
    acceptFriendRequestValidator
}