import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Alert, Modal } from 'react-native'
import React, { useState, useCallback, useEffect, ReactNode } from 'react'

import { Ionicons } from '@expo/vector-icons';
import useTickets from '../../hooks/tickets/useTickets';
import { useAuth } from '../../hooks/auth/useAuth';
import { Ticket } from '../../utils/database';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { useService } from '../../hooks/services/useService';



interface Props {
  children: ReactNode,
  title: string,
  sheetActions?: ReactNode,
  sheetVisible : boolean,
  setSheetVisible: (sheetVisible: boolean)=>void
}

  export const CustomSheet = ({children , title , sheetActions , setSheetVisible , sheetVisible}: Props) => {
     




 
 



  
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={sheetVisible}
        onRequestClose={() => setSheetVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {title}
              </Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setSheetVisible(false)}
              >
                <Ionicons name="close" size={24} color="#8E8E93" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {
                children
              }


            </ScrollView>
            
            <View style={styles.modalActions}>
               {sheetActions && sheetActions}
            </View>
          </View>
        </View>
      </Modal>
    );
  };






export const styles = StyleSheet.create({

 

  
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
  
});