import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\theme';
import { Button, Input } from 'C:\\Users\\91700\\Downloads\\FORGE\\forge\\src\\components\\ui';
import { useAuthStore } from '../../stores';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      login(
        { id: '1', email, name: 'Demo User', avatar: null },
        'demo_token',
        'demo_refresh'
      );
      setLoading(false);
      router.replace('/(tabs)');
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Forge</Text>
          <Text style={styles.tagline}>Forge Your Strongest Self</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={styles.inputSpacing} />
          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.actions}>
          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            fullWidth
          />
          <View style={styles.registerPrompt}>
            <Text style={styles.registerText}>Don't have an account? </Text>
            <Text
              style={styles.registerLink}
              onPress={() => router.push('/register')}
            >
              Sign Up
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing['3xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  logo: {
    ...typography.display.md,
    color: colors.brand.primary,
    marginBottom: spacing.sm,
  },
  tagline: {
    ...typography.body.lg,
    color: colors.text.tertiary,
  },
  form: {
    marginBottom: spacing.xl,
  },
  inputSpacing: {
    height: spacing.md,
  },
  actions: {
    gap: spacing.lg,
  },
  registerPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  registerText: {
    ...typography.body.md,
    color: colors.text.tertiary,
  },
  registerLink: {
    ...typography.body.md,
    color: colors.brand.primary,
    fontWeight: '600',
  },
});
