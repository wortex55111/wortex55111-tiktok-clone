import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { VideoFeed } from '@/components/feed/VideoFeed';
import { TikTokColors } from '@/constants/colors';
import { useFeed } from '@/context/FeedContext';

type Tab = 'following' | 'forYou';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { videos, followedIds } = useFeed();
  const [tab, setTab] = useState<Tab>('forYou');

  const followingVideos = useMemo(
    () => videos.filter((v) => followedIds.has(v.userId)),
    [videos, followedIds],
  );

  const data = tab === 'forYou' ? videos : followingVideos;

  return (
    <View style={styles.container}>
      <VideoFeed
        videos={data}
        emptyText={
          tab === 'following'
            ? 'Follow creators to see their videos here.'
            : 'No videos yet.'
        }
      />

      <View style={[styles.header, { top: insets.top + 6 }]} pointerEvents="box-none">
        <Pressable onPress={() => setTab('following')}>
          <Text style={[styles.tabText, tab === 'following' && styles.tabActive]}>
            Following
          </Text>
        </Pressable>
        <View style={styles.divider} />
        <Pressable onPress={() => setTab('forYou')}>
          <Text style={[styles.tabText, tab === 'forYou' && styles.tabActive]}>For You</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TikTokColors.background },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  tabText: {
    color: TikTokColors.textSecondary,
    fontSize: 17,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
  },
  tabActive: { color: TikTokColors.text, fontWeight: '800' },
  divider: { width: 1, height: 14, backgroundColor: TikTokColors.textMuted },
});
