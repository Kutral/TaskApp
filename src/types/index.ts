export interface Event {
    id: string;
    title: string;
    subtitle?: string;
    startTime: string; // ISO string
    endTime: string;   // ISO string
    color: string;     // Hex or Tailwind class
    location?: string;
    participants?: string[]; // URLs or names
    description?: string;
    completed?: boolean;
}

export interface UserState {
    selectedDate: Date;
    events: Event[];
    setSelectedDate: (date: Date) => void;
    addEvent: (event: Event) => void;
    updateEvent: (event: Event) => void;
    deleteEvent: (id: string) => void;
    toggleComplete: (id: string) => void;
}
