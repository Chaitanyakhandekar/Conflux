import { isValidObjectId } from "mongoose";
import { ERROR_CODES } from "../constants/error-codes";
import { ApiError } from "../types/error.type";
import { INotification } from "../types/notification.type.ts";

const createNotificationValidator = (data: INotification): boolean => {

    // USER ID CASE

    if (!data.userId) {
        throw new ApiError(400, "UserId missing.", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }

    if (data.userId) {
        if (data.userId.toString().trim() === "") {
            throw new ApiError(400, "UserId missing.", ERROR_CODES.REQUIRED_FIELDS_MISSING)
        }
        if (!isValidObjectId(data.userId)) {
            throw new ApiError(400, "Invalid UserId.", ERROR_CODES.INVALID_CREDENTIALS)
        }
    }

    // TYPE CASE 

    const typeEnum = [
        "FRIEND_REQUEST",
        "FRIEND_REQUEST_ACCEPTED",
        "SERVER_INVITATION",
        "SERVER_JOINED",
        "MESSAGE",
        "MENTION",
        "NOTIFY"
    ]

    if (!data.type) {
        throw new ApiError(400, "Type of Notification is Required.", ERROR_CODES.REQUIRED_FIELDS_MISSING)
    }

    if (data.type) {
        if (!typeEnum.includes(data.type)) {
            throw new ApiError(400, "Invalid Notification Type.", ERROR_CODES.VALIDATION_ERROR)
        }
    }


    // OPTIONAL CASES

    if (data.actorId && (data.actorId.toString().trim() === "" || !isValidObjectId(data.actorId))) {
        throw new ApiError(400, "Invalid actorId", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.entityId && (data.entityId.toString().trim() === "" || !isValidObjectId(data.entityId))) {
        throw new ApiError(400, "Invalid entityId", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.requestId && (data.requestId.toString().trim() === "" || !isValidObjectId(data.requestId))) {
        throw new ApiError(400, "Invalid requestId", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.entityType && data.entityType.trim() === "") {
        throw new ApiError(400, "Invalid entityType", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.redirectUrl && data.redirectUrl.trim() === "") {
        throw new ApiError(400, "Invalid redirectUrl", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.title && data.title.trim() === "") {
        throw new ApiError(400, "Invalid title", ERROR_CODES.VALIDATION_ERROR)
    }

    if (data.content && data.content.trim() === "") {
        throw new ApiError(400, "Invalid content", ERROR_CODES.VALIDATION_ERROR)
    }

    return true;
}

export {
    createNotificationValidator
}