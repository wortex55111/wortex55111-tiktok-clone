import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { TikTokColors } from '@/constants/colors';

interface ActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label?: string;
  color?: string;
  onPress?: () => void;
  testID?: string;
}

export function ActionButton({ icon, label, color, onPress, testID }: ActionButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress} testID={testID} hitSlop={8}>
      <Ionicons name={icon} size={34} color={color ?? TikTokColors.text} />
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', gap: 4 },
  label: {
    color: TikTokColors.text,
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
  },
});
