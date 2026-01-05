import { 
  onValue, 
  ref, 
  query, 
  orderByChild, 
  equalTo, 
  Query, 
  off, 
  update,
  push,
  get,
  remove,
  set
} from "firebase/database";
import { Ticket } from "../utils/database";
import { database } from "../utils/firebase";
import { generateSecretKey } from "../functions/generateSecretKey";

export const ticketsService = {

  /**
   * Écoute tickets en temps réel sous la structure imbriquée tickets/{structureId}/{serviceId}/
   * Si attribute/value fourni, filtre uniquement sur cette clé (au niveau ticket)
   */
 getTickets(
  onTicketsChange: (tickets: Ticket[]) => void,
  structureId?: string,
  serviceId?: string,
  userId?: string,
  attribute?: keyof Ticket,
  value?: any
): () => void {
  
  if (userId) {
    // Cas récupération tickets d’un user via userTickets/{userId}
    const userTicketsRef = ref(database, `userTickets/${userId}`);

    // On va écouter les changements sur userTickets/{userId}
    const callback = async () => {
      const snapshot = await get(userTicketsRef);
      if (!snapshot.exists()) {
        onTicketsChange([]);
        return;
      }
      const userTickets = snapshot.val();

      const ticketsPromises = Object.values(userTickets).map(async (entry: any) => {
        const { structureId, serviceId, ticketId } = entry;
        const ticketSnap = await get(ref(database, `tickets/${structureId}/${serviceId}/${ticketId}`));
        if (!ticketSnap.exists()) return null;
        return { id: ticketId, ...(ticketSnap.val() as Omit<Ticket, "id">) };
      });

      const tickets = (await Promise.all(ticketsPromises)).filter(Boolean) as Ticket[];
      onTicketsChange(tickets);
    };

    onValue(userTicketsRef, callback);

    return () => {
      off(userTicketsRef, "value", callback);
    };
  }

  if (structureId && serviceId) {
    // Cas récupération tickets par service (comme avant)
    const ticketsRef = ref(database, `tickets/${structureId}/${serviceId}`);

    let ticketsQuery: Query = ticketsRef;
    if (attribute && value !== undefined) {
      ticketsQuery = query(ticketsRef, orderByChild(attribute), equalTo(value));
    }

    const callback = (snapshot: any) => {
      const data = snapshot.val();
      if (!data) return onTicketsChange([]);

      const tickets: Ticket[] = Object.entries(data).map(([id, ticket]) => ({
        id,
        ...(ticket as Omit<Ticket, "id">),
      }));

      onTicketsChange(tickets);
    };

    onValue(ticketsQuery, callback);

    return () => {
      off(ticketsQuery, "value", callback);
    };
  }

  // Aucun param valide : on renvoie vide immédiatement
  onTicketsChange([]);
  return () => {};
},


  /**
   * Récupère un ticket par son id, en nécessitant structureId et serviceId
   */
  async getTicketById(structureId: string, serviceId: string, id: string): Promise<Ticket | null> {
    const ticketRef = ref(database, `tickets/${structureId}/${serviceId}/${id}`);
    const snapshot = await get(ticketRef);
    if (!snapshot.exists()) return null;

    return { id, ...(snapshot.val() as Omit<Ticket, "id">) };
  },

  /**
   * Ajoute un nouveau ticket dans la structure imbriquée + ajoute dans userTickets
   * Retourne la clé générée
   */
  async addTicket(
    structureId: string,
    serviceId: string,
    ticketData: Omit<Ticket, "id" | "position" | "createdAt" | "updatedAt" | "statut" | "secretKey">
  ): Promise<string> {
    const ticketsRef = ref(database, `tickets/${structureId}/${serviceId}`);

    // 1. Récupérer tickets du même service pour trouver max position
    const snapshot = await get(ticketsRef);
    let maxPosition = 0;
    if (snapshot.exists()) {
      snapshot.forEach(childSnap => {
        const data = childSnap.val() as Ticket;
        if (typeof data.position === "number" && data.position > maxPosition) {
          maxPosition = data.position;
        }
      });
    }

    const nowISO = new Date().toISOString();
    const newTicket: Omit<Ticket, "id"> = {
      ...ticketData,
      position: maxPosition + 1,
      createdAt: nowISO,
      updatedAt: nowISO,
      statut: "en_attente",
      secretKey: generateSecretKey(),
    };

    // 2. Pousser dans la base sous tickets/{structureId}/{serviceId}/
    const newTicketRef = push(ticketsRef);
    await set(newTicketRef, newTicket);

    // 3. Dupliquer dans userTickets/{userId}/{ticketId}
    if (ticketData.userId) {
      const userTicketRef = ref(database, `userTickets/${ticketData.userId}/${newTicketRef.key}`);
      await set(userTicketRef, {
        structureId,
        serviceId,
        ticketId: newTicketRef.key,
        statut: newTicket.statut,
        createdAt: newTicket.createdAt,
      });
    }

    return newTicketRef.key!;
  },

  /**
   * Met à jour partiellement un ticket dans tickets et userTickets
   */
  async updateTicket(
    structureId: string,
    serviceId: string,
    ticketId: string,
    updates: Partial<Omit<Ticket, "id">>
  ): Promise<void> {
    try {
       const ticket = await ticketsService.getTicketById(structureId , serviceId , ticketId )
    const userId = ticket?.userId
    const ticketRef = ref(database, `tickets/${structureId}/${serviceId}/${ticketId}`);
    const userTicketRef = ref(database, `userTickets/${userId}/${ticketId}`);

    const timestamp = new Date().toISOString();

    await update(ticketRef, {
      ...updates,
      updatedAt: timestamp,
    });

    // Met à jour aussi dans userTickets
    await update(userTicketRef, {
      ...updates,
      updatedAt: timestamp,
    });

    } catch (error) {
      console.error(error)
      alert("Erreur ")
    }
  },

  /**
   * Supprime un ticket dans tickets et userTickets, et le copie dans cancelledTickets
   */
  async deleteTicket(
    structureId: string,
    serviceId: string,
    ticketId: string,
  ): Promise<void> {
       const ticket = await ticketsService.getTicketById(structureId , serviceId , ticketId )
    const userId = ticket?.userId
    const ticketRef = ref(database, `tickets/${structureId}/${serviceId}/${ticketId}`);
    const userTicketRef = ref(database, `userTickets/${userId}/${ticketId}`);
    const cancelledTicketRef = ref(database, `cancelledTickets/${ticketId}`);

 
    if (!ticket) throw new Error("Ticket not found");

    await remove(ticketRef);
    await remove(userTicketRef);

    // Enregistre dans cancelledTickets pour historique
    await set(cancelledTicketRef, ticket);
  },

 

};
