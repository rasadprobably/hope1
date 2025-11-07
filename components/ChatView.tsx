import React, { useRef, useEffect } from 'react';
import { ChatSession } from '../types';
import Header from './Header';
import ChatBubble from './ChatBubble';
import LoadingSpinner from './LoadingSpinner';
import MessageInput from './MessageInput';
import HomePage from './HomePage';

interface ChatViewProps {
    activeChat: ChatSession | undefined;
    isLoading: boolean;
    onSendMessage: (userInput: string) => void;
    onClose: () => void;
    onMinimize: () => void;
    onMaximize: () => void;
    onNewChat: () => void;
    onStartChatWithPrompt: (prompt: string) => void;
}

const ChatView: React.FC<ChatViewProps> = ({ activeChat, isLoading, onSendMessage, onClose, onMinimize, onMaximize, onNewChat, onStartChatWithPrompt }) => {
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [activeChat?.messages, isLoading]);

    if (!activeChat) {
        return (
            <HomePage onNewChat={onNewChat} onStartChatWithPrompt={onStartChatWithPrompt} />
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full">
            <Header onClose={onClose} onMinimize={onMinimize} onMaximize={onMaximize} />
            <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 font-mono bg-neutral-950">
                {activeChat.messages.map((msg, index) => (
                    <ChatBubble key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex items-start space-x-3">
                        <span className="text-green-500 text-lg font-bold">&gt;</span>
                        <div className="flex items-center space-x-2 text-neutral-400">
                           <LoadingSpinner />
                           <span>thinking...</span>
                        </div>
                    </div>
                )}
            </main>
            <MessageInput onSendMessage={onSendMessage} isLoading={isLoading} />
        </div>
    );
};

export default ChatView;