import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      </View>
      <Text numberOfLines={2} style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 168,
    marginBottom: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 8,
    borderWidth: 1,
    borderColor: '#E6E9E4',
  },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  imageWrap: { height: 112, borderRadius: 12, overflow: 'hidden', backgroundColor: '#DDE8D7' },
  image: { width: '100%', height: '100%' },
  name: { paddingHorizontal: 5, paddingTop: 9, color: '#1C2A20', fontSize: 15, fontWeight: '700' },
});
