import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase, supabaseMissingConfig } from '../../utils/supabase';

type Mode = 'signup' | 'signin';

export default function SignupScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  function switchMode(next: Mode) {
    setMode(next);
    setPassword('');
    setConfirmPassword('');
    setError('');
    setMessage('');
  }

  async function submit() {
    setError('');
    setMessage('');
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    if (mode === 'signup' && !cleanName) return setError('Full name is required.');
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return setError('Enter a valid email address.');
    if (!password) return setError('Password is required.');
    if (mode === 'signup' && password.length < 8) return setError('Password must be at least 8 characters.');
    if (mode === 'signup' && password !== confirmPassword) return setError('Passwords do not match.');
    if (supabaseMissingConfig || !supabase) return setError('Supabase is not configured. Add the public environment variables.');

    setPending(true);
    try {
      const result = mode === 'signup'
        ? await supabase.auth.signUp({ email: cleanEmail, password, options: { data: { full_name: cleanName } } })
        : await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      if (result.error) {
        setError(result.error.message || 'Authentication failed.');
      } else if (!result.data.session) {
        setPassword('');
        setConfirmPassword('');
        setMessage('Account created. Email confirmation is required before sign-in.');
      } else {
        setPassword('');
        setConfirmPassword('');
        router.replace('/profile');
      }
    } catch {
      setError('Network request failed. Check your connection and try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.switch}>
            <Pressable onPress={() => switchMode('signup')} style={[styles.switchButton, mode === 'signup' && styles.active]}><Text style={[styles.switchText, mode === 'signup' && styles.activeText]}>Sign Up</Text></Pressable>
            <Pressable onPress={() => switchMode('signin')} style={[styles.switchButton, mode === 'signin' && styles.active]}><Text style={[styles.switchText, mode === 'signin' && styles.activeText]}>Sign In</Text></Pressable>
          </View>
          {mode === 'signup' && <TextInput value={fullName} onChangeText={setFullName} placeholder="Full name" autoCapitalize="words" style={styles.input} accessibilityLabel="Full name" />}
          <TextInput value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" style={styles.input} accessibilityLabel="Email" />
          <TextInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry style={styles.input} accessibilityLabel="Password" />
          {mode === 'signup' && <TextInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Confirm password" secureTextEntry style={styles.input} accessibilityLabel="Confirm password" />}
          {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
          {!!message && <Text style={styles.success}>{message}</Text>}
          <Pressable accessibilityRole="button" disabled={pending} onPress={submit} style={({ pressed }) => [styles.submit, (pressed || pending) && styles.pressed]}>
            {pending ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.submitText}>{mode === 'signup' ? 'Create Account' : 'Sign In'}</Text>}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' }, flex: { flex: 1 },
  content: { padding: 18 }, switch: { flexDirection: 'row', backgroundColor: '#E5ECE3', borderRadius: 14, padding: 4, marginBottom: 18 },
  switchButton: { flex: 1, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 10 }, active: { backgroundColor: '#22543D' },
  switchText: { color: '#69756C', fontWeight: '800' }, activeText: { color: '#FFFFFF' },
  input: { height: 52, backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#DDE3DA', paddingHorizontal: 16, marginBottom: 12, color: '#1C2A20' },
  error: { color: '#A44A4A', fontSize: 13, marginBottom: 10 }, success: { color: '#22543D', fontSize: 13, marginBottom: 10 },
  submit: { height: 52, borderRadius: 14, backgroundColor: '#22543D', alignItems: 'center', justifyContent: 'center' }, pressed: { opacity: 0.75 }, submitText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
});
