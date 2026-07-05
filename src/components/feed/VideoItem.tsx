import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/components/feed/ActionButton';
import { TikTokColors } from '@/constants/colors';
import { useFeed } from '@/context/FeedContext';
import { VideoPost } from '@/types';
import { formatCount } from '@/utils/format';

interface VideoItemProps {
  video: VideoPost;
  height: number;
  isActive: boolean;
  onOpenComments: (video: VideoPost) => void;
}

export function VideoItem({ video, height, isActive, onOpenComments }: VideoItemProps) {
  const router = useRouter();
  const { getUser, isLiked, isFollowing, toggleLike, toggleFollow } = useFeed();
  const author = getUser(video.userId);
  const liked = isLiked(video.id);
  const following = isFollowing(video.userId);
  const [paused, setPaused] = useState(false);

  const player = useVideoPlayer(video.uri, (p) => {
    p.loop = true;
    p.muted = false;
  });

  useEffect(() => {
    if (isActive && !paused) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, paused, player]);

  const togglePlayback = () => setPaused((prev) => !prev);

  return (
    <View style={[styles.container, { height }]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={togglePlayback}>
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          nativeControls={false}
        />
      </Pressable>

      {paused && isActive ? (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.playOverlay]}>
          <Ionicons name="play" size={70} color="rgba(255,255,255,0.85)" />
        </View>
      ) : null}

      <View style={styles.rail}>
        <Pressable
          style={styles.avatarWrap}
          onPress={() => router.push(`/user/${video.userId}`)}>
          <Image source={{ uri: author?.avatar }} style={styles.avatar} />
          {!following ? (
            <Pressable
              style={styles.followBadge}
              onPress={() => toggleFollow(video.userId)}
              testID={`follow-${video.id}`}>
              <Ionicons name="add" size={16} color="#fff" />
            </Pressable>
          ) : null}
        </Pressable>

        <ActionButton
          icon={liked ? 'heart' : 'heart-outline'}
          color={liked ? TikTokColors.primary : TikTokColors.text}
          label={formatCount(video.likes)}
          onPress={() => toggleLike(video.id)}
          testID={`like-${video.id}`}
        />
        <ActionButton
          icon="chatbubble-ellipses"
          label={formatCount(video.comments.length)}
          onPress={() => onOpenComments(video)}
          testID={`comment-${video.id}`}
        />
        <ActionButton icon="bookmark" label="Save" />
        <ActionButton icon="arrow-redo" label={formatCount(video.shares)} />

        <View style={styles.disc}>
          <Image source={{ uri: author?.avatar }} style={styles.discImage} />
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.username}>@{author?.username ?? 'unknown'}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {video.description}
        </Text>
        <View style={styles.musicRow}>
          <Ionicons name="musical-notes" size={14} color={TikTokColors.text} />
          <Text style={styles.music} numberOfLines={1}>
            {video.music}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', backgroundColor: '#000' },
  playOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rail: {
    position: 'absolute',
    right: 10,
    bottom: 90,
    alignItems: 'center',
    gap: 20,
  },
  avatarWrap: { alignItems: 'center', marginBottom: 4 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#fff',
  },
  followBadge: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: TikTokColors.primary,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disc: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  discImage: { width: 26, height: 26, borderRadius: 13 },
  info: {
    position: 'absolute',
    left: 12,
    right: 80,
    bottom: 92,
    gap: 8,
  },
  username: {
    color: TikTokColors.text,
    fontSize: 17,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
  },
  description: {
    color: TikTokColors.text,
    fontSize: 14,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
  },
  musicRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  music: { color: TikTokColors.text, fontSize: 13, flexShrink: 1 },
});
