import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Service } from '../../utils/database'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { isOpenNow } from '../../functions/isDisponible'

interface Props {
    item: Service,
    handleServiceSelect: (item: Service)=>void
}

export default function ServiceItem({item  , handleServiceSelect}: Props) {
     
    
     
     const isDisabled = !isOpenNow(item.disponibilities);
     const isPaused = item.inPause;
     
     // Fonction pour formater le prix
     const formatPrice = (price: number): string => {
       return `${price.toLocaleString('fr-FR')} FCFA`;
     };
    
  return (
    <TouchableOpacity
        style={[
          styles.serviceCard,
          isDisabled && styles.disabledServiceCard,
          isPaused && !isDisabled && styles.pausedServiceCard,
        ]}
        onPress={() => handleServiceSelect(item)}
        activeOpacity={isDisabled ? 1 : 0.7}
        disabled={isDisabled} 
      >
        <View style={styles.serviceContent}>
          <View style={styles.serviceHeader}>
            <View style={styles.serviceInfo}>
              <View style={styles.serviceNameRow}>
                <Text style={[
                  styles.serviceName,
                  isDisabled && styles.disabledText,
                  isPaused && !isDisabled && styles.pausedText
                ]}>
                  {item.nom}
                </Text>
                {item.isPayant && (
                  <Text style={[
                    styles.servicePrice,
                    isDisabled && styles.disabledText,
                    isPaused && !isDisabled && styles.pausedText
                  ]}>
                    {formatPrice(item.prix)}
                  </Text>
                )}
              </View>
              
              {item.description && (
                <Text style={[
                  styles.serviceDescription,
                  isDisabled && styles.disabledText,
                  isPaused && !isDisabled && styles.pausedText
                ]}>
                  {item.description}
                </Text>
              )}
            </View>
            
           
          </View>
          
          <View style={styles.serviceFooter}>
            <View style={styles.waitingInfo}>
              <Ionicons
                name="people-outline" 
                size={16} 
                color={
                  isDisabled ? "#94a3b8" : 
                  isPaused ? "#f59e0b" : 
                  "#64748b"
                } 
              />
              <Text style={[
                styles.waitingText,
                isDisabled && styles.disabledText,
                isPaused && !isDisabled && styles.pausedText
              ]}>
                {isDisabled 
                  ? "Service indisponible" 
                  : isPaused 
                    ? "Service en pause" 
                    : ` en attente`
                }
              </Text>
            </View>
            
            {isDisabled && (
              <View style={styles.disabledBadge}>
                <Text style={styles.disabledBadgeText}>Indisponible</Text>
              </View>
            )}
            
            {(isPaused && !isDisabled )&& (
              <View style={styles.pausedBadge}>
                <Ionicons name="pause-circle" size={16} color="#f59e0b" />
                <Text style={styles.pausedBadgeText}>En pause</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedServiceCard: {
    borderColor: '#3b82f6',
    backgroundColor: '#f0f9ff',
  },
  disabledServiceCard: {
    backgroundColor: '#f8fafc',
    opacity: 0.6,
  },
  pausedServiceCard: {
    backgroundColor: '#fefbf1',
    borderColor: '#fbbf24',
    borderWidth: 1,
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
    paddingRight: 12,
  },
  serviceNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    textAlign: 'right',
    marginLeft: 8,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
    lineHeight: 20,
  },
  selectedIndicator: {
    marginLeft: 8,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waitingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  waitingText: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 6,
  },
  disabledText: {
    color: '#94a3b8',
  },
  pausedText: {
    color: '#92400e',
  },
  disabledBadge: {
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  disabledBadgeText: {
    fontSize: 12,
    color: '#dc2626',
    fontWeight: '500',
  },
  pausedBadge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fcd34d',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pausedBadgeText: {
    fontSize: 12,
    color: '#92400e',
    fontWeight: '500',
  },
});