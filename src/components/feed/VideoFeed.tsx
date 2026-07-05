import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View, ViewToken } from 'react-native';

import { CommentsSheet } from '@/components/feed/CommentsSheet';
import { VideoItem } from '@/components/feed/VideoItem';
import { TikTokColors } from '@/constants/colors';
import { VideoPost } from '@/types';

interface VideoFeedProps {
  videos: VideoPost[];
  emptyText?: string;
}

const VIEWABILITY_CONFIG = { itemVisiblePercentThreshold: 60 };

export function VideoFeed({ videos, emptyText }: VideoFeedProps) {
  const [height, setHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [commentsFor, setCommentsFor] = useState<VideoPost | null>(null);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    },
    [],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: VideoPost; index: number }) => (
      <VideoItem
        video={item}
        height={height}
        isActive={index === activeIndex && commentsFor === null}
        onOpenComments={setCommentsFor}
      />
    ),
    [height, activeIndex, commentsFor],
  );

  return (
    <View
      style={styles.container}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      {height > 0 ? (
        videos.length > 0 ? (
          <FlatList
            data={videos}
            keyExtractor={(v) => v.id}
            renderItem={renderItem}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            snapToInterval={height}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={VIEWABILITY_CONFIG}
            windowSize={3}
            maxToRenderPerBatch={3}
            initialNumToRender={1}
          />
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{emptyText ?? 'Nothing here yet.'}</Text>
          </View>
        )
      ) : null}

      <CommentsSheet video={commentsFor} onClose={() => setCommentsFor(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: TikTokColors.background },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { color: TikTokColors.textSecondary, fontSize: 15, textAlign: 'center' },
});
