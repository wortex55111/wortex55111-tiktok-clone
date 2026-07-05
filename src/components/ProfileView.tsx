import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { TikTokColors } from '@/constants/colors';
import { useFeed } from '@/context/FeedContext';
import { User, VideoPost } from '@/types';
import { formatCount } from '@/utils/format';

interface ProfileViewProps {
  user: User;
  isCurrentUser?: boolean;
  isFollowing?: boolean;
  onToggleFollow?: () => void;
  onLogout?: () => void;
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{formatCount(value)}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function ProfileView({
  user,
  isCurrentUser,
  isFollowing,
  onToggleFollow,
  onLogout,
}: ProfileViewProps) {
  const { videos } = useFeed();
  const userVideos = videos.filter((v) => v.userId === user.id);

  const header = (
    <View style={styles.header}>
      {isCurrentUser && onLogout ? (
        <Pressable style={styles.logout} onPress={onLogout} testID="logout-button">
          <Ionicons name="log-out-outline" size={24} color={TikTokColors.text} />
        </Pressable>
      ) : null}
      <Image source={{ uri: user.avatar }} style={styles.avatar} />
      <Text style={styles.displayName}>@{user.username}</Text>

      <View style={styles.stats}>
        <Stat value={user.following} label="Following" />
        <View style={styles.statDivider} />
        <Stat value={user.followers} label="Followers" />
        <View style={styles.statDivider} />
        <Stat value={user.likes} label="Likes" />
      </View>

      {isCurrentUser ? (
        <Pressable style={styles.editButton}>
          <Text style={styles.editText}>Edit profile</Text>
        </Pressable>
      ) : (
        <Pressable
          style={[styles.followButton, isFollowing && styles.followingButton]}
          onPress={onToggleFollow}
          testID="profile-follow">
          <Text style={[styles.followText, isFollowing && styles.followingText]}>
            {isFollowing ? 'Following' : 'Follow'}
          </Text>
        </Pressable>
      )}

      {user.bio ? <Text style={styles.bio}>{user.bio}</Text> : null}
    </View>
  );

  const renderItem = ({ item }: { item: VideoPost }) => (
    <View style={styles.gridItem}>
      <Image source={{ uri: user.avatar }} style={styles.gridThumb} contentFit="cover" />
      <View style={styles.gridViews}>
        <Ionicons name="play" size={12} color="#fff" />
        <Text style={styles.gridViewsText}>{formatCount(item.likes)}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={userVideos}
      keyExtractor={(v) => v.id}
      renderItem={renderItem}
      numColumns={3}
      ListHeaderComponent={header}
      columnWrapperStyle={styles.gridRow}
      contentContainerStyle={styles.content}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="videocam-outline" size={40} color={TikTokColors.textMuted} />
          <Text style={styles.emptyText}>No videos yet</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
  header: { alignItems: 'center', paddingTop: 12, paddingHorizontal: 16, gap: 10 },
  logout: { position: 'absolute', right: 16, top: 12 },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  displayName: { color: TikTokColors.text, fontSize: 18, fontWeight: '700' },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  stat: { alignItems: 'center', paddingHorizontal: 18 },
  statValue: { color: TikTokColors.text, fontSize: 17, fontWeight: '700' },
  statLabel: { color: TikTokColors.textSecondary, fontSize: 13, marginTop: 2 },
  statDivider: { width: 1, height: 20, backgroundColor: TikTokColors.border },
  editButton: {
    borderWidth: 1,
    borderColor: TikTokColors.border,
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 40,
    marginTop: 6,
  },
  editText: { color: TikTokColors.text, fontWeight: '600' },
  followButton: {
    backgroundColor: TikTokColors.primary,
    borderRadius: 6,
    paddingVertical: 9,
    paddingHorizontal: 60,
    marginTop: 6,
  },
  followingButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: TikTokColors.border,
  },
  followText: { color: '#fff', fontWeight: '700' },
  followingText: { color: TikTokColors.text },
  bio: {
    color: TikTokColors.text,
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 20,
    fontSize: 14,
  },
  gridRow: { gap: 2, marginBottom: 2 },
  gridItem: { flex: 1, aspectRatio: 0.72, position: 'relative' },
  gridThumb: { width: '100%', height: '100%', backgroundColor: TikTokColors.surfaceElevated },
  gridViews: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  gridViewsText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 2,
  },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 60, gap: 10 },
  emptyText: { color: TikTokColors.textSecondary },
});
