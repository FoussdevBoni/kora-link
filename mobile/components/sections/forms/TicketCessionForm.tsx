import React, { useState } from "react";
import { View, TextInput, Text, Alert, TouchableOpacity, StyleSheet, Platform, ActivityIndicator } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { getDatabase, ref, get, child, update } from "firebase/database";
import { database } from "../../../utils/firebase";

const TransferForm = ({ myTicketId }: { myTicketId: string }) => {
  const [secretCode, setSecretCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleTransfer = async () => {
    if (!secretCode) return Alert.alert("Erreur", "Veuillez entrer le code secret");

    try {
      setLoading(true);
      const ticketsRef = ref(database, "tickets");
      const allTicketsSnap = await get(ticketsRef);

      let giverKey = null;
      let giverData = null;

      // Rechercher le ticket avec la bonne clé secrète
      allTicketsSnap.forEach((snap) => {
        const data = snap.val();
        if (data.secretKey === secretCode) {
          giverKey = snap.key;
          giverData = data;
        }
      });

      if (!giverKey || !giverData) {
        setLoading(false);
        return Alert.alert("Clé invalide", "Aucun ticket ne correspond à ce code.");
      }

      // Récupérer le ticket du receveur
      const receiverSnap = await get(child(ticketsRef, myTicketId));
      if (!receiverSnap.exists()) {
        setLoading(false);
        return Alert.alert("Erreur", "Votre ticket est introuvable.");
      }

      const receiverData = receiverSnap.val();

      if (receiverData.serviceId !== giverData.serviceId) {
        setLoading(false);
        return Alert.alert("Services différents", "Les tickets ne sont pas dans le même service.");
      }

      // Échange des positions
      const updates = {
        [`tickets/${giverKey}/position`]: receiverData.position,
        [`tickets/${giverKey}/updatedAt`]: new Date().toISOString(),
        [`tickets/${myTicketId}/position`]: giverData.position,
        [`tickets/${myTicketId}/updatedAt`]: new Date().toISOString(),
      };

      await update(ref(database), updates);

      Alert.alert("Succès", "La position a été échangée avec succès.");
      setSecretCode("");
    } catch (err) {
      console.error(err);
      Alert.alert("Erreur", "Une erreur s'est produite.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header avec icône */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>🔄</Text>
        </View>
        <Text style={styles.title}>Cession de place</Text>
        <Text style={styles.subtitle}>
          Échangez votre position avec un ami en utilisant son code secret
        </Text>
      </View>

      {/* Input moderne */}
      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Code secret de votre ami</Text>
        <View style={[styles.inputWrapper, focused && styles.inputFocused]}>
          <TextInput
            placeholder="Entrez le code secret..."
            placeholderTextColor="#A0A0A0"
            value={secretCode}
            onChangeText={setSecretCode}
            autoCapitalize="characters"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={styles.textInput}
            editable={!loading}
          />
          {secretCode.length > 0 && (
            <TouchableOpacity
              onPress={() => setSecretCode("")}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Bouton moderne */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          loading && styles.submitButtonDisabled,
          !secretCode && styles.submitButtonInactive
        ]}
        onPress={handleTransfer}
        disabled={loading || !secretCode}
        activeOpacity={0.8}
      >
        {loading ? (
          <View style={styles.loadingContent}>
            <ActivityIndicator size="small" color="#FFFFFF" />
            <Text style={styles.buttonText}>Traitement en cours...</Text>
          </View>
        ) : (
          <Text style={styles.buttonText}>Valider la cession</Text>
        )}
      </TouchableOpacity>

      {/* Info card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoIcon}>💡</Text>
        <View style={styles.infoContent}>
          <Text style={styles.infoTitle}>Comment ça marche ?</Text>
          <Text style={styles.infoText}>
            Demandez à votre ami de vous donner son code secret, puis saisissez-le ici pour échanger vos positions dans la file d'attente.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#4F46E5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  iconText: {
    fontSize: RFValue(24),
  },
  title: {
    fontSize: RFValue(24),
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: RFValue(14),
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  inputSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: RFValue(16),
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  inputFocused: {
    borderColor: "#4F46E5",
    backgroundColor: "#FFFFFF",
    ...Platform.select({
      ios: {
        shadowColor: "#4F46E5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  textInput: {
    flex: 1,
    fontSize: RFValue(16),
    color: "#1F2937",
    paddingVertical: 16,
    fontWeight: "500",
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  clearButtonText: {
    fontSize: RFValue(12),
    color: "#6B7280",
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#4F46E5",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  submitButtonDisabled: {
    backgroundColor: "#9CA3AF",
    ...Platform.select({
      ios: {
        shadowColor: "#9CA3AF",
        shadowOpacity: 0.2,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  submitButtonInactive: {
    backgroundColor: "#D1D5DB",
    ...Platform.select({
      ios: {
        shadowOpacity: 0.1,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  loadingContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    fontSize: RFValue(16),
    fontWeight: "600",
    color: "#FFFFFF",
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  infoIcon: {
    fontSize: RFValue(20),
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: RFValue(14),
    fontWeight: "600",
    color: "#1E40AF",
    marginBottom: 4,
  },
  infoText: {
    fontSize: RFValue(13),
    color: "#1E40AF",
    lineHeight: 18,
    opacity: 0.8,
  },
});

export default TransferForm;