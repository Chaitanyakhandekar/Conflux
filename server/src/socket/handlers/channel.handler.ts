import { Socket } from "socket.io"
import { socketEvents } from "../../constants/socketEvents.ts"
import chalk from "chalk"

export const channelHandler = async (socket: Socket): Promise<void> => {

    socket.on(socketEvents.channel.JOINED, (channelId: string): void => {
        console.log(chalk.cyanBright('[USER JOINED CHANNEL ROOM] : '), channelId);

    })

}