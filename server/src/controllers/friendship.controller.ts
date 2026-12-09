import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler.ts";

export const snedFriendRequestToUser = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    // validate 
    // call create friend request service
    // emit socket event to recipant user
    // return response to sender
})