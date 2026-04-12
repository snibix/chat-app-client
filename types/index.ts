export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isOnline: boolean;
}

export interface Message {
  id: string;
  content: string;
  createdAt: string;
  user: User;
  roomId: string;
}

export interface Room {
  id: string;
  name: string;
  description?: string;
  members: User[];
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
