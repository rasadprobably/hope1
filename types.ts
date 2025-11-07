import { User } from 'firebase/auth';

export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  ERROR = 'error'
}

export interface Message {
  role: MessageRole;
  text: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
}

// For passing to firestore
export type NewChatSession = Omit<ChatSession, 'id'>;

export type { User };
