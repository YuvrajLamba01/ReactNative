import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../context/CartContext';

export default function FloatingCartBar() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  return (
    <View style={styles.wrap}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View cart with ${totalItems} items and total ${totalAmount.toFixed(2)} rupees`}
        style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
        onPress={() => router.push('/cart')}
      >
        <View>
          <Text style={styles.count}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text>
          <Text style={styles.amount}>₹{totalAmount.toFixed(2)}</Text>
        </View>
        <Text style={styles.action}>View Cart</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 18, right: 18, bottom: 12 },
  bar: { minHeight: 64, borderRadius: 18, backgroundColor: '#22543D', paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', elevation: 6, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  pressed: { opacity: 0.85 },
  count: { color: '#DDE8D7', fontSize: 12, fontWeight: '700' },
  amount: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', marginTop: 2 },
  action: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
});
