import React, { useState, useRef, useEffect } from 'react';
import { ChatSession, User } from '../types';

const NewChatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const EditIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);

const DeleteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
);

const SignOutIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
);

interface SidebarProps {
    user: User | null;
    sessions: ChatSession[];
    activeSessionId: string | null;
    onNewChat: () => void;
    onSelectChat: (id: string) => void;
    onDeleteChat: (id: string) => void;
    onRenameChat: (id: string, newTitle: string) => void;
    onSignOut: () => void;
    className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ user, sessions, activeSessionId, onNewChat, onSelectChat, onDeleteChat, onRenameChat, onSignOut, className }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingId && inputRef.current) {
            inputRef.current.focus();
        }
    }, [editingId]);

    const handleRename = (id: string) => {
        if (editingTitle.trim()) {
            onRenameChat(id, editingTitle.trim());
        }
        setEditingId(null);
    };
    
    const filteredSessions = sessions.filter(session =>
        session.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <aside className={`flex-shrink-0 flex flex-col bg-neutral-900/70 border-r border-neutral-800 transition-all duration-300 ease-in-out overflow-hidden ${className}`}>
            <div className="p-3 flex items-center justify-between border-b border-neutral-800">
                 <h2 className="text-lg font-bold text-neutral-200">Hope Chats</h2>
                 <button onClick={onNewChat} className="p-2 text-neutral-400 hover:text-blue-400 rounded-lg hover:bg-neutral-800 transition-colors" aria-label="New Chat">
                    <NewChatIcon className="w-6 h-6" />
                </button>
            </div>
            <div className="p-3">
                <div className="relative">
                     <SearchIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"/>
                     <input
                        type="text"
                        placeholder="Search chats..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-neutral-800/60 rounded-md py-2 pl-10 pr-4 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 space-y-1">
                {filteredSessions.map(session => (
                    <div
                        key={session.id}
                        onClick={() => !editingId && onSelectChat(session.id)}
                        className={`group relative flex items-center justify-between rounded-md p-2 text-sm font-medium cursor-pointer transition-colors ${
                            activeSessionId === session.id
                                ? 'bg-blue-600/20 text-blue-300'
                                : 'text-neutral-300 hover:bg-neutral-800/80'
                        }`}
                    >
                        {editingId === session.id ? (
                            <input
                                ref={inputRef}
                                type="text"
                                value={editingTitle}
                                onChange={(e) => setEditingTitle(e.target.value)}
                                onBlur={() => handleRename(session.id)}
                                onKeyDown={(e) => e.key === 'Enter' && handleRename(session.id)}
                                className="w-full bg-transparent focus:outline-none"
                            />
                        ) : (
                            <span className="truncate flex-1">{session.title}</span>
                        )}

                        {activeSessionId === session.id && !editingId && (
                            <div className="flex items-center space-x-1">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setEditingId(session.id);
                                        setEditingTitle(session.title);
                                    }}
                                    className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-neutral-700 transition-opacity"
                                    aria-label="Edit chat name"
                                >
                                    <EditIcon className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (window.confirm('Are you sure you want to delete this chat?')) {
                                            onDeleteChat(session.id);
                                        }
                                    }}
                                    className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-red-800/50 text-red-500 transition-opacity"
                                    aria-label="Delete chat"
                                >
                                    <DeleteIcon className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            <footer className="p-3 border-t border-neutral-800 mt-auto">
                {user && (
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-neutral-400 truncate">{user.email}</span>
                        <button 
                            onClick={onSignOut} 
                            className="p-2 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-neutral-800 transition-colors"
                            aria-label="Sign Out"
                            title="Sign Out"
                        >
                            <SignOutIcon className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </footer>
        </aside>
    );
};

export default Sidebar;