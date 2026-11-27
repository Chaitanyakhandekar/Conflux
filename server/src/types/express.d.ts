import { IUser } from "./user.type.ts";
import "multer";
import "socket.io"

type Id = {
    _id: string
}

declare global {
    namespace Express {
        interface Request {
            user?: IUser;
            file?: Express.Multer.File;
            files?:
            { [fieldname: string]: Multer.File[] }
            | Multer.File[];
        }
    }
}

declare module "socket.io" {
    interface Socket {
        user?: IUser
    }
}

export { };