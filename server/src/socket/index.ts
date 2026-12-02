import { eventNames } from "node:cluster"
import { httpServer, app } from "../app.ts"
import { Server, Socket } from "socket.io"
import { env } from "../config/env.config.ts"
import { setIO } from "./constants/socketInstance.ts"
import { initializeSocketListeners } from "./listners/index.ts"
import { socketEvents } from "../constants/socketEvents.ts"
import { log } from "node:console"
import { socketAuth } from "./middlewares/socket-auth.middleware.ts"
import { removeUserConnection } from "./services/online-presence.service.ts"
import { socketMap } from "./constants/socketMap.ts"
import chalk from "chalk"

/**
 * @description Function to initialize socket server
 */
export const initializeSocket = () => {

    const io = new Server(
        httpServer,
        {
            cors: {
                origin: env.ALLOW_ORIGIN,
                methods: ["GET", "POST"],
                credentials: true
            }
        }
    )

    console.log("🔁 [Socket.IO] Real-time communication is active.");

    setIO(io);    // sets io so that we can access it globally

    io.use(socketAuth);     // io is using middleware to check authenticity of request comming from socket client

    io.on(socketEvents.connection.CONNECT, (socket: Socket) => {
        console.log(`🟢 [Socket.IO] Client connected: ${socket.id}`);

        initializeSocketListeners(io, socket)
    })

}





// TODO: Implement centralized Socket.IO error handler.
// TODO: Implement reusable socketAsyncHandler wrapper.
// TODO: Introduce custom SocketError class.
// TODO: Integrate structured logging using Pino.