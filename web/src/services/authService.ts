import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
  } from 'firebase/auth';
  import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
  
  import type { Prestataire } from '../utils/database';
  import { auth, db } from '../utils/firebase';
  
  export const authService = {
    async register(email: string, password: string, prestataireData: Prestataire) {
      try {
        // Create Firebase Auth prestataire first
        const prestataireCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        const prestataireId = prestataireCredential.user.uid;
  
        // Create prestataire document
        const prestataireRef = doc(db, 'prestataires', prestataireId);
  
        await setDoc(prestataireRef, prestataireData);
  
        return prestataireCredential.user;
      } catch (error: any) {
        throw error;
      }
    },
  
    async sendVerificationEmail(prestataire: any) {
      try {
        await sendEmailVerification(prestataire);
      } catch (error) {
        throw new Error("Impossible d'envoyer l'email de vérification.");
      }
    },
  
    async login(email: string, password: string) {
      try {
        const prestataireCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password,
        );
        const { user } = prestataireCredential;
  
        const prestataireRef = doc(db, 'prestataires', user.uid);
        const prestataireDoc = await getDoc(prestataireRef);
  
        if (!prestataireDoc.exists()) {
          throw new Error('Prestataire account not found');
        }
  
        const prestataireData = prestataireDoc.data();
  
        // Update lastActive timestamp
        await setDoc(
          prestataireRef,
          {
            lastActive: serverTimestamp(),
          },
          { merge: true },
        );
  
        return {
          user,
          prestataireData,
        };
      } catch (error: any) {
        throw error;
      }
    },
  
    async logout() {
      try {
        await signOut(auth);
      } catch (error: any) {
        throw new Error('Error during logout');
      }
    },
  
    // Nouvelle méthode : Réinitialisation du mot de passe
    async resetPassword(email: string) {
      try {
        await sendPasswordResetEmail(auth, email);
        return true;
      } catch (error: any) {
        throw new Error('Unable to send password reset email');
      }
    },
  
    getAuthError(error: any) {
      console.log(error.code);
      const errorCode = error?.code || 'unknown-error';
      const errorMessages: any = {
        'auth/invalid-credential': 'Adresse email ou mot de passe incorrect.',
        'auth/prestataire-disabled': 'Votre compte a été désactivé.',
        'auth/prestataire-not-found': 'Utilisateur non trouvé.',
        'auth/missing-password': 'Veuillez insérer votre mot de passe.',
        'auth/network-request-failed':
          "Problème lié à l'internet. Veuillez réessayer.",
        'auth/too-many-requests':
          'Trop de tentatives de connexion. Veuillez réessayer plus tard.',
        'auth/invalid-email':
          'Adresse email invalide. Veuillez vérifier et réessayer.',
        'auth/email-already-in-use':
          'Cet email est déjà utilisé. Veuillez vous connecter ou utiliser un autre email.',
        'auth/non-merchant-account': error.message,
        'auth/merchant-account': error.message,
      };
  
      const defaultMessage =
        'Une erreur inconnue est survenue. Veuillez réessayer plus tard.';
      return errorMessages[errorCode] || defaultMessage;
    },
    // Nouvelle méthode : Validation des mots de passe forts
    isPasswordStrong(password: string): boolean {
      const passwordRegex =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
      return passwordRegex.test(password);
    },
  };
  