import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler.ts";
import { sendFriendRequestValidator } from "../validators/friendship.validator.ts";
import { createFriendRequestService } from "../services/friendship.service.ts";
import { ApiResponse } from "../types/error.type.ts";

export const snedFriendRequestToUserController = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { requesterId, recipientId } = req.body;
    sendFriendRequestValidator(req.body)    // validate 
    const request = await createFriendRequestService(req.body)    // call create friend request service
    // emit socket event to recipant user

    return res     // return response to sender
        .status(200)
        .json(
            new ApiResponse(200, "Friend Request Sent.", request)
        )
})