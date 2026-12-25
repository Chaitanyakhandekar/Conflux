import { Socket } from "socket.io"
import { socketEvents } from "../../constants/socketEvents"
import { ObjectId } from "mongoose"
import chalk from "chalk"

export const serverHandler = async (socket: Socket): Promise<void> => {



    // TODO: first or selected server should also join room automatically after server restart
    socket.on(
        socketEvents.server.JOINED,
        async (serverId: string | ObjectId): Promise<void> => {
            socket.join(serverId.toString())
            console.log(chalk.magenta("[USER JOINED SERVER ROOM] : "), serverId);
            console.log(chalk.gray('[SERVER JOINED ROOMS] : '), socket.rooms);


        })

}