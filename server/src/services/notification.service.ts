import { Notification } from "../models/notification.model.ts";
import { INotification } from "../types/notification.type.ts";


/**
 * @description Service for Creating Notification
 * @param data 
 * @returns INotification
 */
const createNotificationService = async (data: INotification): Promise<INotification> => {

    const notification = await Notification.create(data)
    return notification;
}

export {
    createNotificationService
}