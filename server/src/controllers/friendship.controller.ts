import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler.ts";
import { getIncomingFriendRequestsValidator, sendFriendRequestValidator } from "../validators/friendship.validator.ts";
import { createFriendRequestService, getIncomingFriendRequestCountService, getIncomingFriendRequestsService } from "../services/friendship.service.ts";
import { ApiResponse } from "../types/error.type.ts";
import { emitFriendRequest } from "../socket/emitters/friendship.emitter.ts";

/**
 * @description Validates and creates a friend request,
 * then notifies the recipient via Socket.IO.
 *
 * @param {Request} req - Incoming friend request data.
 * @param {Response} res - Express response object.
 * @returns {Promise<Response>} Created friend request response.
 */

const snedFriendRequestToUserController = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { recipientIdentifier } = req.body;

    const requestData = {
        requesterId: req.user!._id,
        recipientIdentifier
    };

    sendFriendRequestValidator(requestData)    // validate

    const request = await createFriendRequestService(requestData)     // create friend request service

    emitFriendRequest(request.recipientId, request)     // emit friend request to recipient

    return res
        .status(200)
        .json(
            new ApiResponse(200, "Friend Request Sent.", request)
        )
})


/**
 * @description Fetches Incoming Friend Requests Count
 * @method GET
 * @param {Request} req - Incoming friend request data.
 * @param {Response} res - Express response object.
 * @returns {Promise<Response>} Created friend request response.
 */
const getIncomingFriendRequestCountController = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const count = await getIncomingFriendRequestCountService(req.user!._id.toString())

    return res
        .status(200)
        .json(
            new ApiResponse(200, "Incoming Request Count Fetched.", {
                requestCount: count
            })
        )
})

/**
 * @description Controller for Fetch Users Friend Requests
 * @method GET
 */
const getIncomingFriendRequestsController = asyncHandler(async (req: Request, res: Response): Promise<any> => {

    const user = await getIncomingFriendRequestsValidator(req.user!._id.toString());

    const requests = await getIncomingFriendRequestsService(user!._id.toString());

    return res
        .status(200)
        .json(
            new ApiResponse(200, "Incoming Requests Fetched Successfully.", requests)
        )
})


const acceptFriendRequestController = asyncHandler(async (req: Request, res: Response): Promise<void> => {

})

export {
    snedFriendRequestToUserController,
    getIncomingFriendRequestCountController,
    getIncomingFriendRequestsController
}