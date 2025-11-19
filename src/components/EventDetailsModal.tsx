import React, { useState } from 'react';
import { X, Clock, MapPin, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Event } from '../types';
import { format, parseISO } from 'date-fns';
import { clsx } from 'clsx';

interface EventDetailsModalProps {
    event: Event | null;
    onClose: () => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, onClose }) => {
    const { deleteEvent, toggleComplete } = useStore();
    const [isDeleting, setIsDeleting] = useState(false);

    if (!event) return null;

    const start = parseISO(event.startTime);
    const end = parseISO(event.endTime);

    const handleDelete = () => {
        deleteEvent(event.id);
        onClose();
    };

    const handleToggleComplete = () => {
        toggleComplete(event.id);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className={clsx("p-6 text-white relative", event.color, event.completed && "opacity-70")}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors text-white"
                    >
                        <X size={20} />
                    </button>
                    <h2 className={clsx("text-2xl font-bold pr-8", event.completed && "line-through")}>
                        {event.title}
                    </h2>
                    {event.subtitle && <p className="text-white/80 mt-1">{event.subtitle}</p>}
                    {event.completed && (
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full text-sm">
                            <CheckCircle2 size={16} />
                            Completed
                        </div>
                    )}
                </div>

                <div className="p-6 space-y-6">
                    <div className="flex items-center gap-4 text-slate-700">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Clock size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Time</p>
                            <p className="font-semibold">
                                {format(start, 'EEEE, MMMM d')}
                                <br />
                                {format(start, 'h:mm a')} - {format(end, 'h:mm a')}
                            </p>
                        </div>
                    </div>

                    {event.location && (
                        <div className="flex items-center gap-4 text-slate-700">
                            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="font-semibold">{event.location}</p>
                            </div>
                        </div>
                    )}

                    {event.participants && event.participants.length > 0 && (
                        <div>
                            <p className="text-sm text-gray-500 mb-3">Participants</p>
                            <div className="flex gap-2">
                                {event.participants.map((url, i) => (
                                    <img
                                        key={i}
                                        src={url}
                                        alt="Participant"
                                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
                        {!isDeleting ? (
                            <>
                                <button
                                    onClick={handleToggleComplete}
                                    className={clsx(
                                        "w-full py-3 flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors",
                                        event.completed
                                            ? "text-gray-600 hover:bg-gray-50"
                                            : "text-green-600 hover:bg-green-50"
                                    )}
                                >
                                    <CheckCircle2 size={20} />
                                    {event.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
                                </button>

                                <button
                                    onClick={() => setIsDeleting(true)}
                                    className="w-full py-3 flex items-center justify-center gap-2 text-red-600 font-semibold hover:bg-red-50 rounded-xl transition-colors"
                                >
                                    <Trash2 size={20} />
                                    Delete Event
                                </button>
                            </>
                        ) : (
                            <div className="bg-red-50 p-4 rounded-xl animate-in fade-in slide-in-from-bottom-2">
                                <div className="flex items-center gap-2 text-red-800 mb-3 font-medium">
                                    <AlertCircle size={20} />
                                    Are you sure you want to delete this?
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setIsDeleting(false)}
                                        className="flex-1 py-2 bg-white text-gray-700 font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="flex-1 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                                    >
                                        Yes, Delete
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
