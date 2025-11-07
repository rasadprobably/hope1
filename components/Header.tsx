import React from 'react';

interface HeaderProps {
    onClose: () => void;
    onMinimize: () => void;
    onMaximize: () => void;
}

const Header: React.FC<HeaderProps> = ({ onClose, onMinimize, onMaximize }) => {
    return (
        <header className="bg-neutral-900 p-3 flex items-center justify-between border-b border-neutral-800 select-none flex-shrink-0">
            <div className="flex items-center space-x-2">
                <button onClick={onClose} aria-label="Close Chat" title="Close Chat" className="w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center group transition-colors hover:bg-red-600">
                    <span className="text-black/60 font-bold text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">×</span>
                </button>
                 <button onClick={onMinimize} aria-label="Toggle Sidebar" title="Toggle Sidebar" className="w-3.5 h-3.5 bg-yellow-500 rounded-full flex items-center justify-center group transition-colors hover:bg-yellow-600">
                    <span className="text-black/60 font-bold text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">─</span>
                </button>
                <button onClick={onMaximize} aria-label="Toggle Fullscreen" title="Toggle Fullscreen" className="w-3.5 h-3.5 bg-green-500 rounded-full flex items-center justify-center group transition-colors hover:bg-green-600">
                    <span className="text-black/60 font-bold text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">⤢</span>
                </button>
            </div>
            <div className="flex-1 text-center">
                 <h1 className="text-sm font-semibold text-neutral-400">
                    hope -- ~
                </h1>
            </div>
            <div className="w-16"></div>
        </header>
    );
};

export default Header;