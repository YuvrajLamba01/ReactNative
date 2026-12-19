import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import FloatingCartBar from '../../components/FloatingCartBar';
import type { Category } from '../../types/category';
import { supabase, supabaseMissingConfig } from '../../../utils/supabase';
import { fallbackCategories } from '../../data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    async function loadCategories() {
      setLoading(true);
      setError('');
      if (supabaseMissingConfig || !supabase) {
        if (active) {
          setCategories(fallbackCategories);
          setUsingFallback(true);
          setError('');
          setLoading(false);
        }
        return;
      }
      const { data, error: requestError } = await supabase
        .from('category')
        .select('id,name,image')
        .order('name');
      if (!active) return;
      if (requestError) {
        setCategories(fallbackCategories);
        setUsingFallback(true);
        setError('');
      } else {
        setCategories(
          (data ?? []).map((row) => ({
            id: String(row.id),
            name: String(row.name),
            image: String(row.image),
          })),
        );
      }
      setLoading(false);
    }
    void loadCategories();
    return () => { active = false; };
  }, []);

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={[styles.content, styles.scrollContent]} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Open account profile" onPress={() => router.push('/profile')} style={styles.locationPill}>
            <Text style={styles.locationText}>Account</Text>
          </Pressable>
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

        {usingFallback && (
          <View style={styles.demoBanner}>
            <Text style={styles.demoText}>Demo catalogue active until Supabase tables are configured.</Text>
          </View>
        )}

        {loading ? (
          <View style={styles.stateView}><ActivityIndicator size="small" color="#22543D" /><Text style={styles.stateText}>Loading categories...</Text></View>
        ) : error ? (
          <View style={styles.stateView}><Text style={styles.stateTitle}>Unable to load</Text><Text style={styles.stateText}>{error}</Text></View>
        ) : categories.length === 0 ? (
          <View style={styles.stateView}><Text style={styles.stateTitle}>No categories yet</Text><Text style={styles.stateText}>The catalogue is currently empty.</Text></View>
        ) : (
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} onPress={openCategory} />
            ))}
          </View>
        )}
      </ScrollView>
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7F1' },
  content: { paddingHorizontal: 18, paddingBottom: 32 },
  scrollContent: { paddingBottom: 88 },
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
  demoBanner: { marginBottom: 12, borderRadius: 12, backgroundColor: '#FFF7D6', borderWidth: 1, borderColor: '#E8D994', paddingHorizontal: 12, paddingVertical: 9 },
  demoText: { color: '#725F20', fontSize: 12, textAlign: 'center' },
  stateView: { minHeight: 150, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E6E9E4', padding: 20 },
  stateTitle: { color: '#1C2A20', fontSize: 17, fontWeight: '800', marginBottom: 6 },
  stateText: { color: '#69756C', fontSize: 14, textAlign: 'center', marginTop: 8 },
});
