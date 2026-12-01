import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationPill}>
            <Text style={styles.locationText}>North Campus</Text>
          </View>
        </View>

        <View style={styles.searchArea}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#8B948C"
            style={styles.searchInput}
            accessibilityLabel="Search campus items"
          />
          {searchQuery.trim().length > 0 && (
            <View style={styles.searchPreviewRow}>
              <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
              <Pressable accessibilityRole="button" onPress={() => setSearchQuery('')}>
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            </View>
          )}
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>Everything you need for classes, hostel, and everyday campus life.</Text>
        </View>

        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={openCategory} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  content: { paddingHorizontal: 18, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18 },
  brand: { color: '#1C2A20', fontSize: 28, fontWeight: '900', letterSpacing: -0.6 },
  tagline: { color: '#69756C', fontSize: 14, marginTop: 3 },
  locationPill: { backgroundColor: '#DDE8D7', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  locationText: { color: '#22543D', fontSize: 12, fontWeight: '700' },
  searchArea: { marginBottom: 22 },
  searchInput: { height: 52, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE3DA', paddingHorizontal: 16, color: '#1C2A20', fontSize: 15 },
  searchPreviewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingHorizontal: 4 },
  searchPreview: { color: '#69756C', fontSize: 13, flex: 1 },
  clearText: { color: '#22543D', fontWeight: '800', fontSize: 13 },
  sectionHeading: { marginBottom: 14 },
  sectionTitle: { color: '#1C2A20', fontSize: 21, fontWeight: '800' },
  sectionIntro: { color: '#69756C', fontSize: 14, lineHeight: 20, marginTop: 5 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
