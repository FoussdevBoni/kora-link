import { User } from './../utils/database';
import { collection, getDocs, doc, getDoc, updateDoc, deleteDoc, where, query } from 'firebase/firestore';
import { db } from '../utils/firebase';
import { getDataByDate } from '../functions/getDataByDate';



const usersService = {
  // Récupérer tous les utilisateurs
  async getUsers(time?: 'week' | 'month' | 'year' | 'day'): Promise<User[]> {
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersList: User[] = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as User[];
      const users = usersList.filter(item=>(item.role!=='admin'))

      return  time ? getDataByDate(users , time): users;
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
      throw new Error('Erreur lors de la récupération des utilisateurs');
    }
  },

  // Récupérer les utilisateurs par un attribut donné
 async getUsersByAttribute(
    attribute: string,
    value: string | number,
    time?: 'week' | 'month' | 'year' | 'day'
  ): Promise<User[]> {
    try {
      const usersCollection = collection(db, 'users');
      const usersQuery = query(
        usersCollection,
        where(attribute, '==', value),
      );
      const snapshot = await getDocs(usersQuery);

      const users: User[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as User[];
      console.log("users" , users)

      return time ? getDataByDate(users , time) : users;
    } catch (error) {
      console.error(`Error fetching users by ${attribute}:`, error);
      throw error;
    }
  },
  


  // Récupérer un utilisateur par son ID
  async getUserById(userId: string): Promise<User | null> {
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (!userDoc.exists()) {
        return null;
      }
      return {
        id: userDoc.id,
        ...userDoc.data(),
      } as User;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'utilisateur:', error);
      throw new Error('Erreur lors de la récupération de l\'utilisateur');
    }
  },


   // Mettre à jour un utilisateur
   async updateUser(userId: string, updatedData: Partial<User>): Promise<string> {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, updatedData);
      return 'Utilisateur mis à jour avec succès';
    } catch (error) {
      console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
      throw new Error('Erreur lors de la mise à jour de l\'utilisateur'+ ',' +error);
    }
  },
  // Supprimer un utilisateur
  async deleteUser(userId: string): Promise<string> {
    try {
      const userRef = doc(db, 'users', userId);
      await deleteDoc(userRef);
      return 'Utilisateur supprimé avec succès';
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'utilisateur:', error);
      throw new Error('Erreur lors de la suppression de l\'utilisateur');
    }
  },


};

export default usersService;
