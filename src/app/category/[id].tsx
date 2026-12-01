import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard, { showAddAlert } from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = category ? products.filter((product) => product.categoryId === id) : [];

  function renderProduct({ item }: { item: Product }) {
    return <ProductCard product={item} onAdd={showAddAlert} />;
  }

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category not found' }} />
        <View style={styles.messageView}>
          <Text style={styles.emoji}>?</Text>
          <Text style={styles.messageTitle}>Category not found</Text>
          <Text style={styles.messageText}>This category ID does not exist. Please use Back to return to Home.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <FlatList
        data={categoryProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyView}>
            <Text style={styles.emptyTitle}>No products in this category yet</Text>
            <Text style={styles.emptyText}>Check back soon for new campus essentials.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  list: { paddingHorizontal: 18, paddingBottom: 24 },
  row: { justifyContent: 'space-between' },
  header: { paddingTop: 18, paddingBottom: 16 },
  title: { color: '#1C2A20', fontSize: 24, fontWeight: '900' },
  count: { color: '#69756C', fontSize: 14, marginTop: 5 },
  messageView: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emoji: { width: 72, height: 72, borderRadius: 36, textAlign: 'center', textAlignVertical: 'center', backgroundColor: '#E5ECE3', color: '#22543D', fontSize: 36, fontWeight: '900', marginBottom: 16 },
  messageTitle: { color: '#1C2A20', fontSize: 22, fontWeight: '900', textAlign: 'center' },
  messageText: { color: '#69756C', fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 8 },
  emptyView: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E6E9E4', padding: 28, marginTop: 10 },
  emptyTitle: { color: '#1C2A20', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  emptyText: { color: '#69756C', fontSize: 14, textAlign: 'center', marginTop: 6 },
});
