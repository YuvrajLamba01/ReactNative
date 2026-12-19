import { Stack, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import type { CartItem } from '../types/cart';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, addToCart, decrementQuantity, removeFromCart, clearCart, totalItems, totalAmount } = useCart();

  function confirmClear() {
    Alert.alert('Clear cart?', 'Remove every item from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  }

  function renderItem({ item }: { item: CartItem }) {
    return (
      <View style={styles.row}>
        <Image source={{ uri: item.product.image }} style={styles.image} />
        <View style={styles.details}>
          <Text numberOfLines={2} style={styles.name}>{item.product.name}</Text>
          <Text style={styles.quantity}>{item.product.quantity}</Text>
          <Text style={styles.unit}>₹{item.product.price.toFixed(2)} each</Text>
          <View style={styles.controls}>
            <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${item.product.name}`} onPress={() => decrementQuantity(item.product.id)} style={styles.control}><Text style={styles.controlText}>−</Text></Pressable>
            <Text style={styles.count}>{item.count}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${item.product.name}`} onPress={() => addToCart(item.product)} style={styles.control}><Text style={styles.controlText}>+</Text></Pressable>
          </View>
        </View>
        <View style={styles.end}>
          <Text style={styles.lineTotal}>₹{(item.product.price * item.count).toFixed(2)}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${item.product.name}`} onPress={() => removeFromCart(item.product.id)}><Text style={styles.remove}>Remove</Text></Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Your Cart' }} />
      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>Browse campus essentials and add a few items.</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/(tabs)')} style={styles.shopButton}><Text style={styles.shopText}>Start Shopping</Text></Pressable>
        </View>
      ) : (
        <>
          <FlatList data={cartItems} renderItem={renderItem} keyExtractor={(item) => item.product.id} contentContainerStyle={styles.list} />
          <View style={styles.footer}>
            <View><Text style={styles.footerLabel}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text><Text style={styles.footerAmount}>₹{totalAmount.toFixed(2)}</Text></View>
            <Pressable accessibilityRole="button" onPress={confirmClear}><Text style={styles.clear}>Clear Cart</Text></Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  list: { padding: 18 },
  row: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E6E9E4', padding: 10, marginBottom: 12 },
  image: { width: 76, height: 76, borderRadius: 12, backgroundColor: '#DDE8D7' },
  details: { flex: 1, marginLeft: 12 },
  name: { color: '#1C2A20', fontSize: 14, fontWeight: '800' },
  quantity: { color: '#758076', fontSize: 12, marginTop: 3 },
  unit: { color: '#69756C', fontSize: 12, marginTop: 3 },
  controls: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  control: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E5ECE3', alignItems: 'center', justifyContent: 'center' },
  controlText: { color: '#22543D', fontSize: 16, fontWeight: '900' },
  count: { width: 28, textAlign: 'center', color: '#1C2A20', fontWeight: '800' },
  end: { alignItems: 'flex-end', justifyContent: 'space-between', paddingLeft: 8 },
  lineTotal: { color: '#1C2A20', fontSize: 14, fontWeight: '900' },
  remove: { color: '#A44A4A', fontSize: 12, fontWeight: '700' },
  footer: { minHeight: 76, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E6E9E4', paddingHorizontal: 18 },
  footerLabel: { color: '#69756C', fontSize: 12 },
  footerAmount: { color: '#1C2A20', fontSize: 20, fontWeight: '900' },
  clear: { color: '#A44A4A', fontWeight: '800' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyTitle: { color: '#1C2A20', fontSize: 22, fontWeight: '900' },
  emptyText: { color: '#69756C', textAlign: 'center', marginTop: 8 },
  shopButton: { marginTop: 18, backgroundColor: '#22543D', borderRadius: 14, height: 48, paddingHorizontal: 24, justifyContent: 'center' },
  shopText: { color: '#FFFFFF', fontWeight: '800' },
});
