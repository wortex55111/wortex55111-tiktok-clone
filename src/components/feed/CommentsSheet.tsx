import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useFeed } from '@/context/FeedContext';
import { Comment, VideoPost } from '@/types';
import { formatCount, timeAgo } from '@/utils/format';

interface CommentsSheetProps {
  video: VideoPost | null;
  onClose: () => void;
}

export function CommentsSheet({ video, onClose }: CommentsSheetProps) {
  const insets = useSafeAreaInsets();
  const { getUser, addComment } = useFeed();
  const { user } = useAuth();
  const [text, setText] = useState('');

  const submit = () => {
    if (!video || !text.trim() || !user) return;
    const comment: Comment = {
      id: `c-${Date.now()}`,
      userId: user.id,
      text: text.trim(),
      createdAt: Date.now(),
      likes: 0,
    };
    addComment(video.id, comment);
    setText('');
  };

  const comments = video?.comments ?? [];

  const renderItem = ({ item }: { item: Comment }) => {
    const author = getUser(item.userId) ?? user;
    return (
      <View style={styles.commentRow}>
        <Image source={{ uri: author?.avatar }} style={styles.commentAvatar} />
        <View style={styles.commentBody}>
          <Text style={styles.commentUser}>{author?.displayName ?? 'You'}</Text>
          <Text style={styles.commentText}>{item.text}</Text>
          <Text style={styles.commentMeta}>{timeAgo(item.createdAt)}</Text>
        </View>
        <View style={styles.commentLike}>
          <Ionicons name="heart-outline" size={18} color={TikTokColors.textSecondary} />
          <Text style={styles.commentLikeCount}>{formatCount(item.likes)}</Text>
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={video !== null}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.sheetWrap}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>
            {formatCount(comments.length)} comment{comments.length === 1 ? '' : 's'}
          </Text>
          <FlatList
            data={comments}
            keyExtractor={(c) => c.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>No comments yet. Be the first!</Text>
            }
          />
          <View style={[styles.inputRow, { paddingBottom: Math.max(insets.bottom, 10) }]}>
            <TextInput
              style={styles.input}
              placeholder="Add a comment..."
              placeholderTextColor={TikTokColors.textMuted}
              value={text}
              onChangeText={setText}
              onSubmitEditing={submit}
              returnKeyType="send"
            />
            <Pressable onPress={submit} disabled={!text.trim()} testID="submit-comment">
              <Ionicons
                name="arrow-up-circle"
                size={34}
                color={text.trim() ? TikTokColors.primary : TikTokColors.textMuted}
              />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: TikTokColors.overlay },
  sheetWrap: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  sheet: {
    backgroundColor: TikTokColors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    height: '70%',
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: TikTokColors.border,
    marginBottom: 8,
  },
  title: {
    color: TikTokColors.text,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 14,
  },
  list: { paddingHorizontal: 16, paddingBottom: 16, gap: 18 },
  empty: { color: TikTokColors.textSecondary, textAlign: 'center', marginTop: 40 },
  commentRow: { flexDirection: 'row', gap: 10 },
  commentAvatar: { width: 36, height: 36, borderRadius: 18 },
  commentBody: { flex: 1, gap: 2 },
  commentUser: { color: TikTokColors.textSecondary, fontSize: 13, fontWeight: '600' },
  commentText: { color: TikTokColors.text, fontSize: 15 },
  commentMeta: { color: TikTokColors.textMuted, fontSize: 12, marginTop: 2 },
  commentLike: { alignItems: 'center', gap: 2 },
  commentLikeCount: { color: TikTokColors.textSecondary, fontSize: 11 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: TikTokColors.border,
  },
  input: {
    flex: 1,
    backgroundColor: TikTokColors.surfaceElevated,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: TikTokColors.text,
  },
});
