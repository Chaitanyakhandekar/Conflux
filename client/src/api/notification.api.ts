import { env } from "../config/env.config";

class NotificationApi {

    baseUrl: string

    constructor() {
        this.baseUrl = `${env.VITE_ENV === "production" ? env.VITE_SERVER_URL_PRODUCTION : env.VITE_SERVER_URL_LOCAL}/api/v1`;
    }

}

export const notificationApi = new NotificationApi();