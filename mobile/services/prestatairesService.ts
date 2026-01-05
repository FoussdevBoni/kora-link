import { db } from '../utils/firebase';
import { Prestataire } from './../utils/database';
import { 
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, 
  query, where 
} from 'firebase/firestore';

export const prestatairesService = {
  
  async createPrestataire(prestataire: Prestataire, id?: string): Promise<void> {
    try {
      const ref = id ? doc(db, "prestataires", id) : doc(collection(db, "prestataires"));
      await setDoc(ref, prestataire);
    } catch (error) {
      console.error("Erreur lors de la création de la prestataire :", error);
      throw error;
    }
  },

  async getPrestataireById(id: string): Promise<Prestataire | null> {
    try {
      const docRef = doc(db, "prestataires", id);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? (docSnap.data() as Prestataire) : null;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la prestataire ${id} :`, error);
      throw error;
    }
  },

 

 async getPrestataires(attribute?: keyof Prestataire, value?: any) {
  try {
    const prestatairesCollection = collection(db, 'prestataires');

    let prestatairessQuery;
    if (attribute && value !== undefined) {
      prestatairessQuery = query(prestatairesCollection, where(attribute, '==', value));
    } else {
      prestatairessQuery = prestatairesCollection; // Pas de filtre, on récupère tout
    }

    const snapshot = await getDocs(prestatairessQuery);
    const prestataires: Prestataire[] = snapshot.docs.map((doc) => ({
      id: doc.id,
     
      ...doc.data() as Prestataire,
       location: {
       latitude: 6.3703,
       longitude: 2.3912,
       accuracy: 15
      },
    })) as Prestataire[];


    return prestataires;
  } catch (error) {
    console.error("Erreur lors de la récupération des prestataires:", error);
    return [];
  }
},



  async updatePrestataire(id: string, updatedData: Partial<Prestataire>): Promise<void> {
    try {
      const docRef = doc(db, "prestataires", id);
      await updateDoc(docRef, updatedData);
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la prestataire ${id} :`, error);
      throw error;
    }
  },

  async deletePrestataire(id: string): Promise<void> {
    try {
      const docRef = doc(db, "prestataires", id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la prestataire ${id} :`, error);
      throw error;
    }
  }
};
