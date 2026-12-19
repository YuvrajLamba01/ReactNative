import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FloatingCartBar from '../../components/FloatingCartBar';
import ProductCard from '../../components/ProductCard';
import type { Product } from '../../types/product';
import { supabase, supabaseMissingConfig } from '../../../utils/supabase';
import { fallbackProducts } from '../../data/products';

type GridRow = Product | { layoutEmpty: true; id: string };

export default function ExploreScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      if (supabaseMissingConfig || !supabase) {
        if (active) { setProducts(fallbackProducts); setLoading(false); }
        return;
      }
      const { data, error: requestError } = await supabase
        .from('products')
        .select('id,name,image,quantity,price,category_id');
      if (!active) return;
      if (requestError) setProducts(fallbackProducts);
      else setProducts((data ?? []).map((row) => ({
        id: String(row.id),
        category_id: String(row.category_id),
        name: String(row.name),
        image: String(row.image),
        quantity: String(row.quantity),
        price: Number(row.price),
      })));
      setLoading(false);
    }
    void loadProducts();
    return () => { active = false; };
  }, []);

  if (loading) return <SafeAreaView style={styles.safeArea}><View style={styles.stateView}><ActivityIndicator color="#22543D" /><Text style={styles.stateText}>Loading products...</Text></View></SafeAreaView>;
  if (error) return <SafeAreaView style={styles.safeArea}><View style={styles.stateView}><Text style={styles.stateTitle}>Unable to load</Text><Text style={styles.stateText}>{error}</Text></View></SafeAreaView>;

  const gridData: GridRow[] = products.length % 2 === 1
    ? [...products, { layoutEmpty: true, id: 'layout-empty' }]
    : products;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <FlatList
        data={gridData}
        renderItem={({ item }) => 'layoutEmpty' in item ? <View style={styles.emptyCard} /> : <ProductCard product={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[styles.list, { paddingBottom: 100 }]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Explore CampusStore</Text>
            <Text style={styles.subtitle}>{products.length} products across campus categories</Text>
          </View>
        }
      />
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  list: { paddingHorizontal: 18, paddingBottom: 24 },
  row: { justifyContent: 'space-between' },
  header: { paddingTop: 18, paddingBottom: 16 },
  title: { color: '#1C2A20', fontSize: 24, fontWeight: '900' },
  subtitle: { color: '#69756C', fontSize: 14, marginTop: 5 },
  emptyCard: { width: '48%' },
  stateView: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  stateTitle: { color: '#1C2A20', fontSize: 18, fontWeight: '800' },
  stateText: { color: '#69756C', fontSize: 14, textAlign: 'center', marginTop: 8 },
});
