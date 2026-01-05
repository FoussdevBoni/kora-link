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
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Avatar from '../../components/ui/Avatar';
import { styles } from '../../screens/user/Home';
import { useGeolocation } from '../../hooks/location/useGeoLocation';
import { Prestataire } from '../../utils/database';
import { getDistance } from '../../functions/getDistance';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../utils/navigation';

interface PropsItem {
 item: Prestataire;  
 onSelect: (item: Prestataire)=>void
}

const StructureItem = ({ item , onSelect}: PropsItem) => {
 const {coords , loading , error} = useGeolocation()
 const {location} = item
 const navigation = useNavigation<NavigationProp>()
 const long1 = coords?.longitude ;
 const lat1 = coords?.latitude

 const long2 = location?.longitude
 const lat2 = location?.latitude

 const result = getDistance(lat1 , long1 , lat2 , long2)
 const distance = result==='quelques' ? '0' : result.toFixed()
 
 const waitTime = parseFloat(distance) * 60 
 const isPaused = item.inPause
 const isClosed = !item.isOpen // Structure fermée (mais toujours cliquable)

 const onNavigate = (item: Prestataire)=>{
  if (isClosed) {
    navigation.navigate("structure-details" , {structure: item})
  } else {
    navigation.navigate("select-service" , {structure: item})
  }
 }
 
 // Fonction pour déterminer le statut d'affichage
 const getStatusInfo = () => {
   if (isClosed && !isPaused) {
     return { 
       text: 'Fermé', 
       color: '#ef4444',
       indicator: '#ef4444'
     };
   }
   if (isPaused) {
     return { 
       text: 'En pause', 
       color: '#f59e0b',
       indicator: '#f59e0b'
     };
   }
   return { 
     text: 'Ouvert maintenant', 
     color: '#10b981',
     indicator: '#10b981'
   };
 };

 const statusInfo = getStatusInfo();

  return (
     <TouchableOpacity
           style={[
             styles.structureContent,
             isPaused && localStyles.pausedCard,
             isClosed && !isPaused && localStyles.closedCard,
           ]}
           activeOpacity={0.95}
           onPress={() => onSelect(item)}
         >
           <View style={styles.structureHeader}>
             <View style={styles.structureImageContainer}>
                <Avatar nom={item.nom || 'P'} />
               <View style={[
                 styles.statusIndicator, 
                 { backgroundColor: statusInfo.indicator }
               ]} />
               
               {/* Badge de pause visible sur l'avatar */}
               {isPaused && (
                 <View style={localStyles.pauseBadge}>
                   <Ionicons name="pause" size={12} color="#f59e0b" />
                 </View>
               )}
             </View>
             
             <View style={styles.structureInfo}>
               <View style={styles.structureNameRow}>
                 <Text style={[
                   styles.structureName,
                   isClosed && !isPaused && localStyles.closedText,
                   isPaused && localStyles.pausedText
                 ]}>
                   {item.nom}
                 </Text>
                 <View style={styles.ratingContainer}>
                   <Ionicons 
                     name="star" 
                     size={14} 
                     color={isClosed && !isPaused ? "#94a3b8" : "#fbbf24"} 
                   />
                   <Text style={[
                     styles.rating,
                     isClosed && !isPaused && localStyles.closedText,
                     isPaused && localStyles.pausedText
                   ]}>
                     {(item.rating || 4.5).toFixed(1)}
                   </Text>
                 </View>
               </View>
               
               <View style={styles.structureDetails}>
                 <View style={styles.detailItem}>
                   <Ionicons 
                     name="location-outline" 
                     size={14} 
                     color={isClosed && !isPaused ? "#94a3b8" : isPaused ? "#f59e0b" : "#64748b"} 
                   />
                   <Text style={[
                     styles.detailText,
                     isClosed && !isPaused && localStyles.closedText,
                     isPaused && localStyles.pausedText
                   ]}>
                     {distance} km
                   </Text>
                 </View>
                 <View style={styles.detailItem}>
                   <Ionicons 
                     name="time-outline" 
                     size={14} 
                     color={isClosed && !isPaused ? "#94a3b8" : isPaused ? "#f59e0b" : "#64748b"} 
                   />
                   <Text style={[
                     styles.detailText,
                     isClosed && !isPaused && localStyles.closedText,
                     isPaused && localStyles.pausedText
                   ]}>
                     {waitTime} min
                   </Text>
                 </View>
               </View>
             </View>
           </View>
          
           <View style={styles.cardFooter}>
             <View style={localStyles.statusContainer}>
               <Text style={[styles.statusText, { color: statusInfo.color }]}>
                 {statusInfo.text}
               </Text>
               
               {/* Badge additionnel pour la pause */}
               {isPaused && (
                 <View style={localStyles.pauseStatusBadge}>
                   <Ionicons name="pause-circle" size={14} color="#f59e0b" />
                   <Text style={localStyles.pauseStatusText}>Pause temporaire</Text>
                 </View>
               )}
             </View>
             
             <TouchableOpacity 
               onPress={()=>{
                 onNavigate(item)
               }} 
               style={[
                 styles.reserveButton,
                 isClosed && !isPaused && localStyles.closedButton,
                 isPaused && localStyles.pausedButton
               ]}
             >
               <Text style={[
                 styles.reserveButtonText,
                 isClosed && !isPaused && localStyles.closedButtonText,
                 isPaused && localStyles.pausedButtonText
               ]}>
                 {isClosed && !isPaused ? 'Voir détails' : isPaused ? 'Réserver quand même' :
                  'Réserver'}
               </Text>
               <Ionicons 
                 name={isClosed && !isPaused ? "information-circle" : "arrow-forward"} 
                 size={16} 
                 color={isClosed && !isPaused ? "#6b7280" : isPaused ? "#92400e" : "#ffffff"} 
               />
             </TouchableOpacity>
           </View>
         </TouchableOpacity>
  )
};

// Styles locaux pour la gestion de la pause
const localStyles = StyleSheet.create({
  pausedCard: {
    backgroundColor: '#fefbf1',
    borderColor: '#fbbf24',
    borderWidth: 1,
  },
  closedCard: {
    backgroundColor: '#f8fafc',
    opacity: 0.8, // Moins d'opacité que disabled car toujours cliquable
  },
  pauseBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#fef3c7',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  statusContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  pauseStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
    gap: 4,
  },
  pauseStatusText: {
    fontSize: 11,
    color: '#92400e',
    fontWeight: '500',
  },
  closedText: {
    color: '#94a3b8',
  },
  pausedText: {
    color: '#92400e',
  },
  closedButton: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
    borderWidth: 1,
  },
  pausedButton: {
    backgroundColor: '#fef3c7',
    borderColor: '#fcd34d',
    borderWidth: 1,
  },
  closedButtonText: {
    color: '#6b7280',
    fontWeight: '500',
  },
  pausedButtonText: {
    color: '#92400e',
    fontWeight: '600',
  },
});

export default StructureItem;