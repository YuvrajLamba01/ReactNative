import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard, { showAddAlert } from '../../components/ProductCard';
import { products, type Product } from '../../data/products';

export default function ExploreScreen() {
  function renderProduct({ item }: { item: Product }) {
    return <ProductCard product={item} onAdd={showAddAlert} />;
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Explore CampusStore</Text>
            <Text style={styles.subtitle}>{products.length} products across campus categories</Text>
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
  subtitle: { color: '#69756C', fontSize: 14, marginTop: 5 },
});
