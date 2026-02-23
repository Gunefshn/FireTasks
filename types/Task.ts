import { Timestamp } from 'firebase/firestore';

export type Task = {
  id: string;
  content: string;
  completed: boolean;
  createdAt: Timestamp | Date | null;
};