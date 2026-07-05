import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';
import { mockUsers } from '@/data/mockData';

interface Activity {
  id: string;
  userId: string;
  type: 'like' | 'follow' | 'comment';
  text: string;
  time: string;
}

const activity: Activity[] = [
  { id: 'a1', userId: 'u2', type: 'like', text: 'liked your video', time: '2m' },
  { id: 'a2', userId: 'u3', type: 'follow', text: 'started following you', time: '18m' },
  { id: 'a3', userId: 'u4', type: 'comment', text: 'commented: “This is fire 🔥”', time: '1h' },
  { id: 'a4', userId: 'u5', type: 'like', text: 'liked your comment', time: '3h' },
  { id: 'a5', userId: 'u2', type: 'follow', text: 'started following you', time: '1d' },
];

const ICONS: Record<Activity['type'], keyof typeof Ionicons.glyphMap> = {
  like: 'heart',
  follow: 'person-add',
  comment: 'chatbubble-ellipses',
};

const ICON_COLORS: Record<Activity['type'], string> = {
  like: TikTokColors.primary,
  follow: TikTokColors.accent,
  comment: '#fff',
};

export default function InboxScreen() {
  const getUser = (id: string) => mockUsers.find((u) => u.id === id);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Inbox</Text>
      <FlatList
        data={activity}
        keyExtractor={(a) => a.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const user = getUser(item.userId);
          return (
            <View style={styles.row}>
              <View>
                <Image source={{ uri: user?.avatar }} style={styles.avatar} />
                <View style={styles.badge}>
                  <Ionicons name={ICONS[item.type]} size={12} color={ICON_COLORS[item.type]} />
                </View>
              </View>
              <View style={styles.body}>
                <Text style={styles.name}>{user?.displayName}</Text>
                <Text style={styles.text}>
                  {item.text} · <Text style={styles.time}>{item.time}</Text>
                </Text>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: TikTokColors.background },
  title: {
    color: TikTokColors.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 12,
  },
  list: { paddingHorizontal: 16, gap: 20, paddingTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    backgroundColor: TikTokColors.surface,
    borderRadius: 10,
    padding: 2,
  },
  body: { flex: 1, gap: 3 },
  name: { color: TikTokColors.text, fontWeight: '700', fontSize: 15 },
  text: { color: TikTokColors.textSecondary, fontSize: 14 },
  time: { color: TikTokColors.textMuted },
});
