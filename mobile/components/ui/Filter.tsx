import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Alert, Modal } from 'react-native'
import React, { useState, useCallback, useEffect } from 'react'
import ScreenContainer from '../../components/ui/ScreenContainer';
import GoBackHeader from '../../components/header/GoBackHeader';
import { Ionicons } from '@expo/vector-icons';
import useTickets from '../../hooks/tickets/useTickets';
import { useAuth } from '../../hooks/auth/useAuth';
import { Ticket } from '../../utils/database';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { useService } from '../../hooks/services/useService';
import { Loading } from '../../components/ui/Loading';
import { colors } from '../../utils/colors';
import SkeletonItem from '../../components/items/SkeletonItem';
import TicketItem from '../../components/items/TicketItem';



export default function TicketsScreen() {
  const {user} = useAuth()
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'en_attente' | 'en_cours' | 'terminé' | 'annulé'>('all');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const {tickets: fechedTickets, loading: ticketsLoading} = useTickets({attribute: 'userId' , value: user.id})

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

  // Handlers
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleTicketPress = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setModalVisible(true);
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
          onPress: () => {
            setTickets(prev =>
              prev.map(ticket =>
                ticket.id === ticketId
                  ? { ...ticket, statut: 'annulé' as const, updatedAt: new Date().toISOString() }
                  : ticket
              )
            );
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

  // Filtrage des tickets
  const filteredTickets = tickets.filter(ticket => 
    selectedFilter === 'all' || ticket.statut === selectedFilter
  );

  const getTicketCounts = () => {
    return {
      all: tickets.length,
      en_attente: tickets.filter(t => t.statut === 'en_attente').length,
      en_cours: tickets.filter(t => t.statut === 'en_cours').length,
      terminé: tickets.filter(t => t.statut === 'terminé').length,
      annulé: tickets.filter(t => t.statut === 'annulé').length,
    };
  };

  const counts = getTicketCounts();

  const FilterButton = ({ 
    filter, 
    label, 
    count 
  }: { 
    filter: typeof selectedFilter, 
    label: string, 
    count: number 
  }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedFilter === filter && styles.activeFilterButton
      ]}
      onPress={() => setSelectedFilter(filter)}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.filterButtonText,
        selectedFilter === filter && styles.activeFilterButtonText
      ]}>
        {label}
      </Text>
      {count > 0 && (
        <View style={[
          styles.filterBadge,
          selectedFilter === filter && styles.activeFilterBadge
        ]}>
          <Text style={[
            styles.filterBadgeText,
            selectedFilter === filter && styles.activeFilterBadgeText
          ]}>
            {count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );


  const TicketModal = () => {
     
    if (!selectedTicket) return null;

     const {prestataire} = usePrestataire({prestataireId: selectedTicket.prestataireId})
    const {service} = useService({serviceId: selectedTicket.serviceId}) 

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Détails du ticket</Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#8E8E93" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Service</Text>
                <Text style={styles.modalText}>{service.nom}</Text>
                <Text style={styles.modalSubText}>{prestataire.category}</Text>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Prestataire</Text>
                <Text style={styles.modalText}>{prestataire.nom}</Text>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Description</Text>
                <Text style={styles.modalText}>{service.description}</Text>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Adresse</Text>
                <Text style={styles.modalText}>{prestataire.adresse}</Text>
              </View>
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Statut</Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(selectedTicket.statut), alignSelf: 'flex-start' }
                ]}>
                  <Ionicons
                    name={getStatusIcon(selectedTicket.statut)}
                    size={14}
                    color="#FFFFFF"
                  />
                  <Text style={styles.statusText}>
                    {getStatusText(selectedTicket.statut)}
                  </Text>
                </View>
              </View>
              
              {service.prix && (
                <View style={styles.modalSection}>
                  <Text style={styles.modalSectionTitle}>Prix</Text>
                  <Text style={styles.modalText}>{formatPrice(service.prix )}</Text>
                </View>
              )}
              
             
              
              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>Dates</Text>
                <Text style={styles.modalText}>
                  Créé: {formatDate(selectedTicket.createdAt)} à {formatTime(selectedTicket.createdAt)}
                </Text>
                <Text style={styles.modalText}>
                  Modifié: {formatDate(selectedTicket.updatedAt)} à {formatTime(selectedTicket.updatedAt)}
                </Text>
              </View>
            </ScrollView>
            
            <View style={styles.modalActions}>
              {(selectedTicket.statut === 'en_attente' || selectedTicket.statut === 'en_cours') && (
                <TouchableOpacity
                  style={styles.modalActionButton}
                  onPress={() => {
                    setModalVisible(false);
                    handleContactProvider(selectedTicket);
                  }}
                >
                  <Ionicons name="call" size={18} color="#FFFFFF" />
                  <Text style={styles.modalActionButtonText}>Appeler</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="receipt-outline" size={64} color="#C7C7CC" />
      </View>
      <Text style={styles.emptyTitle}>Aucun ticket</Text>
      <Text style={styles.emptySubtitle}>
        {selectedFilter === 'all' 
          ? 'Vous n\'avez pas encore de demandes de service.'
          : `Aucun ticket avec le statut "${getStatusText(selectedFilter)}".`
        }
      </Text>
    </View>
  );


  if (ticketsLoading) {
    return(
       <ScreenContainer>
        <GoBackHeader title="Mes tickets" />

         <Loading size={30} message='Veillez patienter' color={colors.primary} />
       </ScreenContainer>
    )
  }

  return (
    <ScreenContainer>
      <GoBackHeader title="Mes tickets" />
      
      {/* Filtres */}
      <View style={styles.filtersContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          <FilterButton filter="all" label="Tous" count={counts.all} />
          <FilterButton filter="en_attente" label="En attente" count={counts.en_attente} />
          <FilterButton filter="en_cours" label="En cours" count={counts.en_cours} />
          <FilterButton filter="terminé" label="Terminés" count={counts.terminé} />
          <FilterButton filter="annulé" label="Annulés" count={counts.annulé} />
        </ScrollView>
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredTickets.length === 0 ? (
          <EmptyState />
        ) : (
          <View style={styles.ticketsList}>
            {filteredTickets.map((ticket) => (
              <TicketItem handleTicketPress={handleTicketPress} key={ticket.id} ticket={ticket} />
            ))}
          </View>
        )}
        
        <View style={styles.bottomPadding} />
      </ScrollView>
      
      <TicketModal />
    </ScreenContainer>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  
  // Filtres
  filtersContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  filtersContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    gap: 6,
  },
  activeFilterButton: {
    backgroundColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  activeFilterButtonText: {
    color: '#FFFFFF',
  },
  filterBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8E8E93',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  activeFilterBadge: {
    backgroundColor: '#FFFFFF',
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  activeFilterBadgeText: {
    color: '#007AFF',
  },
  
  // Liste des tickets
  ticketsList: {
    paddingTop: 8,
  },
  ticketItem: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  ticketLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  ticketInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  providerName: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 4,
  },
  ticketDate: {
    fontSize: 12,
    color: '#8E8E93',
  },
  ticketRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FF3B30',
  },
  
  // Détails du ticket
  ticketDetails: {
    gap: 8,
  },
  ticketDescription: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketMeta: {
    flex: 1,
  },
  positionText: {
    fontSize: 12,
    color: '#FF9500',
    fontWeight: '500',
  },
  priceText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
  },
  ticketActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#FFEBEE',
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  modalCloseButton: {
    padding: 4,
  },
  modalContent: {
    padding: 20,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modalText: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 22,
    marginBottom: 4,
  },
  modalSubText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  modalActions: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  modalActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  modalActionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  
  // État vide
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 120,
  },
  emptyIconContainer: {
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
  
  bottomPadding: {
    height: 32,
  },
});