import React from 'react';
import { Sidebar } from './Sidebar';
import { Timeline } from './Timeline';

export const Layout: React.FC = () => {
    return (
        <div className="flex min-h-screen bg-white font-sans">
            <Sidebar />
            <div className="pl-20 w-full">
                <Timeline />
            </div>
        </div>
    );
};
