import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileView } from '@/components/ProfileView';
import { TikTokColors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useFeed } from '@/context/FeedContext';

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user: currentUser } = useAuth();
  const { getUser, isFollowing, toggleFollow } = useFeed();

  const user = getUser(id);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="chevron-back" size={26} color={TikTokColors.text} />
        </Pressable>
        <Text style={styles.topTitle}>{user ? `@${user.username}` : 'Profile'}</Text>
        <View style={{ width: 26 }} />
      </View>

      {user ? (
        <ProfileView
          user={user}
          isCurrentUser={currentUser?.id === user.id}
          isFollowing={isFollowing(user.id)}
          onToggleFollow={() => toggleFollow(user.id)}
        />
      ) : (
        <View style={styles.missing}>
          <Text style={styles.missingText}>User not found.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: TikTokColors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  topTitle: { color: TikTokColors.text, fontSize: 16, fontWeight: '700' },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  missingText: { color: TikTokColors.textSecondary },
});
