import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { format, parseISO, isSameDay } from 'date-fns';
import { EventCard } from './EventCard';
import { AddEventModal } from './AddEventModal';
import { EventDetailsModal } from './EventDetailsModal';
import { Search, Bell, Plus } from 'lucide-react';
import type { Event } from '../types';

export const Timeline: React.FC = () => {
    const { selectedDate, events } = useStore();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    const dailyEvents = events
        .filter((event) => isSameDay(parseISO(event.startTime), selectedDate))
        .sort((a, b) => parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime());

    return (
        <div className="flex-1 h-screen overflow-y-auto bg-white relative">
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-sm z-40 px-8 py-6 flex justify-between items-center border-b border-gray-100">
                <div>
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                        {format(selectedDate, 'EEEE, MMM')}
                    </div>
                    <div className="flex items-baseline gap-3">
                        <span className="text-5xl font-bold text-slate-900">{format(selectedDate, 'd')}</span>
                        <span className="text-3xl font-light text-slate-400">Schedule</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-10 pr-4 py-2 rounded-full bg-gray-50 border-none focus:ring-2 focus:ring-blue-100 w-64 transition-all"
                        />
                    </div>
                    <button className="p-2 rounded-full hover:bg-gray-100 relative">
                        <Bell size={20} className="text-gray-600" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                </div>
            </div>

            {/* Timeline Content */}
            <div className="px-8 py-6 pb-24 max-w-4xl mx-auto">
                {dailyEvents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <p>No events for this day.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-8 relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[60px] top-4 bottom-4 w-px bg-gray-100" />

                        {dailyEvents.map((event) => {
                            const start = parseISO(event.startTime);
                            const end = parseISO(event.endTime);

                            return (
                                <div key={event.id} className="flex gap-8 group">
                                    {/* Time Column */}
                                    <div className="w-[60px] flex flex-col items-end pt-2 text-right shrink-0 relative">
                                        <span className="text-sm font-bold text-slate-700">{format(start, 'HH:mm')}</span>
                                        <span className="text-xs text-slate-400">{format(end, 'HH:mm')}</span>

                                        {/* Dot on the line */}
                                        <div className="absolute right-[-4px] top-[14px] w-2 h-2 rounded-full border-2 border-white ring-1 ring-gray-200 bg-blue-500"></div>
                                    </div>

                                    {/* Event Card */}
                                    <div className="flex-1">
                                        <EventCard
                                            event={event}
                                            onClick={() => setSelectedEvent(event)}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* FAB */}
            <button
                onClick={() => setIsAddModalOpen(true)}
                className="fixed bottom-8 right-8 w-14 h-14 bg-slate-900 rounded-full text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50"
            >
                <Plus size={28} />
            </button>

            {/* Modals */}
            <AddEventModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <EventDetailsModal
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
            />
        </div>
    );
};
