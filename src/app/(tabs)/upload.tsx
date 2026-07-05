import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useFeed } from '@/context/FeedContext';
import { VideoPost } from '@/types';

export default function UploadScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { addVideo } = useFeed();
  const [uri, setUri] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [posting, setPosting] = useState(false);

  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  const pickVideo = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow media access to select a video.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      quality: 1,
    });
    if (!result.canceled && result.assets.length > 0) {
      setUri(result.assets[0].uri);
    }
  };

  const post = () => {
    if (!uri || !user) {
      Alert.alert('Select a video', 'Please pick a video before posting.');
      return;
    }
    setPosting(true);
    const video: VideoPost = {
      id: `v-${Date.now()}`,
      userId: user.id,
      uri,
      description: description.trim() || 'New post 🎬',
      music: `original sound - ${user.displayName}`,
      likes: 0,
      shares: 0,
      createdAt: Date.now(),
      comments: [],
    };
    addVideo(video);
    setPosting(false);
    setUri(null);
    setDescription('');
    router.push('/(tabs)/profile');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Upload</Text>

      <Pressable style={styles.picker} onPress={pickVideo}>
        {uri ? (
          <VideoView
            player={player}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            nativeControls={false}
          />
        ) : (
          <View style={styles.pickerPlaceholder}>
            <Ionicons name="cloud-upload-outline" size={48} color={TikTokColors.textSecondary} />
            <Text style={styles.pickerText}>Tap to select a video</Text>
          </View>
        )}
      </Pressable>

      <TextInput
        style={styles.input}
        placeholder="Describe your video... #hashtags"
        placeholderTextColor={TikTokColors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.actions}>
        {uri ? (
          <Pressable style={styles.secondary} onPress={() => setUri(null)}>
            <Text style={styles.secondaryText}>Remove</Text>
          </Pressable>
        ) : null}
        <Pressable
          style={[styles.button, (!uri || posting) && styles.buttonDisabled]}
          onPress={post}
          disabled={!uri || posting}
          testID="post-button">
          <Text style={styles.buttonText}>Post</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: TikTokColors.background, paddingHorizontal: 16 },
  title: {
    color: TikTokColors.text,
    fontSize: 22,
    fontWeight: '800',
    marginVertical: 12,
    textAlign: 'center',
  },
  picker: {
    height: 320,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: TikTokColors.surfaceElevated,
    borderWidth: 1,
    borderColor: TikTokColors.border,
  },
  pickerPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  pickerText: { color: TikTokColors.textSecondary, fontSize: 15 },
  input: {
    backgroundColor: TikTokColors.surfaceElevated,
    borderRadius: 10,
    padding: 14,
    color: TikTokColors.text,
    fontSize: 15,
    marginTop: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  secondary: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: TikTokColors.border,
  },
  secondaryText: { color: TikTokColors.text, fontWeight: '600' },
  button: {
    flex: 2,
    backgroundColor: TikTokColors.primary,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
