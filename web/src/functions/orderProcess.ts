
import { transactionsService } from "../services/reservationsService";
import { CartItem, Product, Transaction } from "../utils/database";

export const orderProcess = async (cart: CartItem[], commandeData: any) => {
  const deliveryFrais = 500;

  // Calcul du subtotal
  const subtotal = cart.reduce((acc, item) => acc + item.prix * (item.quantity || 1), 0);

  try {
    // Création des commandes (en série ou parallèle selon logique business)
    const commandes = cart.map((item) => {
      const newCommande: Transaction = {
        ...commandeData,
        amount: item.prix * (item.quantity || 1),
        productId: item.id || '',
        vendeurId: item.vendeurId,
        status: "pending",
        price: item.prix,
        quantity: item.quantity,
        type: item.type==='good' ? 'commande': 'reservation',
        date: new Date().toISOString()
      };
      return transactionsService.createTransaction(newCommande);
    });

    await Promise.all(commandes); 

  
    
  } catch (error) {
    console.error("Erreur lors du processus de commande :", error);
    throw error;
  }
};
