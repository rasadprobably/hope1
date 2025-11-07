import {
    collection,
    query,
    orderBy,
    getDocs,
    addDoc,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    arrayUnion
} from 'firebase/firestore';
import { db } from './firebase';
import { ChatSession, NewChatSession, Message } from '../types';

const getChatsCollectionRef = (userId: string) => collection(db, 'users', userId, 'chats');

export const getChatSessions = async (userId: string): Promise<ChatSession[]> => {
    const q = query(getChatsCollectionRef(userId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as ChatSession));
};

export const createChatSession = async (userId: string, data: Omit<NewChatSession, 'createdAt'>): Promise<ChatSession> => {
    const docRef = await addDoc(getChatsCollectionRef(userId), {
        ...data,
        createdAt: serverTimestamp()
    });
    return {
        id: docRef.id,
        ...data
    };
};

export const updateChatSessionTitle = async (userId: string, sessionId: string, newTitle: string): Promise<void> => {
    const docRef = doc(db, 'users', userId, 'chats', sessionId);
    await updateDoc(docRef, { title: newTitle });
};

export const addMessageToSession = async (userId: string, sessionId: string, message: Message): Promise<void> => {
    const docRef = doc(db, 'users', userId, 'chats', sessionId);
    await updateDoc(docRef, {
        messages: arrayUnion(message)
    });
};

export const deleteChatSession = async (userId: string, sessionId: string): Promise<void> => {
    const docRef = doc(db, 'users', userId, 'chats', sessionId);
    await deleteDoc(docRef);
};
