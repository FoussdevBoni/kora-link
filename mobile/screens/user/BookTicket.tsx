import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  StatusBar,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ui/ScreenContainer';
import { colors } from '../../utils/colors';
import { Br } from '../../components/ui/Br';
import {  useNavigation, useRoute } from '@react-navigation/native';
import { NavigationProp } from '../../utils/navigation';
import { Service, Ticket } from '../../utils/database';
import { useAuth } from '../../hooks/auth/useAuth';
import useTickets from '../../hooks/tickets/useTickets';
import { Loading } from '../../components/ui/Loading';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';


// Fake Data


const BookTicket: React.FC = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.95));
  const navigation = useNavigation<NavigationProp>()
  const {user} = useAuth()
  const params: any = useRoute().params
  const selectedService: Service = params?.service
 const {tickets , loading } = useTickets({attribute: 'serviceId' , value: selectedService.id})

 const {prestataire: structure , prestataireLoading} =  
  usePrestataire({prestataireId: selectedService.prestataireId})

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);


 

  const handleBack = () => {
    navigation.goBack()
  };

  if (loading || prestataireLoading || !structure) {
    return (
      <ScreenContainer>
        <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Réserver</Text>
        <View style={styles.placeholder} />
      </View>
      
      <Loading 
         size={50}
         message="Veillez patienter"
         color={colors.primary}
        />
      </ScreenContainer>
    )
  }

  return (
    <ScreenContainer>
         <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      
      {/* Header minimaliste */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Réserver</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Contenu principal */}
      <ScrollView showsVerticalScrollIndicator={false}>
          <Animated.View 
        style={[
          styles.content, 
          { 
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}
      >
        {/* Image de la structure */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: structure.profile }}
            style={styles.structureImage}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.3)']}
            style={styles.imageOverlay}
          />
        </View>

        {/* Informations du service */}
        <View style={styles.serviceCard}>
          {/* Header du service */}
          <View style={styles.serviceHeader}>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{selectedService.nom}</Text>
              <Text style={styles.structureName}>{structure.nom}</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={14} color="#64748b" />
                <Text style={styles.locationText}>{structure.adresse}</Text>
              </View>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.priceAmount}>{selectedService.prix.toLocaleString()}</Text>
              <Text style={styles.priceCurrency}>FCFA</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.serviceDescription}>{selectedService.description}</Text>

          {/* Statistiques en temps réel */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons name="people" size={20} color="#3b82f6" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statNumber}>{tickets.length}</Text>
                <Text style={styles.statLabel}>en attente</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons name="time" size={20} color="#10b981" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statNumber}>~{34}</Text>
                <Text style={styles.statLabel}>min d'attente</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons name="timer" size={20} color="#f59e0b" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statNumber}>{23}</Text>
                <Text style={styles.statLabel}>min/consultation</Text>
              </View>
            </View>
          </View>

          {/* Indicateur de file d'attente */}
          <View style={styles.queueIndicator}>
            <View style={styles.queueProgress}>
              <View style={styles.queueProgressBar} />
            </View>
            <Text style={styles.queueText}>
              Vous serez le {tickets.length + 1}ème dans la file
            </Text>
          </View>
        </View>

        {/* Section avantages */}
        <View style={styles.benefitsContainer}>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            <Text style={styles.benefitText}>Pas besoin d'attendre sur place</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            <Text style={styles.benefitText}>Notification en temps réel</Text>
          </View>
          <View style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            <Text style={styles.benefitText}>Annulation gratuite</Text>
          </View>
        </View>
      </Animated.View>
       <Br size={20} />
      </ScrollView>
      {/* Bouton de réservation flottant */}
      <View style={styles.floatingButtonContainer}>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={()=>{
            navigation.navigate("confirm-ticket" , {service: selectedService})
          }}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#3b82f6', '#1d4ed8']}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.buttonContent}>
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonText}>
                  Effectuer le paiement
                </Text>
              </View>
              <View style={styles.buttonIcon}>
                <Ionicons name="arrow-forward" size={24} color="#ffffff" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 15,
    backgroundColor: colors.primary,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
    paddingBottom: 120,
  },
  imageContainer: {
    height: 200,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  structureImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  serviceInfo: {
    flex: 1,
    marginRight: 16,
  },
  serviceName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  structureName: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#64748b',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceAmount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  priceCurrency: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  serviceDescription: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statIconContainer: {
    marginBottom: 8,
  },
  statInfo: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
    textAlign: 'center',
  },
  queueIndicator: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
  },
  queueProgress: {
    height: 4,
    backgroundColor: '#cbd5e1',
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  queueProgressBar: {
    height: '100%',
    width: '30%',
    backgroundColor: '#3b82f6',
    borderRadius: 2,
  },
  queueText: {
    fontSize: 14,
    color: '#1e40af',
    fontWeight: '600',
    textAlign: 'center',
  },
  benefitsContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  benefitText: {
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: 'rgba(248, 250, 252, 0.95)',
    backdropFilter: 'blur(10px)',
  },
  bookButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonGradient: {
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  buttonSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  buttonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default BookTicket;