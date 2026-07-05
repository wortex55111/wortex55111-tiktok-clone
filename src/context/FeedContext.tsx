import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { mockUsers, mockVideos } from '@/data/mockData';
import { Comment, User, VideoPost } from '@/types';

interface FeedContextValue {
  videos: VideoPost[];
  users: User[];
  likedIds: Set<string>;
  followedIds: Set<string>;
  getUser: (id: string) => User | undefined;
  isLiked: (videoId: string) => boolean;
  isFollowing: (userId: string) => boolean;
  toggleLike: (videoId: string) => void;
  toggleFollow: (userId: string) => void;
  addComment: (videoId: string, comment: Comment) => void;
  addVideo: (video: VideoPost) => void;
  registerUser: (user: User) => void;
}

const FeedContext = createContext<FeedContextValue | undefined>(undefined);

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [videos, setVideos] = useState<VideoPost[]>(mockVideos);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());

  const getUser = useCallback((id: string) => users.find((u) => u.id === id), [users]);

  const isLiked = useCallback((videoId: string) => likedIds.has(videoId), [likedIds]);
  const isFollowing = useCallback((userId: string) => followedIds.has(userId), [followedIds]);

  const toggleLike = useCallback((videoId: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      const liked = next.has(videoId);
      if (liked) next.delete(videoId);
      else next.add(videoId);
      setVideos((vids) =>
        vids.map((v) => (v.id === videoId ? { ...v, likes: v.likes + (liked ? -1 : 1) } : v)),
      );
      return next;
    });
  }, []);

  const toggleFollow = useCallback((userId: string) => {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      const following = next.has(userId);
      if (following) next.delete(userId);
      else next.add(userId);
      setUsers((us) =>
        us.map((u) =>
          u.id === userId ? { ...u, followers: u.followers + (following ? -1 : 1) } : u,
        ),
      );
      return next;
    });
  }, []);

  const addComment = useCallback((videoId: string, comment: Comment) => {
    setVideos((vids) =>
      vids.map((v) => (v.id === videoId ? { ...v, comments: [comment, ...v.comments] } : v)),
    );
  }, []);

  const addVideo = useCallback((video: VideoPost) => {
    setVideos((vids) => [video, ...vids]);
  }, []);

  const registerUser = useCallback((user: User) => {
    setUsers((us) => (us.some((u) => u.id === user.id) ? us : [user, ...us]));
  }, []);

  const value = useMemo(
    () => ({
      videos,
      users,
      likedIds,
      followedIds,
      getUser,
      isLiked,
      isFollowing,
      toggleLike,
      toggleFollow,
      addComment,
      addVideo,
      registerUser,
    }),
    [
      videos,
      users,
      likedIds,
      followedIds,
      getUser,
      isLiked,
      isFollowing,
      toggleLike,
      toggleFollow,
      addComment,
      addVideo,
      registerUser,
    ],
  );

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const ctx = useContext(FeedContext);
  if (!ctx) throw new Error('useFeed must be used within a FeedProvider');
  return ctx;
}
