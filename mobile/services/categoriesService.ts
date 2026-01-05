import { db } from '../utils/firebase';
import { Categorie } from './../utils/database';
import { 
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, 
  query, where 
} from 'firebase/firestore';


export const normaliserNom = (label: string): string => {
  return label
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[/+&]+/g, ' ')           // remplace les séparateurs connus par un espace
    .replace(/[^a-z0-9\s-]/g, '')      // supprime tout sauf lettres, chiffres, tirets, espaces
    .replace(/\s+/g, '-')              // transforme espaces en tirets
    .replace(/-+/g, '-')               // fusionne les tirets consécutifs
    .replace(/^-+|-+$/g, '');          // supprime tirets en début/fin
};



export const categoriesService = {
  

async  createCategorie(categorie: Categorie, id?: string): Promise<void> {
  try {
    const nomNormalisé = normaliserNom(categorie.label)

    const q = query(collection(db, "categories"), where("value", "==", nomNormalisé));
    const querySnapshot = await getDocs(q);

    if (!id && !querySnapshot.empty) {
      throw new Error("Une catégorie avec ce nom existe déjà.");
    }

    if (id) {
      const existing = querySnapshot.docs.find(doc => doc.id !== id);
      if (existing) {
        throw new Error("Une autre catégorie avec ce nom existe déjà.");
      }
    }

    const ref = id ? doc(db, "categories", id) : doc(collection(db, "categories"));

    await setDoc(ref, {
      label: categorie.label.trim(),
      value: nomNormalisé,
    });

  } catch (error) {
    console.error("Erreur lors de la création de la catégorie :", error);
    throw error;
  }
}
,


  async getCategorieById(id: string): Promise<Categorie | null> {
    try {
      const docRef = doc(db, "categories", id);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? (docSnap.data() as Categorie) : null;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la catégorie ${id} :`, error);
      throw error;
    }
  },

 

 async getCategories(attribute?: keyof Categorie, value?: any) {
  try {
    const categoriesCollection = collection(db, 'categories');

    let categoriessQuery;
    if (attribute && value !== undefined) {
      categoriessQuery = query(categoriesCollection, where(attribute, '==', value));
    } else {
      categoriessQuery = categoriesCollection; // Pas de filtre, on récupère tout
    }

    const snapshot = await getDocs(categoriessQuery);
    const categories: Categorie[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data() as Categorie,
    })) as Categorie[];

    return categories;
  } catch (error) {
    console.error("Erreur lors de la récupération des catégories:", error);
    return [];
  }
},



  async updateCategorie(id: string, updatedData: Partial<Categorie>): Promise<void> {
    try {

    
      const docRef = doc(db, "categories", id);
      await updateDoc(docRef, updatedData);
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la catégorie ${id} :`, error);
      throw error;
    }
  },

  async deleteCategorie(id: string): Promise<void> {
    try {
      const docRef = doc(db, "categories", id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la catégorie ${id} :`, error);
      throw error;
    }
  }
};
