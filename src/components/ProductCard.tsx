import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function showAddAlert(product: Product) {
  Alert.alert('Cart coming soon', `${product.name} can be added when cart checkout is available.`);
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
});
