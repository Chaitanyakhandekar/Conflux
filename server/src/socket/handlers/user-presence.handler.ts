import { DisconnectReason, Socket } from "socket.io"
import { getIO } from "../constants/socketInstance.ts"
import { socketEvents } from "../../constants/socketEvents.ts"
import { socketMap } from "../constants/socketMap.ts"
import { registerUserConnection, removeUserConnection } from "../services/online-presence.service.ts"
import chalk from "chalk"

export const userPresenceHandler = async (socket: Socket): Promise<any> => {



    if (typeof socket.user?._id.toString() === "string") {

        socket.join(socket.user?._id.toString())
        registerUserConnection(socket.user._id.toString(), socket.id)
        // console.log(chalk.green(`User ${socket.user._id} joined the Server.`));
        console.log(
            chalk.green("[INFO]"),
            chalk.cyan("[PRESENCE]"),
            chalk.green("[SOCKET_CONNECTED]"),
            `userId=${socket.user._id}`,
            `socketId=${socket.id}`
        );
    }


    socket.on(socketEvents.connection.DISCONNECT, (reason: DisconnectReason): void => {
        console.log(chalk.yellow('[SOCKET DISCONNECTS]'));

        removeUserConnection(socket!.user!._id.toString(), socket.id)
        console.log('SocketMap :: ', socketMap);
    })

    socket.on("user:online", async () => {

    })


} 
