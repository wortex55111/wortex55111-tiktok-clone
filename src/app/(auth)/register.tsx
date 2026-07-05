import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TikTokColors } from '@/constants/colors';
import { useAuth } from '@/context/AuthContext';
import { useFeed } from '@/context/FeedContext';

export default function RegisterScreen() {
  const { register, user } = useAuth();
  const { registerUser } = useFeed();
  const router = useRouter();
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!username.trim() || !password || !displayName.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(username.trim(), displayName.trim(), password);
      router.replace('/(tabs)');
    } catch {
      setError('Could not create account. Try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) registerUser(user);
  }, [user, registerUser]);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <View style={styles.container}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Join and start sharing</Text>

          <TextInput
            style={styles.input}
            placeholder="Display name"
            placeholderTextColor={TikTokColors.textMuted}
            value={displayName}
            onChangeText={setDisplayName}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor={TikTokColors.textMuted}
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={TikTokColors.textMuted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={onSubmit}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Sign up</Text>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/(auth)/login" style={styles.link}>
              Log in
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: TikTokColors.background },
  flex: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 28, justifyContent: 'center', gap: 14 },
  title: {
    color: TikTokColors.text,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: TikTokColors.textSecondary,
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 15,
  },
  input: {
    backgroundColor: TikTokColors.surfaceElevated,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: TikTokColors.text,
    fontSize: 15,
  },
  error: { color: TikTokColors.primary, fontSize: 13 },
  button: {
    backgroundColor: TikTokColors.primary,
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  footerText: { color: TikTokColors.textSecondary },
  link: { color: TikTokColors.primary, fontWeight: '600' },
});
