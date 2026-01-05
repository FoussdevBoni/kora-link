import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
  SafeAreaView,
  FlatList,
  Image,
  RefreshControl,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ui/ScreenContainer';
import Avatar from '../../components/ui/Avatar';
import StructureItem from '../../components/items/StructureItem';
import usePrestataires from '../../hooks/prestataires/usePrestataires';
import { Categorie, Prestataire } from '../../utils/database';
import CustomModal from '../../components/ui/CustomModal';
import SelectService from '../../components/lists/SelectService';
import { colors } from '../../utils/colors';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../utils/navigation';
import useCategories from '../../hooks/categories/useCategories';
import { Loading } from '../../components/ui/Loading';
import ErrorScreen from '../../components/ui/Error';
import GlobalBottomNav from '../../components/sections/bottom/GlobalBottomNav';
import { Br } from '../../components/ui/Br';

const { width, height } = Dimensions.get('window');

interface Structure extends Prestataire {
}


const HomeScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [structures, setStructures] = useState<Structure[]>([]);
  const [filteredStructures, setFilteredStructures] = useState<Structure[]>([]);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const {prestataires , prestatairesError , prestatairesLoading , getPrestataires} = usePrestataires({})
  const navigation = useNavigation<NavigationProp>()
   const {categories: realCategories , categoriesLoading , categoriesError , getCategories} = useCategories({})
   const onSelect = (structure: Prestataire)=>{
     navigation.navigate('structure-details' , {structure})
     }

  const categories: Categorie[] = [
    {
      id: 'all',
      label: 'Tout',
      logo: `📦`,
      value: 'all'
    },

    ...realCategories
   
  ];



  useEffect(() => {
    setStructures(prestataires);
    setFilteredStructures(prestataires);
    
    // Animation d'entrée
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [prestataires]);

  useEffect(() => {
    filterStructures();
  }, [searchQuery, selectedCategory, structures]);

  const filterStructures = () => {
    let filtered = structures;


    if (selectedCategory !== 'all') {
      filtered = filtered.filter(structure => structure.category === selectedCategory);
      alert(selectedCategory)
    }
    if (searchQuery) {
      filtered = filtered.filter(structure =>
        structure.nom.toLowerCase().includes(searchQuery.toLowerCase())
       
      );
    }

    setFilteredStructures(filtered);
  };

  const renderCategoryItem = ({ item }: { item: Categorie }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.value && styles.selectedCategory,
      ]}
      onPress={() => setSelectedCategory(item.value)}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={selectedCategory === item.value ? ['#667eea', '#764ba2'] : ['#ffffff', '#f8f9fa']}
        style={styles.categoryGradient}
      >
      
        <Text
          style={[
            styles.categoryText,
            { color: selectedCategory === item.value ? '#ffffff' : '#64748b' },
          ]}
        >
         {item.logo} {item.label}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderStructureItem = ({ item, index }: { item: Structure; index: number }) => (
    <Animated.View
      style={[
        styles.structureCard,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
     <StructureItem key={index} onSelect={onSelect}  item={item} />

    </Animated.View>
  );

 const [refreshing , setRefreshing] = useState(false)

 const onRefresh = async ()=>{
   try {
     setRefreshing(true)
     await getPrestataires()
     await getCategories()
     setRefreshing(false)
   } catch (error) {
    Alert.alert("Erreur" , "Une erreur s'est produite")
    setRefreshing(false)
   }
 }

  if (prestatairesLoading || categoriesLoading ) {
    return (
      <Loading size={40} message='Veillez patienter' color={colors.primary} />
    )
  }
   if (prestatairesError || categoriesError ) {
    return (
      <ErrorScreen />
    )
  }

  return (
    <ScreenContainer >
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Header avec gradient */}
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Bonjour 👋</Text>
              <Text style={styles.subtitle}>Où souhaitez-vous vous rendre ?</Text>
            </View>
            <TouchableOpacity style={styles.profileButton}
            onPress={()=>{
              navigation.navigate("notifications")
            }}
            >
              <Ionicons name="notifications" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
          
          {/* Barre de recherche */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#64748b" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher une structure..."
              placeholderTextColor="#64748b"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#64748b" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}
       refreshControl={
      <RefreshControl
       refreshing={refreshing}
       onRefresh={onRefresh}
       colors={['#f97316']} // orange-500 (Android)
       tintColor="#f97316"   // iOS
     />
  }
      >
        {/* Catégories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Catégories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Structures */}
        <View style={styles.structuresSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'all' ? 'Toutes les structures' : 
               categories.find(cat => cat.id === selectedCategory)?.label}
            </Text>
            <Text style={styles.resultCount}>{filteredStructures.length} résultat(s)</Text>
          </View>
          
          <FlatList
            data={filteredStructures}
            renderItem={renderStructureItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.structuresList}
          />
        </View>
        <Br size={50} />
      </ScrollView>


     <GlobalBottomNav color={colors.primary} />
      
    </ScreenContainer>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#cbd5e1',
    fontWeight: '400',
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  categoriesSection: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    marginHorizontal: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  selectedCategory: {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  categoryGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 100,
  },
  categoryText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  structuresSection: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  resultCount: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  structuresList: {
    paddingHorizontal: 20,
  },
  structureCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    overflow: 'hidden',
  },
  structureContent: {
    padding: 20,
  },
  structureHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  structureImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  structureImage: {
    width: 60,
    height: 60,
    borderRadius: 16,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  structureInfo: {
    flex: 1,
  },
  structureNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  structureName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rating: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#92400e',
  },
  structureDetails: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  servicesContainer: {
    marginBottom: 16,
  },
  servicesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  serviceTag: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  serviceText: {
    fontSize: 12,
    color: '#0369a1',
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  reserveButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  reserveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default HomeScreen;