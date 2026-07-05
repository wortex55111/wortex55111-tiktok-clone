export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  likes: number;
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: number;
  likes: number;
}

export interface VideoPost {
  id: string;
  userId: string;
  uri: string;
  description: string;
  music: string;
  likes: number;
  shares: number;
  createdAt: number;
  comments: Comment[];
}
