import React, { useState, useEffect, useCallback, useRef } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { Chat } from '@google/genai';
import { Message, MessageRole, ChatSession } from './types';
import { getChatSessionFromHistory, sendMessageToModel } from './services/geminiService';
import * as firestoreService from './services/firestoreService';
import { auth } from './services/firebase';
import Sidebar from './components/Sidebar';
import ChatView from './components/ChatView';
import Auth from './components/Auth';

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [geminiChats, setGeminiChats] = useState<Map<string, Chat>>(new Map());
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const appContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                const sessions = await firestoreService.getChatSessions(currentUser.uid);
                setChatSessions(sessions);
                if (sessions.length > 0 && !activeChatId) {
                    setActiveChatId(sessions[0].id);
                } else if (sessions.length === 0) {
                    setActiveChatId(null);
                }
            } else {
                setChatSessions([]);
                setActiveChatId(null);
            }
            setAuthLoading(false);
        });
        return () => unsubscribe();
    }, [activeChatId]);

    const handleNewChat = useCallback(async () => {
        if (!user) return null;

        const newChatInstance = getChatSessionFromHistory([]);
        if (newChatInstance) {
             const newSessionData = {
                title: 'New Chat',
                messages: [{
                    role: MessageRole.MODEL,
                    text: "Hello! I'm Hope, your AI assistant for entrepreneurship. How can I help you build your dream today?",
                }],
            };
            const newSession = await firestoreService.createChatSession(user.uid, newSessionData);
            
            setGeminiChats(prev => new Map(prev).set(newSession.id, newChatInstance));
            setChatSessions(prev => [newSession, ...prev]);
            setActiveChatId(newSession.id);
            setIsSidebarCollapsed(false);
            return newSession.id;
        }
        return null;
    }, [user]);
    
    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    const handleSelectChat = (id: string) => {
        setActiveChatId(id);
    };

    const handleDeleteChat = async (id: string) => {
        if (!user) return;
        
        await firestoreService.deleteChatSession(user.uid, id);
        
        const updatedSessions = chatSessions.filter(session => session.id !== id);
        setChatSessions(updatedSessions);

        if (activeChatId === id) {
            setActiveChatId(updatedSessions.length > 0 ? updatedSessions[0].id : null);
        }

        setGeminiChats(prev => {
            const newMap = new Map(prev);
            newMap.delete(id);
            return newMap;
        });
    };

    const handleRenameChat = async (id: string, newTitle: string) => {
        if (!user) return;
        await firestoreService.updateChatSessionTitle(user.uid, id, newTitle);
        setChatSessions(prev => prev.map(session => session.id === id ? { ...session, title: newTitle } : session));
    };

    const handleSendMessage = async (userInput: string, chatIdOverride?: string) => {
        const activeId = chatIdOverride ?? activeChatId;
        if (!activeId || userInput.trim() === '' || !user) return;

        setIsLoading(true);
        const userMessage: Message = { role: MessageRole.USER, text: userInput };
        
        let targetSession = chatSessions.find(s => s.id === activeId);
        if (!targetSession) {
            setIsLoading(false);
            return;
        }

        // Auto-rename "New Chat" on first user message
        const isFirstUserMessage = targetSession.messages.filter(m => m.role === MessageRole.USER).length === 0;
        if (isFirstUserMessage && targetSession.title === 'New Chat') {
            const newTitle = userInput.substring(0, 30) + (userInput.length > 30 ? '...' : '');
            await handleRenameChat(activeId, newTitle);
            targetSession.title = newTitle; // Update locally for immediate feedback
        }
        
        await firestoreService.addMessageToSession(user.uid, activeId, userMessage);
        const updatedSessionsWithUserMessage = chatSessions.map(s => s.id === activeId ? { ...s, messages: [...s.messages, userMessage] } : s);
        setChatSessions(updatedSessionsWithUserMessage);
        
        targetSession = updatedSessionsWithUserMessage.find(s => s.id === activeId)!;

        try {
            let chat = geminiChats.get(activeId);
            if (!chat) {
                const history = targetSession.messages.slice(0, -1); // Exclude the new user message
                chat = getChatSessionFromHistory(history);
                if (!chat) throw new Error("Could not re-initialize chat session.");
                setGeminiChats(prev => new Map(prev).set(activeId, chat!));
            }
            
            const responseText = await sendMessageToModel(chat, userInput);
            const modelMessage: Message = { role: MessageRole.MODEL, text: responseText };

            await firestoreService.addMessageToSession(user.uid, activeId, modelMessage);
            setChatSessions(prev => prev.map(s => s.id === activeId ? { ...s, messages: [...s.messages, modelMessage] } : s));

        } catch (error) {
            const errorMessage: Message = {
                role: MessageRole.ERROR,
                text: error instanceof Error ? error.message : "An unknown error occurred.",
            };
            await firestoreService.addMessageToSession(user.uid, activeId, errorMessage);
            setChatSessions(prev => prev.map(s => s.id === activeId ? { ...s, messages: [...s.messages, errorMessage] } : s));
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartChatWithPrompt = async (prompt: string) => {
       const newChatId = await handleNewChat();
       if (newChatId) {
           handleSendMessage(prompt, newChatId);
       }
   };

    const handleClose = () => setActiveChatId(null);
    const handleMinimize = () => setIsSidebarCollapsed(prev => !prev);
    const handleMaximize = () => {
        if (!document.fullscreenElement) {
            appContainerRef.current?.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };
    
    if (authLoading) {
        return (
             <div className="min-h-screen flex items-center justify-center bg-black">
                <LoadingSpinner />
            </div>
        );
    }

    if (!user) {
        return <Auth />;
    }
    
    const activeChat = chatSessions.find(s => s.id === activeChatId);

    return (
        <div className="min-h-screen flex items-center justify-center p-0 sm:p-2 lg:p-4">
            <div ref={appContainerRef} className="w-full h-screen sm:h-[95vh] sm:max-w-7xl flex bg-neutral-950/90 backdrop-blur-xl sm:rounded-xl shadow-2xl border border-neutral-800 overflow-hidden">
                <Sidebar
                    user={user}
                    onSignOut={handleSignOut}
                    sessions={chatSessions}
                    activeSessionId={activeChatId}
                    onNewChat={handleNewChat}
                    onSelectChat={handleSelectChat}
                    onDeleteChat={handleDeleteChat}
                    onRenameChat={handleRenameChat}
                    className={isSidebarCollapsed ? 'w-0 max-w-0 -translate-x-full' : 'w-full max-w-xs translate-x-0'}
                />
                <ChatView
                    activeChat={activeChat}
                    isLoading={isLoading}
                    onSendMessage={handleSendMessage}
                    onClose={handleClose}
                    onMinimize={handleMinimize}
                    onMaximize={handleMaximize}
                    onNewChat={handleNewChat}
                    onStartChatWithPrompt={handleStartChatWithPrompt}
                />
            </div>
        </div>
    );
};

const LoadingSpinner: React.FC = () => (
     <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export default App;