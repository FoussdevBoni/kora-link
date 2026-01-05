import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import useServices from '../../hooks/services/useServices';
import GoBackHeader from '../../components/header/GoBackHeader';
import ScreenContainer from '../../components/ui/ScreenContainer';
import ServiceItem from '../../components/items/ServiceItem';
import { NavigationProp } from '../../utils/navigation';

const { width } = Dimensions.get('window');

export interface JourDisponible {
  id: string;
  jour: string;
  heureDebut: string;
  heureFin: string;
  actif: boolean;
}

export interface DateFerie {
  id: string;
  nom: string;
  date: string;
  recurring?: boolean;
}
  
export interface Prestataire {
  pays?: string;
  nom?: string;
  ville?: string,
  profile?: string;
  likes?: number,
  reviews?: string[],
  rating?: number,
  date?: string,
  location: any,
  id?: any, 
  adresse: string,
  tel?: string,
  whatsapp?: string,
  email: string;
  password?: string,
  statut: 'En attente' | 'Accepté' | 'Refusé';
  about?: string,
  category?: string;
  role?: 'admin' | 'prestataire',
  datesFeries: DateFerie[] | [],
  joursDisponibles: JourDisponible[] | [],
  isOpen?: boolean,
  inPause: boolean
}



export interface Disponibility {
  start: string,
  end: string
}
  
export interface Service {
  id: string;
  prestataireId: string;
  nom: string;
  description?: string;
  isActive: boolean;
  category: string,
  disponibilities: Disponibility[],
  livraisonTime: string, 
  prix: number,
  inPause?: boolean,
  rating?: number,
  reviews: string[],
  isPayant: boolean
}

export default function StructureDetails() {
  const route = useRoute()
  const params: any = route.params
  const navigation = useNavigation<NavigationProp>()
  const structure: Prestataire = params.structure
  const {services, servicesLoading} = useServices({attribute: 'prestataireId', value: structure.id})
 const onServiceSelect = (service: Service)=>{
    navigation.navigate('service-details' , {service})
 }
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={[styles.star, i <= rating ? styles.starFilled : styles.starEmpty]}>
          ★
        </Text>
      );
    }
    return stars;
  };

  const renderStatusBadge = () => {
    if (structure.inPause) {
      return <View style={[styles.statusBadge, styles.pauseBadge]}><Text style={styles.statusText}>En pause</Text></View>;
    }
    if (structure.isOpen) {
      return <View style={[styles.statusBadge, styles.openBadge]}><Text style={styles.statusText}>Ouvert</Text></View>;
    }
    return <View style={[styles.statusBadge, styles.closedBadge]}><Text style={styles.statusText}>Fermé</Text></View>;
  };



  const renderSchedule = () => {
    const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    
    return (
      <View style={styles.scheduleContainer}>
        <Text style={styles.sectionTitle}>Horaires d'ouverture</Text>
        <View style={styles.scheduleList}>
          {jours.map((jour, index) => {
            const jourDisponible = structure.joursDisponibles.find((j: JourDisponible)=> j.jour.toLowerCase() === jour.toLowerCase());
            return (
              <View key={index} style={styles.scheduleItem}>
                <Text style={styles.scheduleDay}>{jour}</Text>
                <Text style={[styles.scheduleTime, !jourDisponible?.actif && styles.closed]}>
                  {jourDisponible?.actif ? `${jourDisponible.heureDebut} - ${jourDisponible.heureFin}` : 'Fermé'}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer>
      <GoBackHeader title={structure.nom} />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header de la structure */}
        <View style={styles.headerSection}>
          <View style={styles.profileContainer}>
            <View style={styles.avatarContainer}>
              {structure.profile ? (
                <Image source={{ uri: structure.profile }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{structure.nom?.charAt(0)}</Text>
                </View>
              )}
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.structureName}>{structure.nom}</Text>
              <Text style={styles.category}>{structure.category}</Text>
              <View style={styles.locationContainer}>
                <Text style={styles.locationIcon}>📍</Text>
                <Text style={styles.location}>{structure.ville}, {structure.pays}</Text>
              </View>
            </View>
            {renderStatusBadge()}
          </View>

          {/* Rating et Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.ratingContainer}>
                {renderStars(structure.rating || 0)}
              </View>
              <Text style={styles.ratingText}>
                {structure.rating ? `${structure.rating}/5` : 'Pas de note'}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{structure.likes || 0}</Text>
              <Text style={styles.statLabel}>J'aime</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{structure.reviews?.length || 0}</Text>
              <Text style={styles.statLabel}>Avis</Text>
            </View>
          </View>
        </View>

        {/* À propos */}
        {structure.about && (
          <View style={styles.aboutSection}>
            <Text style={styles.sectionTitle}>À propos</Text>
            <Text style={styles.aboutText}>{structure.about}</Text>
          </View>
        )}

        {/* Contact */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📍</Text>
              <Text style={styles.contactText}>{structure.adresse}</Text>
            </View>
            {structure.tel && (
              <TouchableOpacity style={styles.contactItem}>
                <Text style={styles.contactIcon}>📞</Text>
                <Text style={styles.contactText}>{structure.tel}</Text>
              </TouchableOpacity>
            )}
            {structure.whatsapp && (
              <TouchableOpacity style={styles.contactItem}>
                <Text style={styles.contactIcon}>💬</Text>
                <Text style={styles.contactText}>{structure.whatsapp}</Text>
              </TouchableOpacity>
            )}
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>✉️</Text>
              <Text style={styles.contactText}>{structure.email}</Text>
            </View>
          </View>
        </View>

        {/* Horaires */}
        {structure.joursDisponibles?.length > 0 && renderSchedule()}

        {/* Services */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Services disponibles</Text>
          {servicesLoading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Chargement des services...</Text>
            </View>
          ) : services.length > 0 ? (
            <View style={styles.servicesList}>
              {services.map((service)=>{
                return (
                  <ServiceItem key={service.id}  item={service} handleServiceSelect={(service)=>{
                    onServiceSelect(service)
                  }} />
                )
              })}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Aucun service disponible pour le moment</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    marginRight: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerInfo: {
    flex: 1,
  },
  structureName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 5,
  },
  category: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    marginRight: 5,
  },
  location: {
    fontSize: 14,
    color: '#6c757d',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  openBadge: {
    backgroundColor: '#d4edda',
  },
  closedBadge: {
    backgroundColor: '#f8d7da',
  },
  pauseBadge: {
    backgroundColor: '#fff3cd',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#495057',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  statItem: {
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  star: {
    fontSize: 16,
    marginHorizontal: 1,
  },
  starFilled: {
    color: '#ffc107',
  },
  starEmpty: {
    color: '#e9ecef',
  },
  ratingText: {
    fontSize: 12,
    color: '#6c757d',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
  },
  aboutSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 15,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#495057',
  },
  contactSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 10,
  },
  contactInfo: {
    gap: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIcon: {
    marginRight: 10,
    fontSize: 16,
  },
  contactText: {
    fontSize: 16,
    color: '#495057',
    flex: 1,
  },
  scheduleContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 10,
  },
  scheduleList: {
    gap: 10,
  },
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  scheduleDay: {
    fontSize: 16,
    color: '#212529',
    fontWeight: '500',
  },
  scheduleTime: {
    fontSize: 16,
    color: '#28a745',
    fontWeight: '500',
  },
  closed: {
    color: '#dc3545',
  },
  servicesSection: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 20,
  },
  servicesList: {
    gap: 15,
  },
  serviceCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    flex: 1,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
  },
  serviceDescription: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 12,
    lineHeight: 20,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceTimeText: {
    fontSize: 14,
    color: '#6c757d',
  },
  serviceRating: {
    flexDirection: 'row',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6c757d',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
  },
});