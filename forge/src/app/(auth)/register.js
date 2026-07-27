import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '../../theme';
import { Button, Input } from '../../components/ui';
import { useAuthStore } from '../../stores';

export default function RegisterScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    setTimeout(() => {
      login(
        { id: '1', email, name, avatar: null },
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
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Start your fitness journey today</Text>
        </View>

        <View style={styles.form}>
          <Input label="Full Name" placeholder="Your name" value={name} onChangeText={setName} />
          <View style={styles.inputSpacing} />
          <Input
            label="Email"
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={styles.inputSpacing} />
          <Input
            label="Password"
            placeholder="Min 8 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <View style={styles.inputSpacing} />
          <Input
            label="Confirm Password"
            placeholder="Repeat password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.actions}>
          <Button title="Create Account" onPress={handleRegister} loading={loading} fullWidth />
          <View style={styles.loginPrompt}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <Text style={styles.loginLink} onPress={() => router.push('/login')}>
              Sign In
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing['3xl'] },
  header: { alignItems: 'center', marginBottom: spacing['3xl'] },
  title: { ...typography.heading.xl, color: colors.text.primary, marginBottom: spacing.sm },
  subtitle: { ...typography.body.lg, color: colors.text.tertiary },
  form: { marginBottom: spacing.xl },
  inputSpacing: { height: spacing.md },
  actions: { gap: spacing.lg },
  loginPrompt: { flexDirection: 'row', justifyContent: 'center' },
  loginText: { ...typography.body.md, color: colors.text.tertiary },
  loginLink: { ...typography.body.md, color: colors.brand.primary, fontWeight: '600' },
});
