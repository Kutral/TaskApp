import React from 'react';
import { format, addDays, startOfWeek } from 'date-fns';
import { useStore } from '../store/useStore';
import { Grid, Settings, Calendar } from 'lucide-react';
import { clsx } from 'clsx';

export const Sidebar: React.FC = () => {
    const { selectedDate, setSelectedDate } = useStore();
    const startOfCurrentWeek = startOfWeek(new Date(), { weekStartsOn: 1 }); // Monday start

    const weekDays = Array.from({ length: 7 }).map((_, i) => {
        const date = addDays(startOfCurrentWeek, i);
        return date;
    });

    return (
        <div className="h-screen w-20 bg-slate-900 flex flex-col items-center py-6 text-white fixed left-0 top-0 z-50">
            <div className="mb-8 p-2 bg-blue-600 rounded-xl">
                <Grid size={24} />
            </div>

            <div className="flex-1 flex flex-col gap-4 w-full px-2">
                {weekDays.map((date) => {
                    const isSelected = format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
                    return (
                        <button
                            key={date.toString()}
                            onClick={() => setSelectedDate(date)}
                            className={clsx(
                                "flex flex-col items-center justify-center w-full aspect-square rounded-xl transition-all",
                                isSelected ? "bg-yellow-400 text-black shadow-lg scale-105" : "text-slate-400 hover:bg-slate-800"
                            )}
                        >
                            <span className="text-xs font-bold">{format(date, 'EEEEE')}</span>
                            {isSelected && <span className="w-1 h-1 bg-black rounded-full mt-1" />}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col gap-6 mt-auto text-slate-400">
                <button className="hover:text-white transition-colors"><Calendar size={24} /></button>
                <button className="hover:text-white transition-colors"><Settings size={24} /></button>
            </div>
        </div>
    );
};
