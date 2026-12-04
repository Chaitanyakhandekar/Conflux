import { Socket } from "socket.io"

export const channelHandler = async (socket: Socket): Promise<void> => {

    socket.on(socketEvents)

}