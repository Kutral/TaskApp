import React from 'react';
import type { Event } from '../types';
import { format, parseISO } from 'date-fns';
import { MapPin, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { clsx } from 'clsx';
import { useStore } from '../store/useStore';

interface EventCardProps {
    event: Event;
    onClick?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
    const start = parseISO(event.startTime);
    const end = parseISO(event.endTime);
    const { toggleComplete } = useStore();

    // Determine text color based on background brightness (simplified heuristic)
    const isWhiteBg = event.color.includes('bg-white') || event.color.includes('bg-slate-50');
    const textColor = isWhiteBg ? 'text-slate-900' : 'text-white';
    const subTextColor = isWhiteBg ? 'text-slate-500' : 'text-white/80';

    const handleCheckboxClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleComplete(event.id);
    };

    return (
        <div
            onClick={onClick}
            className={clsx(
                "relative p-4 rounded-3xl shadow-sm hover:shadow-md transition-all cursor-pointer group overflow-hidden",
                event.color,
                textColor,
                event.completed && "opacity-60"
            )}
        >
            <div className="flex justify-between items-start gap-3">
                <button
                    onClick={handleCheckboxClick}
                    className={clsx(
                        "flex-shrink-0 mt-1 transition-colors",
                        event.completed ? "text-green-500" : isWhiteBg ? "text-gray-400" : "text-white/60"
                    )}
                >
                    {event.completed ? (
                        <CheckCircle2 size={24} className="fill-current" />
                    ) : (
                        <Circle size={24} />
                    )}
                </button>

                <div className="flex-1">
                    <h3 className={clsx(
                        "text-lg font-bold leading-tight mb-1",
                        event.completed && "line-through"
                    )}>
                        {event.title}
                    </h3>
                    <p className={clsx("text-sm font-medium mb-3", subTextColor)}>
                        {format(start, 'h:mm a')} - {format(end, 'h:mm a')}
                    </p>
                    {event.subtitle && (
                        <p className={clsx("text-sm font-medium mb-3 opacity-90", subTextColor)}>{event.subtitle}</p>
                    )}

                    <div className="flex items-center gap-2 mt-2">
                        {event.participants && event.participants.length > 0 && (
                            <div className="flex -space-x-2">
                                {event.participants.map((url, i) => (
                                    <img
                                        key={i}
                                        src={url}
                                        alt="Participant"
                                        className="w-6 h-6 rounded-full border-2 border-white"
                                    />
                                ))}
                            </div>
                        )}

                        {event.location && (
                            <div className={clsx("flex items-center gap-1 text-xs", subTextColor)}>
                                <MapPin size={12} />
                                <span>{event.location}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className={clsx("opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0", textColor)}>
                    <ChevronRight size={20} />
                </div>
            </div>
        </div>
    );
};
