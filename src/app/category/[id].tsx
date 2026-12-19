import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FloatingCartBar from '../../../src/components/FloatingCartBar';
import ProductCard from '../../../src/components/ProductCard';
import type { Category } from '../../../src/types/category';
import type { Product } from '../../../src/types/product';
import { supabase, supabaseMissingConfig } from '../../../utils/supabase';
import { fallbackCategories } from '../../../src/data/categories';
import { fallbackProducts } from '../../../src/data/products';

type GridRow = Product | { layoutEmpty: true; id: string };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setCategory(null);
    setProducts([]);
    setError('');
    setLoading(true);

    async function loadCategory() {
      if (!id) return;
      if (supabaseMissingConfig || !supabase) {
        if (active) {
          const demoCategory = fallbackCategories.find((item) => item.id === id);
          setCategory(demoCategory ?? null);
          setProducts(demoCategory ? fallbackProducts.filter((item) => item.category_id === demoCategory.id) : []);
          setLoading(false);
        }
        return;
      }
      const categoryId = Number(id);
      if (!Number.isInteger(categoryId) || categoryId < 1) {
        if (active) setLoading(false);
        return;
      }
      try {
        const demoCategory = fallbackCategories.find((item) => item.id === id);
        if (demoCategory) {
          if (active) {
            setCategory(demoCategory);
            setProducts(fallbackProducts.filter((item) => item.category_id === demoCategory.id));
            setLoading(false);
          }
          return;
        }
        const [categoryResult, productsResult] = await Promise.all([
          supabase.from('category').select('id,name,image').eq('id', categoryId).maybeSingle(),
          supabase.from('products').select('id,name,image,quantity,price,category_id').eq('category_id', categoryId),
        ]);
        if (!active) return;
        if (categoryResult.error || productsResult.error) {
          const demoCategory = fallbackCategories.find((item) => item.id === id);
          if (demoCategory) {
            setCategory(demoCategory);
            setProducts(fallbackProducts.filter((item) => item.category_id === demoCategory.id));
          } else {
            setError('Could not load this category. Check your connection and try again.');
          }
        } else {
          if (categoryResult.data) {
            setCategory({
              id: String(categoryResult.data.id),
              name: String(categoryResult.data.name),
              image: String(categoryResult.data.image),
            });
          }
          setProducts(
            (productsResult.data ?? []).map((row) => ({
              id: String(row.id),
              category_id: String(row.category_id),
              name: String(row.name),
              image: String(row.image),
              quantity: String(row.quantity),
              price: Number(row.price),
            })),
          );
        }
      } catch {
        if (active) {
          const demoCategory = fallbackCategories.find((item) => item.id === id);
          if (demoCategory) {
            setCategory(demoCategory);
            setProducts(fallbackProducts.filter((item) => item.category_id === demoCategory.id));
          } else {
            setError('Could not load this category. Please check your network.');
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadCategory();
    return () => { active = false; };
  }, [id]);

  const isFallbackId = fallbackCategories.some((item) => item.id === id);
  if (!isFallbackId && (!Number.isInteger(Number(id)) || Number(id) < 1)) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category not found' }} />
        <View style={styles.messageView}><Text style={styles.messageTitle}>Category not found</Text><Text style={styles.messageText}>This category ID does not exist.</Text></View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Loading category' }} />
        <View style={styles.messageView}><ActivityIndicator color="#22543D" /><Text style={styles.messageText}>Loading category...</Text></View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Request error' }} />
        <View style={styles.messageView}><Text style={styles.messageTitle}>Unable to load</Text><Text style={styles.messageText}>{error}</Text></View>
      </SafeAreaView>
    );
  }

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category not found' }} />
        <View style={styles.messageView}><Text style={styles.messageTitle}>Category not found</Text><Text style={styles.messageText}>This category ID does not exist.</Text></View>
      </SafeAreaView>
    );
  }

  const gridData: GridRow[] = products.length % 2 === 1
    ? [...products, { layoutEmpty: true, id: `empty-${id}` }]
    : products;

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={gridData}
        renderItem={({ item }) => 'layoutEmpty' in item
          ? <View style={styles.emptyCard} />
          : <ProductCard product={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[styles.list, { paddingBottom: 100 }]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>{products.length} {products.length === 1 ? 'product' : 'products'}</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyView}><Text style={styles.emptyTitle}>No products in this category yet</Text><Text style={styles.emptyText}>Check back soon for new campus essentials.</Text></View>
        }
      />
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  list: { paddingHorizontal: 18 },
  row: { justifyContent: 'space-between' },
  header: { paddingTop: 18, paddingBottom: 16 },
  title: { color: '#1C2A20', fontSize: 24, fontWeight: '900' },
  count: { color: '#69756C', fontSize: 14, marginTop: 5 },
  emptyCard: { width: '48%' },
  messageView: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  messageTitle: { color: '#1C2A20', fontSize: 22, fontWeight: '900', textAlign: 'center' },
  messageText: { color: '#69756C', fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 12 },
  emptyView: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E6E9E4', padding: 28, marginTop: 10 },
  emptyTitle: { color: '#1C2A20', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  emptyText: { color: '#69756C', fontSize: 14, textAlign: 'center', marginTop: 6 },
});
