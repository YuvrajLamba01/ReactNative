import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/product';

type ProductCardProps = { product: Product };

export default function ProductCard({ product }: ProductCardProps) {
  const { getProductCount, addToCart, decrementQuantity } = useCart();
  const count = getProductCount(product.id);

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          {count === 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}
              onPress={() => addToCart(product)}
              style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            >
              <Text style={styles.addText}>ADD</Text>
            </Pressable>
          ) : (
            <View style={styles.quantityControls}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${product.name}`} onPress={() => decrementQuantity(product.id)} style={styles.controlButton}>
                <Text style={styles.controlText}>−</Text>
              </Pressable>
              <Text accessibilityLabel={`${count} selected`} style={styles.count}>{count}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${product.name}`} onPress={() => addToCart(product)} style={styles.controlButton}>
                <Text style={styles.controlText}>+</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E6E9E4',
  },
  image: { width: '100%', height: 118, backgroundColor: '#DDE8D7' },
  body: { padding: 10 },
  name: { minHeight: 38, color: '#1C2A20', fontSize: 14, fontWeight: '700', lineHeight: 18 },
  quantity: { color: '#758076', fontSize: 12, marginTop: 4 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  price: { color: '#1C2A20', fontSize: 16, fontWeight: '800' },
  addButton: { minWidth: 52, height: 32, borderRadius: 16, backgroundColor: '#22543D', alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
  addText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  quantityControls: { height: 32, flexDirection: 'row', alignItems: 'center', borderRadius: 16, backgroundColor: '#E5ECE3', overflow: 'hidden' },
  controlButton: { width: 30, height: 32, alignItems: 'center', justifyContent: 'center' },
  controlText: { color: '#22543D', fontSize: 18, fontWeight: '900' },
  count: { minWidth: 22, textAlign: 'center', color: '#1C2A20', fontSize: 13, fontWeight: '800' },
});
