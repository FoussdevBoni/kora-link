import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Alert, Modal } from 'react-native'
import React, { useState, useCallback, useEffect } from 'react'

import { Ionicons } from '@expo/vector-icons';
import useTickets from '../../hooks/tickets/useTickets';
import { useAuth } from '../../hooks/auth/useAuth';
import { Ticket } from '../../utils/database';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { useService } from '../../hooks/services/useService';

import SkeletonItem from '../../components/items/SkeletonItem';
import { styles } from '../../screens/user/TicketsScreen';
import { ticketsService } from '../../services/ticketsService';


interface Props  { 
    ticket: Ticket ,
    handleTicketPress: (ticket: Ticket)=>void
}
export default function TicketItem({ ticket , handleTicketPress }:Props) {
  const {user} = useAuth()
  const {tickets: fechedTickets, loading: ticketsLoading} = 
  useTickets({attribute: 'userId' , value: user.id})

  const [tickets, setTickets] = useState<Ticket[]>(fechedTickets);


  useEffect(()=>{
   setTickets(fechedTickets)
  } , [fechedTickets])

  // Fonctions utilitaires
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'en_attente': return '#FF9500';
      case 'en_cours': return '#007AFF';
      case 'terminé': return '#34C759';
      case 'annulé': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'en_attente': return 'En attente';
      case 'en_cours': return 'En cours';
      case 'terminé': return 'Terminé';
      case 'annulé': return 'Annulé';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'en_attente': return 'time-outline';
      case 'en_cours': return 'play-circle-outline';
      case 'terminé': return 'checkmark-circle-outline';
      case 'annulé': return 'close-circle-outline';
      default: return 'help-circle-outline';
    }
  };



  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h${mins > 0 ? ` ${mins}min` : ''}`;
    }
    return `${mins}min`;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  };





  const handleCancelTicket = (ticketId: string) => {
    Alert.alert(
      'Annuler le ticket',
      'Êtes-vous sûr de vouloir annuler cette demande ?',
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Oui, annuler',
          style: 'destructive',
          onPress: async () => {
             await ticketsService.deleteTicket(service.prestataireId, service.id ,
               ticketId)
            
          }
        }
      ]
    );
  };

  const handleContactProvider = (ticket: Ticket) => {
    Alert.alert(
      'Contacter le prestataire',
      `Voulez-vous appeler ${ticket.prestataireId} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Appeler', onPress: () => console.log('Calling provider...') }
      ]
    );
  };



    const {prestataire} = usePrestataire({prestataireId: ticket.prestataireId})
    const {service} = useService({serviceId: ticket.serviceId})

    if (!prestataire || !service) {
      return <SkeletonItem height={'20%'} />
    }
    return (
    <TouchableOpacity
      style={styles.ticketItem}
      onPress={() => handleTicketPress(ticket)}
      activeOpacity={0.7}
    >
      <View style={styles.ticketHeader}>
        <View style={styles.ticketLeft}>
          <View style={[
            styles.categoryIcon,
            { backgroundColor: getStatusColor(ticket.statut) + '15' }
          ]}>
            <Ionicons
              name={'ticket'}
              size={20}
              color={getStatusColor(ticket.statut)}
            />
          </View>
          
          <View style={styles.ticketInfo}>
            <Text style={styles.serviceName}>{service.nom}</Text>
            <Text style={styles.providerName}>{prestataire.nom}</Text>
            <Text style={styles.ticketDate}>
              {formatDate(ticket.createdAt)} • {formatTime(ticket.createdAt)}
            </Text>
          </View>
        </View>
        
        <View style={styles.ticketRight}>
          <View style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(ticket.statut) }
          ]}>
            <Ionicons
              name={getStatusIcon(ticket.statut)}
              size={14}
              color="#FFFFFF"
            />
            <Text style={styles.statusText}>
              {getStatusText(ticket.statut)}
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.ticketDetails}>
        <Text style={styles.ticketDescription} numberOfLines={2}>
          {service.description}
        </Text>
        
        <View style={styles.ticketFooter}>
          <View style={styles.ticketMeta}>
            {ticket.statut === 'en_attente' && (
              <Text style={styles.positionText}>
                Position: {ticket.position} • {formatDuration(ticket.estimatedTime)}
              </Text>
            )}
            {service.isPayant && (
              <Text style={styles.priceText}>
                {formatPrice(service.prix).toString()}
              </Text>
            )}
          </View>
          
          <View style={styles.ticketActions}>
            {(ticket.statut === 'en_attente' || ticket.statut === 'en_cours') && (
              <>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleContactProvider(ticket)}
                >
                  <Ionicons name="call-outline" size={16} color="#007AFF" />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.actionButton, styles.cancelButton]}
                  onPress={() => handleCancelTicket(ticket.id)}
                >
                  <Ionicons name="close-outline" size={16} color="#FF3B30" />
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
  









}

