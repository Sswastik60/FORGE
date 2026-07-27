import { Redirect } from 'expo-router';
import { useAuthStore } from '../stores';

export default function Index() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <Redirect href="/(tabs)/dashboard" /> : <Redirect href="/login" />;
}
