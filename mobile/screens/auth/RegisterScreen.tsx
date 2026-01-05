import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../components/ui/ScreenContainer';
import { authService } from '../../services/authService';
import { User } from '../../utils/database';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../utils/navigation';
import { useDispatch } from 'react-redux';
import { setUser } from '../../reducer/userSlice';
import { useAuth } from '../../hooks/auth/useAuth';
import usersService from '../../services/usersService';

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  nom: string;
  ville: string;
  address: string;
  tel: string;
}

const RegisterScreen: React.FC = () => {

  const {user} = useAuth()
  const [loading , setLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
    nom: '',
    ville: '',
    address: '',
    tel: '',
    ...user
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const navigation = useNavigation<NavigationProp>()
  const dispatch = useDispatch()
  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = (): boolean => {
    const { email, password, confirmPassword, nom, ville, address, tel } = formData;
    
    if (!email&&!user || !password&&!user || !confirmPassword&&!user || !nom || !ville || !address || !tel) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return false;
    }
    
    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return false;
    }
    
    if (password.length < 6&&!user) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Erreur', 'Veuillez saisir un email valide');
      return false;
    }
    
    return true;
  };


  useEffect(()=>{

    if (user) {
      const userData = {
        ...formData,
        ...user
      }
      setFormData(
        {
          ...userData
        }
      )
    }
  } , [user])

 const handleRegister = async () => {
  if (!validateForm()) return;

  setLoading(true);

  const userData: User = {
    email: formData.email,
    nom: formData.nom,
    tel: formData.tel,
    ville: formData.ville,
    address: formData.address,
    date: new Date().toISOString(),
    password: '',
    pays: "Cameroun",
    solde: 0,
  };

  try {
    let userId: string;

    if (user) {
      await usersService.updateUser(user.id, { ...userData });
      userId = user.id;
    } else {
      const { uid } = await authService.register(formData.email, formData.password, {
        ...userData,
      });
      userId = uid;
    }

    dispatch(setUser({ ...userData, id: userId }));

    // Reset form and navigate
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      nom: '',
      ville: '',
      address: '',
      tel: '',
    });

    navigation.navigate(!user ? "login": "home");
  } catch (error) {
    const errorMessage = authService.getAuthError(error);
    Alert.alert("Erreur", errorMessage);
  } finally {
    setLoading(false);
  }
};




  return (
    <ScreenContainer >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>
              {user ? "Modifier mon compte": "Créer un compte"}
            </Text>
            <Text style={styles.subtitle}>
               {user ? "Modifier les informztions de votre compte": 
               " Rejoignez-nous en quelques étapes simples"}
            </Text>
          </View>

          <View style={styles.form}>
            {/* Nom complet */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nom complet</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'fullName' && styles.inputFocused
              ]}>
                <Ionicons name="person-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.nom}
                  onChangeText={(value) => handleInputChange('nom', value)}
                  placeholder="Entrez votre nom complet"
                  placeholderTextColor="#9CA3AF"
                  onFocus={() => setFocusedField('fullName')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Email */}
            {
              !user &&   <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'email' && styles.inputFocused
              ]}>
                <Ionicons name="mail-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  
                  style={styles.textInput}
                  value={formData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  placeholder="exemple@email.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>
            }

            {/* Télétel */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Téléphone</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'tel' && styles.inputFocused
              ]}>
                <Ionicons name="call-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.tel}
                  onChangeText={(value) => handleInputChange('tel', value)}
                  placeholder="+229 XX XX XX XX"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                  onFocus={() => setFocusedField('tel')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Ville */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Ville</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'ville' && styles.inputFocused
              ]}>
                <Ionicons name="location-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.ville}
                  onChangeText={(value) => handleInputChange('ville', value)}
                  placeholder="Votre ville"
                  placeholderTextColor="#9CA3AF"
                  onFocus={() => setFocusedField('city')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Adresse */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Adresse</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'address' && styles.inputFocused
              ]}>
                <Ionicons name="home-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.address}
                  onChangeText={(value) => handleInputChange('address', value)}
                  placeholder="Votre adresse complète"
                  placeholderTextColor="#9CA3AF"
                  multiline={true}
                  numberOfLines={2}
                  onFocus={() => setFocusedField('address')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Mot de passe */}
              {
                !user &&    <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Mot de passe</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'password' && styles.inputFocused
              ]}>
                <Ionicons name="lock-closed-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.password}
                  onChangeText={(value) => handleInputChange('password', value)}
                  placeholder="Créez un mot de passe"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)} 
                  style={styles.eyeIcon}
                >
                  <Ionicons 
                    name={showPassword ? 'eye' : 'eye-off'} 
                    size={20} 
                    color="#6B7280" 
                  />
                </TouchableOpacity>
              </View>
            </View>
              }

            {/* Confirmer mot de passe */}
              {
               ! user &&   <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Confirmer le mot de passe</Text>
              <View style={[
                styles.inputWrapper,
                focusedField === 'confirmPassword' && styles.inputFocused
              ]}>
                <Ionicons name="shield-checkmark-outline" size={20} color="#2563EB" style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={formData.confirmPassword}
                  onChangeText={(value) => handleInputChange('confirmPassword', value)}
                  placeholder="Confirmez votre mot de passe"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showConfirmPassword}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                />
                <TouchableOpacity 
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)} 
                  style={styles.eyeIcon}
                >
                  <Ionicons 
                    name={showConfirmPassword ? 'eye' : 'eye-off'} 
                    size={20} 
                    color="#6B7280" 
                  />
                </TouchableOpacity>
              </View>
            </View>
              }
          </View>

          <TouchableOpacity disabled={loading} style={{
            ...styles.registerButton,
            opacity: loading ? 0.2: 1
          }} onPress={handleRegister}>
            <Text style={styles.registerButtonText}>
              {loading ? "En cours...": `${user ? "Modifier ": "S'inscrire"}`}
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Vous avez déjà un compte ?{' '}
              <Text style={styles.loginLink}>Se connecter</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
  },
  form: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputFocused: {
    borderColor: '#2563EB',
    shadowColor: '#2563EB',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    paddingVertical: 0,
  },
  eyeIcon: {
    padding: 4,
  },
  registerButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#2563EB',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    color: '#2563EB',
    fontWeight: '600',
  },
});

export default RegisterScreen;