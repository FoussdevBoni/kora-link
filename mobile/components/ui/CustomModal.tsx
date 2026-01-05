import React, { useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../utils/colors';

const { height, width } = Dimensions.get('window');

export default function CustomModal({
  children,
  title,
  isModalVisible,
  setModalVisible,
  color = colors.primary, // Couleur par défaut si non spécifiée
  onClose = null, // Callback optionnel à exécuter à la fermeture
  headerRight = null, // Élément optionnel à droite de l'en-tête
}) {
  const insets = useSafeAreaInsets();
  
  // Fonction pour fermer le modal
  const closeModal = () => {
    setModalVisible(false);
    if (onClose && typeof onClose === 'function') {
      onClose();
    }
  };

  // Effet pour gérer l'appui sur le bouton retour (Android)
  useEffect(() => {
    // Nettoyage si besoin
    return () => {};
  }, [isModalVisible]);

  return (
    <Modal
      visible={isModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={closeModal}
    >
      <StatusBar style='light' backgroundColor={colors.primary} />
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header avec Safe Area */}
          <View 
            style={[
              styles.modalHeader, 
              { 
                backgroundColor: color,
                paddingTop: Platform.OS === 'ios' ? insets.top : 0,
              }
            ]}
          >
            <Text style={styles.modalTitle} numberOfLines={1}>{title}</Text>
            <View style={styles.headerRightContainer}>
              {headerRight}
              <TouchableOpacity 
                onPress={closeModal}
                style={styles.closeButton}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content avec Safe Area pour le bottom */}
          <SafeAreaView style={styles.safeContent}>
            <View style={styles.modalContent}>
              {children}
            </View>
          </SafeAreaView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: width,
    height: height,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'montserrat-bold',
    color: 'white',
    flex: 1,
    marginRight: 10,
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  closeButton: {
    padding: 4,
  },
  safeContent: {
    flex: 1,
  },
  modalContent: {
    flex: 1,
    backgroundColor: 'white',
  },
});