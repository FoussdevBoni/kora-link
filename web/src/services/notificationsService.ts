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
  get
} from "firebase/database";
import { Notification } from "../utils/database";
import { database } from "../utils/firebase";

export const notificationsService = {
  /**
   * Écoute notifications en temps réel et retourne la fonction unsubscribe.
   */
  getNotifications(
    onNotificationsChange: (notifications: Notification[]) => void,
    attribute?: keyof Notification,
    value?: any
  ): () => void {
    const notificationsRef = ref(database, "notifications");

    let notificationsQuery: Query = notificationsRef;
    if (attribute && value !== undefined) {
      notificationsQuery = query(notificationsRef, orderByChild(attribute), equalTo(value));
    }

    // Callback Firebase à passer à onValue et off
    const callback = (snapshot: any) => {
      const data = snapshot.val();
      if (!data) return onNotificationsChange([]);

      const notifications: Notification[] = Object.entries(data).map(([id, notification]) => ({
        id,
        ...(notification as Omit<Notification, "id">),
      }));

      onNotificationsChange(notifications);
    };

    onValue(notificationsQuery, callback);

    // Return unsubscribe function — enlever l’écoute en passant la même callback
    return () => {
      off(notificationsQuery, 'value', callback);
    };
  },

    async getNotificationById(id: string): Promise<Notification | null> {
    const notificationRef = ref(database, `notifications/${id}`);
    const snapshot = await get(notificationRef);
    if (!snapshot.exists()) return null;

    return { id, ...(snapshot.val() as Omit<Notification, "id">) };
  },

  /**
   * Ajoute un nouveau notification et retourne la clé générée.
   */
  async addNotification(notificationData: Omit<Notification, "id">): Promise<string> {
    const notificationsRef = ref(database, "notifications");
    const newNotificationRef = push(notificationsRef);
    await update(newNotificationRef, notificationData); // update pour écrire les données
    return newNotificationRef.key!;
  },

  /**
   * Met à jour partiellement un notification existant par id.
   */
  async updateNotification(id: string, updates: Partial<Omit<Notification, "id">>): Promise<void> {
    const notificationRef = ref(database, `notifications/${id}`);
    await update(notificationRef, updates);
  },
};
