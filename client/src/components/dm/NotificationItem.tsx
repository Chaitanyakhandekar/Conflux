
import {
    UserRoundCheck,
    UserPlus,
    Bell,
    AtSign,
    MessageCircle,
    Check,
    Circle
} from "lucide-react";

export interface NotificationType {
    _id: string;
    userId: string;
    type: string;
    actorId?: {
        _id: string;
        username: string;
        fullName?: string;
        avatar?: {
            secure_url?: string;
        };
    };
    entityId?: string;
    // redirectUrl: string;
    entityType?: string;
    title?: string;
    content?: string;
    isRead: boolean;
    readAt?: string;
    createdAt: string;
}

interface NotificationItemProps {
    notification: NotificationType;
    onMarkRead: (notificationId: string) => void;
    onClick?: (notification: NotificationType) => void;
}

const notificationIcons: Record<string, React.ElementType> = {
    FRIEND_REQUEST_ACCEPTED: UserRoundCheck,
    FRIEND_REQUEST: UserPlus,
    MESSAGE: MessageCircle,
    MENTION: AtSign,
    DEFAULT: Bell
};

function getInitials(name?: string) {
    return name
        ?.split(" ")
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase() || "U";
}

function getRelativeTime(date: string) {
    const diff = Date.now() - new Date(date).getTime();

    if (diff < 0) return "Just now";

    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);

    if (days < 7) return `${days}d ago`;

    return new Date(date).toLocaleDateString();
}

function NotificationItem({
    notification,
    onMarkRead,
    onClick
}: NotificationItemProps) {

    const Icon =
        notificationIcons[notification.type] ||
        notificationIcons.DEFAULT;

    const actor = notification.actorId;

    return (
        <div
            onClick={() => onClick?.(notification)}
            className={`
                flex items-center gap-3 px-6 py-4
                border-b border-[rgba(255,255,255,0.04)]
                transition-colors duration-200 group
                ${notification.isRead
                    ? "hover:bg-[rgba(255,255,255,0.02)]"
                    : "bg-[#8B7DFF]/[0.045] hover:bg-[#8B7DFF]/[0.07]"
                }
                ${onClick ? "cursor-pointer" : ""}
            `}
        >

            {/* Avatar */}
            <div className="relative flex-shrink-0">

                {actor?.avatar?.secure_url ? (
                    <img
                        src={actor.avatar.secure_url}
                        alt={actor.username}
                        className="w-[42px] h-[42px] rounded-full object-cover"
                    />
                ) : (
                    <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-[#8B7DFF] to-[#6B5CE7] flex items-center justify-center text-white text-sm font-semibold">
                        {getInitials(actor?.fullName || actor?.username)}
                    </div>
                )}

                {/* Notification Type Icon */}
                <div className="absolute -bottom-1 -right-1 w-[19px] h-[19px] rounded-full bg-[#202127] border border-[#30313A] flex items-center justify-center text-[#A78BFA]">
                    <Icon size={11} strokeWidth={2.5} />
                </div>

            </div>

            {/* Notification Details */}
            <div className="flex-1 min-w-0">

                <div className="flex items-center gap-2">

                    <span className="text-[14px] font-semibold text-white truncate">
                        {notification.title || "Notification"}
                    </span>

                    {!notification.isRead && (
                        <span className="w-[6px] h-[6px] rounded-full bg-[#8B7DFF] flex-shrink-0" />
                    )}

                </div>

                <p className="text-[13px] text-[#94A3B8] mt-1 leading-relaxed">
                    {notification.content}
                </p>

                <span className="text-[11px] text-[#6B7280] mt-1 block">
                    {getRelativeTime(notification.createdAt)}
                </span>

            </div>

            {/* Actions */}
            {!notification.isRead && (
                <button
                    type="button"
                    title="Mark as read"
                    aria-label="Mark notification as read"
                    onClick={(e) => {
                        e.stopPropagation();
                        onMarkRead(notification._id);
                    }}
                    className="
                        w-8 h-8 rounded-lg flex-shrink-0
                        flex items-center justify-center
                        text-[#94A3B8]
                        hover:text-[#8B7DFF]
                        hover:bg-[#8B7DFF]/10
                        transition-colors cursor-pointer
                    "
                >
                    <Check size={17} />
                </button>
            )}

        </div>
    );
}

export default NotificationItem;
