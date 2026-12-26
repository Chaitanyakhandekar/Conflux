import { isValidObjectId } from "mongoose";
import { IUser } from "../types/user.type.ts";
import { ApiError } from "../types/error.type";
import { ERROR_CODES } from "../constants/error-codes";
import { User } from "../models/user.model";

const isUserExists = async (userId: string): Promise<IUser | null> => {

    if (!userId || (userId && userId.toString().trim() === "") || !isValidObjectId(userId)) {
        throw new ApiError(400, "Invalid User Id", ERROR_CODES.REQUIRED_FIELDS_MISSING);
        return null;
    }

    const user = await User.findById(userId);

    return user;

}

export {
    isUserExists
}