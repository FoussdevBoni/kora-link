import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Alert } from 'react-native'
import React, { useState, useCallback } from 'react'
import ScreenContainer from '../../components/ui/ScreenContainer';
import GoBackHeader from '../../components/header/GoBackHeader';
import { Ionicons } from '@expo/vector-icons';
import { Notification, Review } from '../../utils/database';
import { useRealtimeNotification } from '../../hooks/notifications/useRealtimeNotification';
import { useAuth } from '../../hooks/auth/useAuth';
import { CustomSheet } from '../../components/ui/CustomSheet';
import { Loading } from '../../components/ui/Loading';
import { Br } from '../../components/ui/Br';
import RatingSection from '../../components/ui/RatingForm';
import { TicketDetails } from '../../components/details/TicketDetails';
import { colors } from '../../utils/colors';
import { useService } from '../../hooks/services/useService';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { useTicket } from '../../hooks/tickets/useTicket';
import { reviewsService } from '../../services/reviewsService';


interface TicketModalProps {
 notification: Notification,
 modalVisible: boolean,
 setModalVisible: ( modalVisible: boolean)=>void
}

  const TicketModal = ({notification , modalVisible , setModalVisible}: TicketModalProps) => {
    
    const {user} = useAuth()
    const {ticket} = useTicket({ticketId: notification.ticketId})

    const {prestataire} = usePrestataire({prestataireId: ticket?.prestataireId})
    const {service} = useService({serviceId: ticket?.serviceId}) 
    
    if (!ticket) return null;

    const handleSubmit = async (data: {rating: number , review: string})=>{

   const {rating , review}   = data
  try {
    const reviewData: Review = {
      rating: rating,
      comment: review,
      userId: user.id,
      serviceId: ticket.serviceId,
      prestataireId: ticket.prestataireId
    }
    await reviewsService.createReview(reviewData)
    Alert.alert("Succès" , "Merci d'avoir partagé votre avis")

  } catch (error) {
    Alert.alert("Erreur" , "Une erreur s'est produite")
  }
}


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

         <TicketDetails selectedTicket={ticket} />
         <RatingSection
          onSubmit={handleSubmit}
         color={colors.primary}
         title={"Donnez votre avis sur ce service"}
         />
         <Br size={45} />
     </CustomSheet>
    );
  };

export default function NotificationsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible , setModalVisible] = useState(false)
  const [selectedNotification , setSelectedNotification ]= useState<Notification>()
  const {user} = useAuth()
  const {notifications , markAllAsRead , markAsRead , deleteAll , deleteOne}  = useRealtimeNotification(user.id)

  // Fonctions utilitaires
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Aujourd\'hui';
    if (diffDays === 2) return 'Hier';
    if (diffDays <= 7) return `Il y a ${diffDays - 1} jours`;
    
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return 'checkmark-circle';
      case 'warning': return 'warning';
      case 'error': return 'alert-circle';
      case 'ticket': return 'ticket';
      case 'system': return 'settings';
      default: return 'information-circle';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return '#34C759';
      case 'warning': return '#FF9500';
      case 'error': return '#FF3B30';
      case 'ticket': return '#007AFF';
      case 'system': return '#8E8E93';
      default: return '#007AFF';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF3B30';
      case 'medium': return '#FF9500';
      default: return '#8E8E93';
    }
  };

  // Handlers
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simuler un refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

 

  const deleteNotification = (id: string) => {
    Alert.alert(
      'Supprimer la notification',
      'Êtes-vous sûr de vouloir supprimer cette notification ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => deleteOne(id)
        }
      ]
    );
  };


  const clearAllNotifications = () => {
    Alert.alert(
      'Effacer toutes les notifications',
      'Cette action supprimera définitivement toutes vos notifications.',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Effacer tout', 
          style: 'destructive',
          onPress: () => deleteAll()
        }
      ]
    );
  };

  const handleNotificationPress = (notification: Notification) => {
    markAsRead(notification.id);
     if (notification.ticketId) {
      setSelectedNotification(notification)
     setModalVisible(true)
     }
    
     
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const NotificationItem = ({ notification }: { notification: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !notification.read && styles.unreadNotification
      ]}
      onPress={() => handleNotificationPress(notification)}
      activeOpacity={0.7}
    >
      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <View style={styles.notificationLeft}>
            <View style={[
              styles.iconContainer,
              { backgroundColor: getNotificationColor(notification.type) + '15' }
            ]}>
              <Ionicons
                name={getNotificationIcon(notification.type)}
                size={20}
                color={getNotificationColor(notification.type)}
              />
            </View>
            
            <View style={styles.notificationText}>
              <View style={styles.titleRow}>
                <Text style={[
                  styles.notificationTitle,
                  !notification.read && styles.unreadTitle
                ]}>
                  {notification.title}
                </Text>
                {notification.priority === 'high' && (
                  <View style={styles.priorityBadge}>
                    <View style={[
                      styles.priorityDot,
                      { backgroundColor: getPriorityColor(notification.priority) }
                    ]} />
                  </View>
                )}
              </View>
              
              <Text style={styles.notificationBody} numberOfLines={2}>
                {notification.body}
              </Text>
              
              <View style={styles.notificationFooter}>
                <Text style={styles.notificationDate}>
                  {formatDate(notification.createdAt)} • {formatTime(notification.createdAt)}
                </Text>
                {notification.actionable && (
                  <Text style={styles.actionableText}>Appuyez pour plus de détails</Text>
                )}
              </View>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteNotification(notification.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close" size={18} color="#8E8E93" />
          </TouchableOpacity>
        </View>
        
        {!notification.read && <View style={styles.unreadIndicator} />}
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="notifications-outline" size={64} color="#C7C7CC" />
      </View>
      <Text style={styles.emptyTitle}>Aucune notification</Text>
      <Text style={styles.emptySubtitle}>
        Vos notifications apparaîtront ici lorsque vous en recevrez.
      </Text>
    </View>
  );

  return (
    <ScreenContainer>
      <GoBackHeader 
        title={`Notifications ${unreadCount > 0 ? `(${unreadCount})` : ''}`}
        rightComponent={
          unreadCount > 0 ? (
            <TouchableOpacity onPress={markAllAsRead} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Tout lire</Text>
            </TouchableOpacity>
          ) : undefined
        }
      />
      
      {notifications.length > 0 && (
        <View style={styles.actionsBar}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <Ionicons 
              name="checkmark-done" 
              size={18} 
              color={unreadCount > 0 ? "#007AFF" : "#C7C7CC"} 
            />
            <Text style={[
              styles.actionButtonText,
              unreadCount === 0 && styles.actionButtonTextDisabled
            ]}>
              Marquer comme lues
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={clearAllNotifications}
          >
            <Ionicons name="trash-outline" size={18} color="#FF3B30" />
            <Text style={[styles.actionButtonText, { color: '#FF3B30' }]}>
              Effacer tout
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {notifications.length === 0 ? (
          <EmptyState />
        ) : (
          <View style={styles.notificationsList}>
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
              />
            ))}
          </View>
        )}
        
        <View style={styles.bottomPadding} />
         {
          selectedNotification &&      
          <TicketModal setModalVisible={setModalVisible}
           notification={selectedNotification} 
           modalVisible={modalVisible}
           />

         }
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  
  // Actions Bar
  actionsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  actionButtonTextDisabled: {
    color: '#C7C7CC',
  },
  
  // Header
  headerButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  
  // Notifications List
  notificationsList: {
    paddingTop: 8,
  },
  notificationItem: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  notificationContent: {
    position: 'relative',
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  notificationLeft: {
    flexDirection: 'row',
    flex: 1,
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    flex: 1,
  },
  unreadTitle: {
    fontWeight: '700',
  },
  priorityBadge: {
    marginLeft: 8,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  notificationBody: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationDate: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  actionableText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  deleteButton: {
    padding: 16,
    justifyContent: 'flex-start',
  },
  unreadIndicator: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  
  // Empty State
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