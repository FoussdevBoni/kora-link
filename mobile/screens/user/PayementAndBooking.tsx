import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import GoBackHeader from '../../components/header/GoBackHeader'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { colors } from '../../utils/colors'
import { Service, Ticket } from '../../utils/database'
import useTickets from '../../hooks/tickets/useTickets'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useAuth } from '../../hooks/auth/useAuth'
import { NavigationProp } from '../../utils/navigation'
import { ticketsService } from '../../services/ticketsService'
import ScreenContainer from '../../components/ui/ScreenContainer'

const PAYMENT_METHODS = [
  {
    id: 'mtn',
    name: 'MTN Money',
    icon: 'phone-portrait',
    color: '#FFD700',
    placeholder: 'Numéro MTN Money (ex: 229 XX XX XX XX)'
  },
  {
    id: 'orange',
    name: 'Orange Money',
    icon: 'phone-portrait',
    color: '#FF6600',
    placeholder: 'Numéro Orange Money (ex: 229 XX XX XX XX)'
  },
  {
    id: 'card',
    name: 'Carte Bancaire',
    icon: 'card',
    color: '#4169E1',
    placeholder: 'Numéro de carte (ex: 1234 5678 9012 3456)'
  }
]

export default function PayementScreen() {
  const navigation = useNavigation<NavigationProp>()
  const { user } = useAuth()
  const params: any = useRoute().params
  const selectedService: Service = params?.service
  const { tickets, loading } = useTickets({ attribute: 'serviceId', value: selectedService.id })
  const [submiting, setSubmiting] = useState(false)
  
  // États pour le paiement
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('')
  const [paymentNumber, setPaymentNumber] = useState('')
  const [cardHolderName, setCardHolderName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')

  const validatePaymentData = () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Erreur', 'Veuillez sélectionner un moyen de paiement')
      return false
    }

    if (!paymentNumber.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir le numéro de paiement')
      return false
    }

    if (selectedPaymentMethod === 'card') {
      if (!cardHolderName.trim()) {
        Alert.alert('Erreur', 'Veuillez saisir le nom du titulaire')
        return false
      }
      if (!expiryDate.trim()) {
        Alert.alert('Erreur', 'Veuillez saisir la date d\'expiration')
        return false
      }
      if (!cvv.trim()) {
        Alert.alert('Erreur', 'Veuillez saisir le code CVV')
        return false
      }
    }

    return true
  }

  const handleBookTicket = async () => {
    if (!validatePaymentData()) return

    setSubmiting(true)
    try {
      const ticket: Ticket = {
        userId: user.id,
        prestataireId: selectedService.prestataireId,
        serviceId: selectedService.id,
        statut: 'en_attente',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        estimatedTime: 0,
        position: tickets.length + 1,
      }
      
      await ticketsService.addTicket(selectedService.prestataireId , ticket.serviceId , ticket)
      setSubmiting(false)
      Alert.alert("Succès", "Votre ticket a été réservé avec succès", [
        {
          text: "OK",
          onPress: () => navigation.navigate('tickets')
        }
      ])
    } catch (error) {
      setSubmiting(false)
      Alert.alert("Erreur", "Une erreur est survenue lors de la réservation")
    }
  }

  const formatCardNumber = (text: string) => {
    // Supprimer tous les caractères non numériques
    const cleanText = text.replace(/\D/g, '')
    // Ajouter des espaces tous les 4 chiffres
    const formattedText = cleanText.replace(/(\d{4})(?=\d)/g, '$1 ')
    return formattedText
  }

  const formatExpiryDate = (text: string) => {
    const cleanText = text.replace(/\D/g, '')
    if (cleanText.length >= 2) {
      return cleanText.substring(0, 2) + '/' + cleanText.substring(2, 4)
    }
    return cleanText
  }

  const selectedMethod = PAYMENT_METHODS.find(method => method.id === selectedPaymentMethod)

  return (
    <ScreenContainer>
      <GoBackHeader title='Effectuer le paiement' />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Résumé du service */}
        <View style={styles.serviceCard}>
          <Text style={styles.serviceTitle}>{selectedService?.nom}</Text>
          <Text style={styles.servicePrice}>Prix: {selectedService?.prix} FCFA</Text>
          <Text style={styles.serviceDescription}>{selectedService?.description}</Text>
        </View>

        {/* Moyens de paiement */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choisir un moyen de paiement</Text>
          
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPaymentMethod === method.id && styles.selectedMethod
              ]}
              onPress={() => {
                setSelectedPaymentMethod(method.id)
                setPaymentNumber('')
                setCardHolderName('')
                setExpiryDate('')
                setCvv('')
              }}
            >
              <View style={[styles.methodIcon, { backgroundColor: method.color }]}>
                <Ionicons name={method.icon as any} size={24} color="white" />
              </View>
              <Text style={styles.methodName}>{method.name}</Text>
              <View style={styles.radioButton}>
                {selectedPaymentMethod === method.id && (
                  <View style={styles.radioButtonSelected} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Formulaire de paiement */}
        {selectedPaymentMethod && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informations de paiement</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                {selectedMethod?.name === 'Carte Bancaire' ? 'Numéro de carte' : 'Numéro de téléphone'}
              </Text>
              <TextInput
                style={styles.input}
                placeholder={selectedMethod?.placeholder}
                value={paymentNumber}
                onChangeText={(text) => {
                  if (selectedPaymentMethod === 'card') {
                    setPaymentNumber(formatCardNumber(text))
                  } else {
                    setPaymentNumber(text)
                  }
                }}
                keyboardType={selectedPaymentMethod === 'card' ? 'numeric' : 'phone-pad'}
                maxLength={selectedPaymentMethod === 'card' ? 19 : 15}
              />
            </View>

            {selectedPaymentMethod === 'card' && (
              <>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Nom du titulaire</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Nom complet"
                    value={cardHolderName}
                    onChangeText={setCardHolderName}
                    autoCapitalize="words"
                  />
                </View>

                <View style={styles.row}>
                  <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                    <Text style={styles.inputLabel}>Date d'expiration</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="MM/AA"
                      value={expiryDate}
                      onChangeText={(text) => setExpiryDate(formatExpiryDate(text))}
                      keyboardType="numeric"
                      maxLength={5}
                    />
                  </View>

                  <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                    <Text style={styles.inputLabel}>CVV</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="123"
                      value={cvv}
                      onChangeText={setCvv}
                      keyboardType="numeric"
                      maxLength={4}
                      secureTextEntry
                    />
                  </View>
                </View>
              </>
            )}
          </View>
        )}

        {/* Bouton de confirmation */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[
              styles.confirmButton,
              (!selectedPaymentMethod || submiting) && styles.disabledButton
            ]}
            onPress={handleBookTicket}
            disabled={!selectedPaymentMethod || submiting}
          >
            <LinearGradient
              colors={[colors.primary , '#1d4ed8']}
              style={styles.buttonGradient}
            >
              {submiting ? (
                <Text style={styles.buttonText}>Traitement en cours...</Text>
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={24} color="white" />
                  <Text style={styles.buttonText}>
                    Confirmer le paiement ({selectedService?.prix} FCFA)
                  </Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  serviceCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 8,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  section: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedMethod: {
    borderWidth: 2,
    borderColor: colors.primary[0],
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary[0],
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  confirmButton: {
    marginTop: 20,
    marginBottom: 30,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});