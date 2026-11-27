import { Socket } from "socket.io"
import { getIO } from "../constants/socketInstance.ts"
import { socketEvents } from "../../constants/socketEvents.ts"

export const userPresenceHandler = async (socket: Socket): Promise<any> => {


    if (typeof socket.user?._id.toString() === "string") {
        socket.join(socket.user?._id.toString())
        console.log(`User ${socket.user._id} joined the Server.`);

    }

} 