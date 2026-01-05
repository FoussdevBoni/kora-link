import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import ScreenContainer from '../../components/ui/ScreenContainer';
import GoBackHeader from '../../components/header/GoBackHeader';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../utils/navigation';
import { useAuth } from '../../hooks/auth/useAuth';
import useTickets from '../../hooks/tickets/useTickets';
import { useDispatch } from 'react-redux';
import { setUser } from '../../reducer/userSlice';

export interface User {
  email: string,
  nom: string,
  tel: string,
  password?: string,
  address?: string
  ville: string,
  date: string,
  id?: string,
}

export interface Ticket {
  id?: string;
  userId: string;
  prestataireId: string;
  serviceId: string;
  statut: 'en_attente' | 'en_cours' | 'terminé' | 'annulé';
  createdAt: string;
  updatedAt: string,
  estimatedTime: number; 
  position: number;
}

export interface Notification {
  body: string,
  title: string,
  date: string
}

export default function ProfileScreen() {
    const navigation = useNavigation<NavigationProp>()
    const dispatch = useDispatch()
  // Données d'exemple - à remplacer par vos vraies données
  const {user} = useAuth()
   const {enAttenteCount , tickets , enCoursCount , termineCount} = useTickets({attribute: 'userId' 
    , value: user.id}) 

  const [stats , setStates] = useState({
    en_cours: enCoursCount,
    completed: termineCount,
    pending: tickets.length
  });

  useEffect(()=>{
    setStates({
    en_cours: enCoursCount,
    completed: termineCount,
    pending: enAttenteCount
  })
  } , [enAttenteCount  , enCoursCount , termineCount])

  const handleEditProfile = () => {
    navigation.navigate("edit-profile")
  };

  const handleChangePassword = () => {
    Alert.alert('Changer le mot de passe', 'Fonctionnalité à implémenter');
  };

  const handleNotifications = () => {
   navigation.navigate('notifications')
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Fonctionnalité à implémenter');
  };

  const handleLogout = () => {
  Alert.alert(
    'Déconnexion',
    'Êtes-vous sûr de vouloir vous déconnecter ?',
    [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Déconnexion',
        style: 'destructive',
        onPress: () => {
          dispatch(setUser(null));
          // Tu peux aussi faire navigation.navigate("login") ici si nécessaire
        }
      }
    ]
  );
};


  const MenuOption = ({ icon, title, subtitle, onPress, showBorder = true, danger = false }) => (
    <TouchableOpacity 
      style={[styles.menuOption, !showBorder && styles.noBorder]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuLeft}>
        <View style={[styles.iconContainer, danger && styles.dangerIcon]}>
          <Ionicons 
            name={icon} 
            size={22} 
            color={danger ? '#FF3B30' : '#007AFF'} 
          />
        </View>
        <View style={styles.menuText}>
          <Text style={[styles.menuTitle, danger && styles.dangerText]}>{title}</Text>
          {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
      <GoBackHeader title='Mon profil' />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Section Profil */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.nom.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton} activeOpacity={0.7}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>{user.nom}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          
          <TouchableOpacity 
            style={styles.editButton} 
            onPress={handleEditProfile}
            activeOpacity={0.8}
          >
            <Ionicons name="create-outline" size={18} color="#007AFF" />
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>

        {/* Section Statistiques */}
        <TouchableOpacity style={styles.statsSection} onPress={()=>{
            navigation.navigate('tickets')
        }}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.en_cours}</Text>
            <Text style={styles.statLabel}>En cours</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Terminés</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{stats.pending}</Text>
            <Text style={styles.statLabel}>En attente</Text>
          </View>
        </TouchableOpacity>

        {/* Section Informations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations personnelles</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <View style={styles.infoLeft}>
                <Ionicons name="call-outline" size={20} color="#8E8E93" />
                <Text style={styles.infoLabel}>Téléphone</Text>
              </View>
              <Text style={styles.infoValue}>{user.tel}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <View style={styles.infoLeft}>
                <Ionicons name="location-outline" size={20} color="#8E8E93" />
                <Text style={styles.infoLabel}>Ville</Text>
              </View>
              <Text style={styles.infoValue}>{user.ville}</Text>
            </View>

              
            {user.address && (
              <View style={[styles.infoItem, styles.lastInfoItem]}>
                <View style={styles.infoLeft}>
                  <Ionicons name="home-outline" size={20} color="#8E8E93" />
                  <Text style={styles.infoLabel}>Adresse</Text>
                </View>
                <Text style={[styles.infoValue, styles.addressValue]}>{user.address}</Text>
              </View>
            )}
            
            
          </View>
        </View>

        {/* Section Paramètres */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          <View style={styles.menuCard}>
            <MenuOption
              icon="lock-closed-outline"
              title="Changer le mot de passe"
              subtitle="Sécurisez votre compte"
              onPress={handleChangePassword}
            />
            <MenuOption
              icon="notifications-outline"
              title="Notifications"
              subtitle="Gérer les alertes"
              onPress={handleNotifications}
            />
            <MenuOption
              icon="help-circle-outline"
              title="Support"
              subtitle="Besoin d'aide ?"
              onPress={handleSupport}
              showBorder={false}
            />
          </View>
        </View>

        {/* Section Déconnexion */}
        <View style={styles.section}>
          <View style={styles.menuCard}>
            <MenuOption
              icon="log-out-outline"
              title="Déconnexion"
              onPress={handleLogout}
              showBorder={false}
              danger={true}
              subtitle={''}
            />
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  
  // Section Profil
  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#34C759',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  editButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },

  // Section Statistiques
  statsSection: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingVertical: 24,
    marginBottom: 20,
    borderRadius: 12,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 8,
  },

  // Sections générales
  section: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 12,
    marginLeft: 4,
  },

  // Cartes d'information
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  lastInfoItem: {
    borderBottomWidth: 0,
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '400',
  },
  addressValue: {
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },

  // Menu options
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dangerIcon: {
    backgroundColor: '#FFEBEE',
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1E',
    marginBottom: 2,
  },
  dangerText: {
    color: '#FF3B30',
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },

  bottomPadding: {
    height: 32,
  },
});