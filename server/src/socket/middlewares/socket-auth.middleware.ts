import { NextFunction } from "express";
import { Socket } from "socket.io";

export const socketAuth = async (socket: Socket, next: (err?: Error) => void): Promise<void> => {
    console.log('Socket Auth Data :: ', socket.handshake?.headers.cookie);
    // console.log('Socket Auth Data :: ', socket.handshake?.headers.cookie);

    let cookieString: Array<string> = socket.handshake?.headers.cookie?.split(";") as Array<string>     // assuming resultant cookieString as String Array (Always be)
    console.log('AccessToken :: ', cookieString[1].split("=")[1]);
    console.log('RefreshToken :: ', cookieString[2].split("=")[1]);

}