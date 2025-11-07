import React from 'react';
import { Message, MessageRole } from '../types';

interface ChatBubbleProps {
    message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
    const isUser = message.role === MessageRole.USER;
    const isError = message.role === MessageRole.ERROR;

    if (isError) {
        return (
            <div className="flex items-start space-x-3">
                <span className="text-red-500 text-lg font-bold">&gt;</span>
                <div className="text-red-500 whitespace-pre-wrap">
                    <p className="font-bold">[ERROR]</p>
                    <p>{message.text}</p>
                </div>
            </div>
        );
    }
    
    if (isUser) {
        return (
            <div className="flex items-start space-x-3">
                <span className="text-blue-400 text-lg font-bold">&gt;</span>
                <p className="text-neutral-300 whitespace-pre-wrap">{message.text}</p>
            </div>
        );
    }
    
    // Model message
    return (
        <div className="whitespace-pre-wrap text-neutral-200">
            {message.text}
        </div>
    );
};

export default ChatBubble;