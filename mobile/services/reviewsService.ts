import { db } from '../utils/firebase';
import { Review } from './../utils/database';
import { 
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, 
  query, where 
} from 'firebase/firestore';
import { servicesService } from './servicesService';
import { prestatairesService } from './prestatairesService';

export const reviewsService = {
  
 async createReview(review: Review): Promise<void> {
  try {
    const ref = doc(collection(db, "reviews"));
    await setDoc(ref, review);

    const { rating, serviceId, prestataireId } = review;

    // Récupération des données existantes
    const service = await servicesService.getServiceById(serviceId);
    const prestataire = await prestatairesService.getPrestataireById(prestataireId);

    // Mise à jour de la liste des reviews (on ajoute l'ID de celle-ci)
    const updatedServiceReviews = [...(service.reviews || []), ref.id];
    const updatedPrestataireReviews = [...(prestataire.reviews || []), ref.id];

    // Nouveau rating moyen pour le service
    const totalServiceRating = (service.rating || 0) * (service.reviews?.length || 0) + rating;
    const newServiceRating = totalServiceRating / updatedServiceReviews.length;

    // Nouveau rating moyen pour le prestataire
    const totalPrestataireRating = (prestataire.rating || 0) * (prestataire.reviews?.length || 0) + rating;
    const newPrestataireRating = totalPrestataireRating / updatedPrestataireReviews.length;

    // Mise à jour du service
    await servicesService.updateService(serviceId, {
      rating: parseFloat(newServiceRating.toFixed(2)),
      reviews: updatedServiceReviews
    });

    // Mise à jour du prestataire
    await prestatairesService.updatePrestataire(prestataireId, {
      rating: parseFloat(newPrestataireRating.toFixed(2)),
      reviews: updatedPrestataireReviews
    });

  } catch (error) {
    console.error("Erreur lors de la création de la review :", error);
    throw error;
  }
},

  async getReviewById(id: string): Promise<Review | null> {
    try {
      const docRef = doc(db, "reviews", id);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? (docSnap.data() as Review) : null;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la review ${id} :`, error);
      throw error;
    }
  },

 

 async getReviews(attribute?: keyof Review, value?: any) {
  try {
    const reviewsCollection = collection(db, 'reviews');

    let reviewssQuery;
    if (attribute && value !== undefined) {
      reviewssQuery = query(reviewsCollection, where(attribute, '==', value));
    } else {
      reviewssQuery = reviewsCollection; // Pas de filtre, on récupère tout
    }

    const snapshot = await getDocs(reviewssQuery);
    const reviews: Review[] = snapshot.docs.map((doc) => ({
      id: doc.id,
     
      ...doc.data() as Review,
       location: {
       latitude: 6.3703,
       longitude: 2.3912,
       accuracy: 15
      },
    })) as Review[];


    return reviews;
  } catch (error) {
    console.error("Erreur lors de la récupération des reviews:", error);
    return [];
  }
},



  async updateReview(id: string, updatedData: Partial<Review>): Promise<void> {
    try {
      const docRef = doc(db, "reviews", id);
      await updateDoc(docRef, updatedData);
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la review ${id} :`, error);
      throw error;
    }
  },

  async deleteReview(id: string): Promise<void> {
    try {
      const docRef = doc(db, "reviews", id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la review ${id} :`, error);
      throw error;
    }
  }
};
