import { NextFunction } from "express";
import { Socket } from "socket.io";
import { extractAccessRefreshTokens } from "../utils/access-refresh-token-extractor.util.ts";
import { } from "../"
import { JsonWebTokenError } from "jsonwebtoken";
import jwt from "jsonwebtoken"
import { env } from "../../config/env.config.ts";
import { User } from "../../models/user.model.ts";

export const socketAuth = async (socket: Socket, next: (err?: Error) => void): Promise<any> => {
    // console.log('Socket Auth Data :: ', socket.handshake?.headers.cookie);

    let cookie = socket.handshake?.headers.cookie

    if (!cookie || cookie.trim() === '') {
        return socket.disconnect();
    }
    const tokens = extractAccessRefreshTokens(socket.handshake?.headers.cookie as string);

    let decodeJWT;

    try {
        decodeJWT = jwt.verify(
            tokens.accessToken as string,
            env.JWT_ACCESS_SECRET
        )
    } catch (error: any) {
        console.log('Error While decoding JWT token inside socket Auth :: ', error);
        return socket.disconnect()
    }

    if (typeof decodeJWT === "string" || typeof decodeJWT._id !== "string") {
        return socket.disconnect();
    }

    const user = await User.findById(decodeJWT?._id)

    if (!user) {
        return socket.disconnect()
    }

    socket.user = user;
    next();

}