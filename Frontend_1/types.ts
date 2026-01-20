
export type Page = 'landing' | 'auth' | 'dashboard' | 'history' | 'chat' | 'toolkit' | 'profile';

export interface User {
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: 'Happy' | 'Sad' | 'Stressed' | 'Tired';
  note: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export enum MoodColor {
  Happy = '#7BC8A4',
  Sad = '#8FB9A8',
  Stressed = '#C9DAD6',
  Tired = '#A0AEC0'
}
