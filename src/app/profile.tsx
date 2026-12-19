import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import { supabase, supabaseMissingConfig } from '../../utils/supabase';

type ProfileData = { name: string; email: string; createdAt: string };

export default function ProfileScreen() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [signingOut, setSigningOut] = useState(false);
  const mountedRef = useRef(true);

  async function loadProfile() {
    const active = () => mountedRef.current;
    setLoading(true);
    setError('');
    setProfile(null);
    if (supabaseMissingConfig || !supabase) {
      setError('Supabase is not configured.');
      setLoading(false);
      return;
    }
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (!active()) return;
      if (sessionError) {
        setError('The session could not be verified.');
      } else if (!sessionData.session) {
        router.replace('/signup');
        return;
      } else {
        const { data: userData, error: userError } = await supabase.auth.getUser();
        if (!active()) return;
        if (userError) setError('Your session is invalid or expired. Sign in again.');
        else if (userData.user) {
          const name = typeof userData.user.user_metadata?.full_name === 'string'
            ? userData.user.user_metadata.full_name.trim() || 'Campus student'
            : 'Campus student';
          const created = userData.user.created_at
            ? new Date(userData.user.created_at).toLocaleDateString()
            : 'Unavailable';
          setProfile({ name, email: userData.user.email ?? 'Unavailable', createdAt: created });
        }
      }
    } catch {
      if (active()) setError('Offline profile request failed. Check your connection and retry.');
    } finally {
      if (active()) setLoading(false);
    }
  }

  useEffect(() => {
    mountedRef.current = true;
    void loadProfile();
    return () => { mountedRef.current = false; };
  }, []);

  async function signOut() {
    if (!supabase) return setError('Supabase is not configured.');
    setSigningOut(true);
    const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
    setSigningOut(false);
    if (signOutError) {
      setError('Could not sign out. Please try again.');
      return;
    }
    setProfile(null);
    clearCart();
    router.replace('/signup');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      {loading ? (
        <View style={styles.center}><ActivityIndicator color="#22543D" /><Text style={styles.status}>Checking your session...</Text></View>
      ) : error ? (
        <View style={styles.center}><Text style={styles.title}>Profile unavailable</Text><Text style={styles.status}>{error}</Text><Pressable accessibilityRole="button" onPress={loadProfile} style={styles.button}><Text style={styles.buttonText}>Retry / Sign In</Text></Pressable></View>
      ) : profile ? (
        <View style={styles.profile}>
          <View style={styles.avatar}><Text style={styles.initials}>{profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</Text></View>
          <Text style={styles.title}>{profile.name}</Text>
          <Text style={styles.status}>{profile.email}</Text>
          <Text style={styles.meta}>Member since {profile.createdAt}</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/(tabs)')} style={styles.button}><Text style={styles.buttonText}>Return to Home</Text></Pressable>
          <Pressable accessibilityRole="button" disabled={signingOut} onPress={signOut} style={[styles.signOut, signingOut && styles.pressed]}><Text style={styles.signOutText}>{signingOut ? 'Signing out...' : 'Sign Out'}</Text></Pressable>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  profile: { alignItems: 'center', padding: 24 },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: '#DDE8D7', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  initials: { color: '#22543D', fontSize: 30, fontWeight: '900' },
  title: { color: '#1C2A20', fontSize: 22, fontWeight: '900', marginTop: 8 },
  status: { color: '#69756C', fontSize: 14, textAlign: 'center', marginTop: 8 },
  meta: { color: '#69756C', fontSize: 13, marginTop: 6 },
  button: { marginTop: 22, height: 48, minWidth: 180, borderRadius: 14, backgroundColor: '#22543D', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  buttonText: { color: '#FFFFFF', fontWeight: '800' },
  signOut: { marginTop: 12, height: 44, minWidth: 180, borderRadius: 14, borderWidth: 1, borderColor: '#A44A4A', alignItems: 'center', justifyContent: 'center' },
  signOutText: { color: '#A44A4A', fontWeight: '800' },
  pressed: { opacity: 0.7 },
});
