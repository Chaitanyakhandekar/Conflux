import { Check, X } from "lucide-react"

interface RequestItemProps {
    requestId: string
    name: string
    username: string
    initials: string
    time: string
    onAccept: (requestId: string) => void
    onReject: (requestId: string) => void
}

function RequestItem({
    requestId,
    name,
    username,
    initials,
    time,
    onAccept,
    onReject,
}: RequestItemProps) {
    return (
        <div className="flex items-center gap-3 px-6 h-[72px] border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.02)] transition-colors duration-200 group">

            {/* Avatar */}
            <div className="relative flex-shrink-0">
                <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-[#8B7DFF] to-[#6B5CE7] flex items-center justify-center text-white text-sm font-semibold">
                    {initials}
                </div>
            </div>

            {/* User Details */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-white truncate">
                        {name}
                    </span>

                    <span className="text-[12px] text-[#6B7280] flex-shrink-0">
                        {time}
                    </span>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[13px] text-[#94A3B8] truncate">
                        @{username}
                    </span>

                    <span className="text-[#6B7280] text-[13px]">·</span>

                    <span className="text-[13px] text-[#8B7DFF] truncate">
                        Incoming Friend Request
                    </span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">

                {/* Accept Request */}
                <button
                    type="button"
                    title="Accept Request"
                    aria-label={`Accept friend request from ${name}`}
                    onClick={() => onAccept(requestId)}
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E] hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
                >
                    <Check size={18} strokeWidth={2.5} />
                </button>

                {/* Reject Request */}
                <button
                    type="button"
                    title="Reject Request"
                    aria-label={`Reject friend request from ${name}`}
                    onClick={() => onReject(requestId)}
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444] hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
                >
                    <X size={18} strokeWidth={2.5} />
                </button>

            </div>
        </div>
    )
}

export default RequestItem