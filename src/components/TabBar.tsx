import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/build/react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';

const ICONS: Record<string, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap; label: string }> = {
  index: { active: 'home', inactive: 'home-outline', label: 'Home' },
  discover: { active: 'search', inactive: 'search-outline', label: 'Discover' },
  inbox: { active: 'chatbubble-ellipses', inactive: 'chatbubble-ellipses-outline', label: 'Inbox' },
  profile: { active: 'person', inactive: 'person-outline', label: 'Profile' },
};

function UploadButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable style={styles.uploadWrapper} onPress={onPress} testID="tab-upload">
      <View style={styles.uploadOuter}>
        <View style={[styles.uploadSide, styles.uploadCyan]} />
        <View style={[styles.uploadSide, styles.uploadRed]} />
        <View style={styles.uploadCenter}>
          <Ionicons name="add" size={26} color="#000" />
        </View>
      </View>
    </Pressable>
  );
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (route.name === 'upload') {
          return <UploadButton key={route.key} onPress={onPress} />;
        }

        const config = ICONS[route.name];
        if (!config) return null;

        return (
          <Pressable
            key={route.key}
            style={styles.tab}
            onPress={onPress}
            testID={`tab-${route.name}`}>
            <Ionicons
              name={isFocused ? config.active : config.inactive}
              size={24}
              color={isFocused ? TikTokColors.text : TikTokColors.textSecondary}
            />
            <Text style={[styles.label, isFocused && styles.labelActive]}>{config.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TikTokColors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: TikTokColors.border,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { color: TikTokColors.textSecondary, fontSize: 10, fontWeight: '500' },
  labelActive: { color: TikTokColors.text },
  uploadWrapper: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  uploadOuter: { width: 46, height: 30, alignItems: 'center', justifyContent: 'center' },
  uploadSide: { position: 'absolute', width: 46, height: 30, borderRadius: 9 },
  uploadCyan: { backgroundColor: TikTokColors.accent, left: -4 },
  uploadRed: { backgroundColor: TikTokColors.primary, left: 4 },
  uploadCenter: {
    width: 42,
    height: 30,
    backgroundColor: '#fff',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
