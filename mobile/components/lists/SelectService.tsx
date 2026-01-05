import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Image,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Prestataire, Service } from '../../utils/database';
import useServices from '../../hooks/services/useServices';
import ServiceItem from '../items/ServiceItem';

const { width, height } = Dimensions.get('window');

interface Props {
  structure: Prestataire;
  onServiceSelect?: (service: Service) => void;
  onBack?: () => void;
}

const SelectService: React.FC<Props> = ({ structure, onServiceSelect, onBack  }) => {
  const { services, servicesLoading, servicesError , getServices } = useServices({
    attribute: 'prestataireId',
    value: structure.id,
  });
  
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [refreshing , setRefreshing]= useState(false)

  const onRefresh = async ()=>{
    try {
      setRefreshing(true)
      await getServices()
      setRefreshing(false)
    } catch (error) {
      
    }
  }

  useEffect(() => {
    if (services && services.length > 0 && !selectedService) {
      // Sélectionner le premier service actif par défaut
      const firstActiveService = services.find(service => service.isActive);
      if (firstActiveService) {
        setSelectedService(firstActiveService);
      }
    }
  }, [services]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);


  const handleContinue = () => {
    if (selectedService && onServiceSelect) {
      onServiceSelect(selectedService);
    }
  };

 

  if (servicesLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
        <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.header}>
          <View style={styles.headerContent}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Ionicons name="arrow-back" size={24} color="#ffffff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Services disponibles</Text>
            <View style={styles.placeholder} />
          </View>
        </LinearGradient>
        
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text style={styles.loadingText}>Chargement des services...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (servicesError || !services || services.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
        <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.header}>
          <View style={styles.headerContent}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Ionicons name="arrow-back" size={24} color="#ffffff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Services</Text>
            <View style={styles.placeholder} />
          </View>
        </LinearGradient>
        
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#64748b" />
          <Text style={styles.errorTitle}>Aucun service disponible</Text>
          <Text style={styles.errorText}>Cette structure n'a pas encore configuré ses services</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderServiceItem = ({ item }: { item: Service }) => {
   
    
    return (
     <ServiceItem handleServiceSelect={onServiceSelect} item={item} 
      />
    );
  };

  const activeServices = services.filter(service => service.isActive);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Header */}
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Services disponibles</Text>
          <View style={styles.placeholder} />
        </View>
        
        {/* Structure info */}
        <View style={styles.structureInfo}>
          <Text style={styles.structureName}>{structure.nom}</Text>
          <Text style={styles.structureSubtitle}>
            {services.length} service{services.length > 1 ? 's' : ''} • {activeServices.length} disponible{activeServices.length > 1 ? 's' : ''}
          </Text>
        </View>
      </LinearGradient>

      {/* Content */}
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <FlatList
          data={services}
          renderItem={renderServiceItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.servicesList}
          refreshing={refreshing}
           onRefresh={onRefresh}
        />
      </Animated.View>

      {/* Footer avec bouton continuer */}
      {selectedService && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>
              Continuer avec "{selectedService.nom}"
            </Text>
            <Ionicons name="arrow-forward" size={20} color="#ffffff" />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  placeholder: {
    width: 40,
  },
  structureInfo: {
    paddingHorizontal: 20,
  },
  structureName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  structureSubtitle: {
    fontSize: 14,
    color: '#cbd5e1',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  servicesList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  selectedServiceCard: {
    borderColor: '#3b82f6',
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  disabledServiceCard: {
    backgroundColor: '#f1f5f9',
    opacity: 0.6,
  },
  serviceContent: {
    padding: 16,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  serviceInfo: {
    flex: 1,
    marginRight: 12,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  disabledText: {
    color: '#94a3b8',
  },
  selectedIndicator: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 4,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waitingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  waitingText: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  disabledBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  disabledBadgeText: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 40,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  errorText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  continueButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
});

export default SelectService;