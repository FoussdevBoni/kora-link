import { db } from '../utils/firebase';
import { Service } from '../utils/database';

import { 
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, 
  query, where 
} from 'firebase/firestore';

export const servicesService = {
  
  async createService(service: Service): Promise<string> {
    try {
      const ref =  doc(collection(db, 'services'));
      console.log(service)
      await setDoc(ref, service);
   
      return ref.id
    } catch (error) {
      console.error("Erreur lors de la création du produit :", error);
      throw error;
    }
  },

  async getServiceById(id: string ): Promise<Service | null> {
    try {
      const docRef = doc(db, 'services', id);
      const docSnap = await getDoc(docRef);
      const data = docSnap.data() as Service;
    
   const service: Service = {
  ...data,
  id: docSnap.id || "",
  nom: data?.nom || '',
  description: data?.description || '',
  prestataireId: data.prestataireId || '',
 
};

return service ;
    } catch (error) {
      console.error(`Erreur lors de la récupération du produits ${id} :`, error);
      throw error;
    }
  },

 

 async getServices( attribute?: keyof Service, value?: any) {
  try {
    const servicesCollection = collection(db, 'services');

    let servicessQuery;
    if (attribute && value !== undefined) {
      servicessQuery = query(servicesCollection, where(attribute, '==', value));
    } else {
      servicessQuery = servicesCollection; // Pas de filtre, on récupère tout
    }

    const snapshot = await getDocs(servicessQuery);
    const services: Service[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data() as Service,
    })) as Service[];

    return services;
  } catch (error) {
    console.error("Erreur lors de la récupération des produits:", error);
    return [];
  }
},




  async updateService(id: string, updatedData: Partial<Service>): Promise<void> {
    try {
      const docRef = doc(db, 'services', id);
      await updateDoc(docRef, updatedData);
    } catch (error) {
      console.error(`Erreur lors de la mise à jour du produit ${id} :`, error);
      throw error;
    }
  },

  async deleteService(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'services', id);

      await deleteDoc(docRef);
      console.log("doc supprimé ")
    } catch (error) {
      console.error(`Erreur lors de la suppression du service ${id} :`, error);
      throw error;
    }
  },

  /* Gestion des variations: Une variation est un sous produit d'un produit . Il a 
  les meme propriétés que le produits sauve que le produit mère a la propriété variations et 
  la variation a la propriété parentService*/




 


};
