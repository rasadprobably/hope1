import React, { useState } from 'react';

const SendIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);

const MessageInput: React.FC<{ onSendMessage: (message: string) => void; isLoading: boolean; }> = ({ onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <footer className="bg-neutral-900 p-4 border-t border-neutral-800">
            <form onSubmit={handleSubmit} className="flex items-center space-x-3 font-mono">
                <span className="text-lg font-bold text-green-500 pl-2">&gt;</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask your question..."
                    disabled={isLoading}
                    className="flex-1 bg-transparent text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-0 border-none p-0 disabled:opacity-50"
                    autoFocus
                />
                <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="text-slate-400 hover:text-blue-400 disabled:text-neutral-600 disabled:cursor-not-allowed transition-colors duration-200"
                    aria-label="Send message"
                >
                    <SendIcon />
                </button>
            </form>
        </footer>
    );
};

export default MessageInput;