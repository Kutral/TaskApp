import { create } from 'zustand';
import type { Event, UserState } from '../types';
import { setHours, setMinutes } from 'date-fns';

// Dummy data generator
const generateDummyEvents = (): Event[] => {
    const today = new Date();
    return [
        {
            id: '1',
            title: 'Project Setup',
            subtitle: 'Zoom Meeting',
            startTime: setMinutes(setHours(today, 9), 30).toISOString(),
            endTime: setMinutes(setHours(today, 10), 30).toISOString(),
            color: 'bg-teal-400',
            participants: ['https://i.pravatar.cc/150?u=1', 'https://i.pravatar.cc/150?u=2'],
        },
        {
            id: '2',
            title: 'App Design',
            subtitle: 'Conference Call',
            startTime: setMinutes(setHours(today, 13), 30).toISOString(),
            endTime: setMinutes(setHours(today, 14), 0).toISOString(),
            color: 'bg-orange-400',
            participants: ['https://i.pravatar.cc/150?u=3'],
        },
        {
            id: '3',
            title: 'Launch Details',
            subtitle: 'Team Sync',
            startTime: setMinutes(setHours(today, 16), 0).toISOString(),
            endTime: setMinutes(setHours(today, 16), 45).toISOString(),
            color: 'bg-purple-400',
            participants: ['https://i.pravatar.cc/150?u=4'],
        },
        {
            id: '4',
            title: 'Dentist',
            subtitle: 'Routine Checkup',
            startTime: setMinutes(setHours(today, 18), 0).toISOString(),
            endTime: setMinutes(setHours(today, 18), 30).toISOString(),
            color: 'bg-white border border-gray-200',
            location: '34 Edward St.',
        },
    ];
};

export const useStore = create<UserState>((set) => ({
    selectedDate: new Date(),
    events: generateDummyEvents(),
    setSelectedDate: (date) => set({ selectedDate: date }),
    addEvent: (event) => set((state) => ({ events: [...state.events, event] })),
    updateEvent: (updatedEvent) =>
        set((state) => ({
            events: state.events.map((e) => (e.id === updatedEvent.id ? updatedEvent : e)),
        })),
    deleteEvent: (id) =>
        set((state) => ({ events: state.events.filter((e) => e.id !== id) })),
    toggleComplete: (id) =>
        set((state) => ({
            events: state.events.map((e) =>
                e.id === id ? { ...e, completed: !e.completed } : e
            ),
        })),
}));
