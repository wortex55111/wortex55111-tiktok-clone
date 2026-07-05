import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';
import { useFeed } from '@/context/FeedContext';
import { VideoPost } from '@/types';
import { formatCount } from '@/utils/format';

export default function DiscoverScreen() {
  const router = useRouter();
  const { videos, getUser } = useFeed();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return videos;
    return videos.filter((v) => {
      const author = getUser(v.userId);
      return (
        v.description.toLowerCase().includes(q) ||
        v.music.toLowerCase().includes(q) ||
        author?.username.toLowerCase().includes(q) ||
        author?.displayName.toLowerCase().includes(q)
      );
    });
  }, [query, videos, getUser]);

  const renderItem = ({ item }: { item: VideoPost }) => {
    const author = getUser(item.userId);
    return (
      <Pressable style={styles.card} onPress={() => router.push(`/user/${item.userId}`)}>
        <Image source={{ uri: author?.avatar }} style={styles.thumb} contentFit="cover" />
        <View style={styles.cardOverlay}>
          <View style={styles.viewsRow}>
            <Ionicons name="play" size={13} color="#fff" />
            <Text style={styles.views}>{formatCount(item.likes)}</Text>
          </View>
        </View>
        <Text style={styles.cardDesc} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.cardUser}>@{author?.username}</Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={TikTokColors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search videos, sounds, creators"
          placeholderTextColor={TikTokColors.textMuted}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
        {query ? (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={TikTokColors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(v) => v.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={<Text style={styles.empty}>No results for “{query}”.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: TikTokColors.background },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: TikTokColors.surfaceElevated,
    marginHorizontal: 16,
    marginVertical: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
  },
  searchInput: { flex: 1, color: TikTokColors.text, fontSize: 15 },
  grid: { paddingHorizontal: 12, paddingBottom: 24 },
  row: { gap: 10, marginBottom: 14 },
  card: { flex: 1, gap: 6 },
  thumb: {
    width: '100%',
    aspectRatio: 0.72,
    borderRadius: 8,
    backgroundColor: TikTokColors.surfaceElevated,
  },
  cardOverlay: { position: 'absolute', bottom: 46, left: 8 },
  viewsRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  views: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 3,
  },
  cardDesc: { color: TikTokColors.text, fontSize: 13 },
  cardUser: { color: TikTokColors.textSecondary, fontSize: 12 },
  empty: { color: TikTokColors.textSecondary, textAlign: 'center', marginTop: 40 },
});
