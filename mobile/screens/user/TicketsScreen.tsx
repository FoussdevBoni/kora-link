import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Alert, Modal } from 'react-native'
import React, { useState, useCallback, useEffect } from 'react'
import ScreenContainer from '../../components/ui/ScreenContainer';
import GoBackHeader from '../../components/header/GoBackHeader';
import { Ionicons } from '@expo/vector-icons';
import useTickets from '../../hooks/tickets/useTickets';
import { useAuth } from '../../hooks/auth/useAuth';
import { Review, Ticket } from '../../utils/database';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { useService } from '../../hooks/services/useService';
import { Loading } from '../../components/ui/Loading';
import { colors } from '../../utils/colors';
import TicketItem from '../../components/items/TicketItem';
import { CustomSheet } from '../../components/ui/CustomSheet';
import { TicketDetails } from '../../components/details/TicketDetails';
import RatingSection from '../../components/ui/RatingForm';
import { Br } from '../../components/ui/Br';
import { reviewsService } from '../../services/reviewsService';



export default function TicketsScreen() {
  const {user} = useAuth()
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'en_attente' | 'en_cours' | 'terminé' | 'annulé'>('all');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const {tickets: fechedTickets, loading: ticketsLoading} = 
  useTickets({userId: user.id})

  const [tickets, setTickets] = useState<Ticket[]>(fechedTickets);


  useEffect(()=>{
   setTickets(fechedTickets)
  } , [fechedTickets])


  const getStatusText = (status: string) => {
    switch (status) {
      case 'en_attente': return 'En attente';
      case 'en_cours': return 'En cours';
      case 'terminé': return 'Terminé';
      case 'annulé': return 'Annulé';
      default: return status;
    }
  };

 

const handleSubmit = async (data: {rating: number , review: string})=>{

   const {rating , review}   = data
  try {
    const reviewData: Review = {
      rating: rating,
      comment: review,
      userId: user.id,
      serviceId: selectedTicket.serviceId,
      prestataireId: selectedTicket.prestataireId
    }
    await reviewsService.createReview(reviewData)
    Alert.alert("Succès" , "Merci d'avoir partagé votre avis")

  } catch (error) {
    Alert.alert("Erreur" , "Une erreur s'est produite")
  }
}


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

    if (!prestataire || !service) {
      return(
           <CustomSheet title='Details du ticket' setSheetVisible={setModalVisible} 
           sheetVisible={modalVisible}>
            <Loading size={40} color={colors.primary} />
        </CustomSheet>
      )  
    }

    return (
     <CustomSheet title='Details du ticket' setSheetVisible={setModalVisible} 
           sheetVisible={modalVisible}>

         <TicketDetails selectedTicket={selectedTicket} 
         onCancel={()=>{
          setModalVisible(false)
         }}
         />
           <Br size={30} />
          {
           selectedTicket.statut==="terminé" &&   <RatingSection 
          onSubmit={handleSubmit}
         color={colors.primary}
         title={"Donnez votre avis sur ce service"}
         />
          }
         <Br size={45} />
     </CustomSheet>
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


  filteredTickets.reverse()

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