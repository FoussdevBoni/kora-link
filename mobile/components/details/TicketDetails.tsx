import { Text, View, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { usePrestataire } from "../../hooks/prestataires/usePrestataire";
import { useService } from "../../hooks/services/useService";
import { colors } from "../../utils/colors";
import { Ticket } from "../../utils/database";
import { CustomSheet } from "../ui/CustomSheet";
import { Loading } from "../ui/Loading";
import { styles } from "../../screens/user/TicketsScreen";
import { Ionicons } from "@expo/vector-icons";
import { ticketsService } from "../../services/ticketsService";
import TransferForm from "../sections/forms/TicketCessionForm";
import { prestatairesService } from "../../services/prestatairesService";
import useEstimatedTime from "../../hooks/services/useEstimatedTime";

interface Props {
  selectedTicket: Ticket;
  onTransfer?: (ticketId: string) => void;
  onCancel?: ()=>void
}

export const TicketDetails = ({ selectedTicket, onCancel ,  onTransfer }: Props) => {
  const [isConfirmingCancel, setIsConfirmingCancel] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [openTransfertForm , setOpenTransfertForm] = useState(false)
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  };

  const handleCancelPress = () => {
    setIsConfirmingCancel(true);
  };

  const handleConfirmCancel = async () => {
    setIsConfirmingCancel(false);
      await ticketsService.deleteTicket(service.prestataireId, service.id , selectedTicket.id)
    setShowSuccessMessage(true);
    onCancel()
    
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleTransferPress = () => {
    onTransfer?.(selectedTicket.id);
    setOpenTransfertForm(true)
  };

  if (!selectedTicket) return null;

  const { prestataire } = usePrestataire({ prestataireId: selectedTicket.prestataireId });
  const { service } = useService({ serviceId: selectedTicket.serviceId });

   const {estimatedMinutes } = useEstimatedTime({service , position: selectedTicket.position})


  if (!prestataire || !service) {
    return <Loading color={colors.primary} size={30} />;
  }

  // Vérifier si les actions sont disponibles selon le statut
  const canCancel = selectedTicket.statut === 'en_attente' || selectedTicket.statut === 'en_cours';
  const canTransfer = selectedTicket.statut === 'en_attente';

  return (
    <>
      {/* En-tête avec titre et statut */}
      <View style={enhancedStyles.header}>
        <Text style={enhancedStyles.headerTitle}>Détails de la réservation</Text>
        <View style={[
          enhancedStyles.statusBadge,
          { backgroundColor: getStatusColor(selectedTicket.statut) }
        ]}>
          <Ionicons
            name={getStatusIcon(selectedTicket.statut)}
            size={16}
            color="#FFFFFF"
          />
          <Text style={enhancedStyles.statusText}>
            {getStatusText(selectedTicket.statut)}
          </Text>
        </View>
      </View>

      {/* Message de succès */}
      {showSuccessMessage && (
        <View style={enhancedStyles.successMessage}>
          <Ionicons name="checkmark-circle" size={20} color="#34C759" />
          <Text style={enhancedStyles.successText}>
            Réservation annulée avec succès
          </Text>
        </View>
      )}

        {/* Informations temporelles */}
      <View style={enhancedStyles.timeCard}>
        <View style={enhancedStyles.cardHeader}>
          <Ionicons name="ticket" size={20} color={colors.primary} />
          <Text style={enhancedStyles.cardTitle}>Infos du ticket</Text>
        </View>
         <View style={enhancedStyles.timeRow}>
          <Text style={enhancedStyles.timeLabel}>Code de sécurité du ticket:</Text>
          <Text style={enhancedStyles.timeValue}>
             {selectedTicket.secretKey}
          </Text>
        </View>
        <View style={enhancedStyles.timeRow}>
          <Text style={enhancedStyles.timeLabel}>Postion dans la file:</Text>
          <Text style={enhancedStyles.timeValue}>
            No {selectedTicket.position}
          </Text>
        </View>
        <View style={enhancedStyles.timeRow}>
          <Text style={enhancedStyles.timeLabel}>Sera reçu dans environ:</Text>
          <Text style={enhancedStyles.timeValue}>
            {estimatedMinutes} min
          </Text>
        </View>
      </View>

      {/* Informations du service */}
      <View style={enhancedStyles.serviceCard}>
        <View style={enhancedStyles.serviceHeader}>
          <Ionicons name="briefcase-outline" size={24} color={colors.primary} />
          <View style={enhancedStyles.serviceInfo}>
            <Text style={enhancedStyles.serviceName}>{service.nom}</Text>
            <Text style={enhancedStyles.serviceCategory}>{prestataire.category}</Text>
          </View>
        </View>
        <Text style={enhancedStyles.serviceDescription}>{service.description}</Text>
        {service.isPayant && (
          <Text style={enhancedStyles.servicePrice}>{formatPrice(service.prix)}</Text>
        )}
      </View>

      {/* Informations du prestataire */}
      <View style={enhancedStyles.providerCard}>
        <View style={enhancedStyles.cardHeader}>
          <Ionicons name="person-outline" size={20} color={colors.primary} />
          <Text style={enhancedStyles.cardTitle}>Prestataire</Text>
        </View>
        <Text style={enhancedStyles.providerName}>{prestataire.nom}</Text>
        <View style={enhancedStyles.addressContainer}>
          <Ionicons name="location-outline" size={16} color="#666" />
          <Text style={enhancedStyles.addressText}>{prestataire.adresse}</Text>
        </View>
      </View>

      {/* Informations temporelles */}
      <View style={enhancedStyles.timeCard}>
        <View style={enhancedStyles.cardHeader}>
          <Ionicons name="time-outline" size={20} color={colors.primary} />
          <Text style={enhancedStyles.cardTitle}>Dates importantes</Text>
        </View>
        <View style={enhancedStyles.timeRow}>
          <Text style={enhancedStyles.timeLabel}>Créé:</Text>
          <Text style={enhancedStyles.timeValue}>
            {formatDate(selectedTicket.createdAt)} à {formatTime(selectedTicket.createdAt)}
          </Text>
        </View>
        <View style={enhancedStyles.timeRow}>
          <Text style={enhancedStyles.timeLabel}>Modifié:</Text>
          <Text style={enhancedStyles.timeValue}>
            {formatDate(selectedTicket.updatedAt)} à {formatTime(selectedTicket.updatedAt)}
          </Text>
        </View>
      </View>

     

      {/* Boutons d'action */}
      {(canCancel || canTransfer) && (
        <View style={enhancedStyles.actionButtons}>
          {canTransfer && (
            <TouchableOpacity 
              style={enhancedStyles.transferButton}
              onPress={handleTransferPress}
            >
              <Ionicons name="swap-horizontal-outline" size={20} color="#007AFF" />
              <Text style={enhancedStyles.transferButtonText}>Céder ma place</Text>
            </TouchableOpacity>
          )}
          
          {canCancel && (
            <TouchableOpacity 
              style={enhancedStyles.cancelButton}
              onPress={handleCancelPress}
            >
              <Ionicons name="close-circle-outline" size={20} color="#FF3B30" />
              <Text style={enhancedStyles.cancelButtonText}>Annuler ma réservation</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Modale de confirmation d'annulation */}
      <CustomSheet
        sheetVisible={isConfirmingCancel}
        setSheetVisible={setIsConfirmingCancel}
        title="Annulation"
      >
        <View style={enhancedStyles.confirmationModal}>
          <View style={enhancedStyles.confirmationIcon}>
            <Ionicons name="warning-outline" size={48} color="#FF9500" />
          </View>
          <Text style={enhancedStyles.confirmationTitle}>
            Confirmer l'annulation
          </Text>
          <Text style={enhancedStyles.confirmationMessage}>
            Êtes-vous sûr de vouloir annuler cette réservation ? Cette action est irréversible.
          </Text>
          <View style={enhancedStyles.confirmationButtons}>
            <TouchableOpacity 
              style={enhancedStyles.confirmationCancelButton}
              onPress={() => setIsConfirmingCancel(false)}
            >
              <Text style={enhancedStyles.confirmationCancelText}>Non, garder</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={enhancedStyles.confirmationConfirmButton}
              onPress={handleConfirmCancel}
            >
              <Text style={enhancedStyles.confirmationConfirmText}>Oui, annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </CustomSheet>

      <CustomSheet 
       sheetVisible={openTransfertForm}
        setSheetVisible={setOpenTransfertForm}
        title="Cession de ma position"
      >
       <TransferForm 
        myTicketId={selectedTicket.id}
       />
      </CustomSheet>
    </>
  );
};

const enhancedStyles = {
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1C1C1E',
  },
  statusBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500' as const,
  },
  successMessage: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: '#F0F9F0',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    gap: 8,
  },
  successText: {
    color: '#34C759',
    fontSize: 14,
    fontWeight: '500' as const,
  },
  serviceCard: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  serviceHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
    gap: 12,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#1C1C1E',
    marginBottom: 4,
  },
  serviceCategory: {
    fontSize: 14,
    color: '#8E8E93',
  },
  serviceDescription: {
    fontSize: 14,
    color: '#48484A',
    lineHeight: 20,
    marginBottom: 12,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: colors.primary,
  },
  providerCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  cardHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1C1C1E',
  },
  providerName: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#1C1C1E',
    marginBottom: 8,
  },
  addressContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 6,
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  timeCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  timeRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 8,
  },
  timeLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500' as const,
  },
  timeValue: {
    fontSize: 14,
    color: '#1C1C1E',
  },
  actionButtons: {
    gap: 12,
    marginTop: 8,
  },
  transferButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
    gap: 8,
  },
  transferButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  cancelButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: '#FFEBEE',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF3B30',
    gap: 8,
  },
  cancelButtonText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  confirmationModal: {
    alignItems: 'center' as const,
    padding: 20,
  },
  confirmationIcon: {
    marginBottom: 16,
  },
  confirmationTitle: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#1C1C1E',
    marginBottom: 12,
    textAlign: 'center' as const,
  },
  confirmationMessage: {
    fontSize: 16,
    color: '#48484A',
    textAlign: 'center' as const,
    lineHeight: 22,
    marginBottom: 24,
  },
  confirmationButtons: {
    flexDirection: 'row' ,
    gap: 12,
    width: '100%',
  },
  confirmationCancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F2F2F7',
    alignItems: 'center' as const,
  },
  confirmationCancelText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1C1C1E',
  },
  confirmationConfirmButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FF3B30',
    alignItems: 'center' as const,
  },
  confirmationConfirmText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
};