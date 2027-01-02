
import { Bell, CheckCheck, Inbox } from "lucide-react";
import NotificationItem from "./NotificationItem";
import type { NotificationType } from "../../types/notification.type";


interface NotificationsListProps {
    notifications: NotificationType[];
    onMarkRead: (notificationId: string) => void;
    onMarkAllRead: () => void;
    onNotificationClick?: (notification: NotificationType) => void;
}

function NotificationsList({
    notifications,
    onMarkRead,
    onMarkAllRead,
    onNotificationClick
}: NotificationsListProps) {

    const unreadCount = notifications.filter(
        notification => !notification.isRead
    ).length;

    return (

        <div className="flex-1 overflow-y-auto">

            {/* Header */}
            <div className="
                px-6 py-4 flex items-center justify-between
                border-b border-[rgba(255,255,255,0.04)]
            ">

                <div className="flex items-center gap-2">

                    <Bell size={16} className="text-[#8B7DFF]" />

                    <span className="text-[13px] font-semibold text-white">
                        Notifications
                    </span>

                    <span className="
                        text-[11px] font-semibold
                        text-[#A78BFA] bg-[#8B7DFF]/10
                        px-2 py-0.5 rounded-full
                    ">
                        {unreadCount} Unread
                    </span>

                </div>

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={onMarkAllRead}
                        className="
                            flex items-center gap-1.5
                            text-[12px] font-medium
                            text-[#A78BFA]
                            hover:text-white
                            transition-colors cursor-pointer
                        "
                    >
                        <CheckCheck size={15} />
                        Mark all as read
                    </button>
                )}

            </div>

            {/* Notification Items */}
            {notifications.length > 0 ? (

                <div>
                    {notifications.map(notification => (
                        <NotificationItem
                            key={notification._id}
                            notification={notification}
                            onMarkRead={onMarkRead}
                            onClick={onNotificationClick}
                        />
                    ))}
                </div>

            ) : (

                /* Empty State */
                <div className="
                    flex flex-col items-center justify-center
                    py-20 px-6 text-center
                ">

                    <div className="
                        w-14 h-14 rounded-2xl
                        bg-[#8B7DFF]/10
                        flex items-center justify-center
                        mb-4
                    ">
                        <Inbox
                            size={26}
                            className="text-[#8B7DFF]"
                        />
                    </div>

                    <h3 className="text-[15px] font-semibold text-white">
                        You're all caught up!
                    </h3>

                    <p className="text-[13px] text-[#94A3B8] mt-2 max-w-[240px]">
                        You don't have any notifications right now.
                        We'll let you know when something happens.
                    </p>

                </div>

            )}

        </div>
    );
}

export default NotificationsList;
