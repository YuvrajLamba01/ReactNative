import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { CartProvider, useCart } from '../context/CartContext';
import { supabase } from '../../utils/supabase';

function AuthenticatedRoot() {
  const { clearCart } = useCart();

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    const subscription = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') {
        void client.auth.startAutoRefresh();
      } else {
        void client.auth.stopAutoRefresh();
      }
    });
    const { data } = client.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') clearCart();
    });
    return () => {
      subscription.remove();
      data.subscription.unsubscribe();
    };
  }, [clearCart]);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" options={{ headerStyle: { backgroundColor: '#F4F7F1' } }} />
      <Stack.Screen name="cart" options={{ title: 'Your Cart', headerStyle: { backgroundColor: '#F4F7F1' } }} />
      <Stack.Screen name="signup" options={{ title: 'Account', headerStyle: { backgroundColor: '#F4F7F1' } }} />
      <Stack.Screen name="profile" options={{ title: 'Profile', headerStyle: { backgroundColor: '#F4F7F1' } }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <AuthenticatedRoot />
    </CartProvider>
  );
}
