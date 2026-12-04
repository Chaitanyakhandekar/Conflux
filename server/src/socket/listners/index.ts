import { log } from "node:console"
import { socketEvents } from "../../constants/socketEvents.ts"
import { getIO } from "../constants/socketInstance.ts"
import { Server, Socket } from "socket.io"
import { userPresenceHandler } from "../handlers/user-presence.handler.ts"
import { serverHandler } from "../handlers/server.handler.ts"
import { channelHandler } from "../handlers/channel.handler.ts"

const io = getIO()

export const initializeSocketListeners = (io: Server, socket: Socket) => {


    userPresenceHandler(socket)

    serverHandler(socket)

    channelHandler(socket)
}