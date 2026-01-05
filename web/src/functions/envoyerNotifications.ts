import { ref, push, set } from 'firebase/database';
import { database } from '../utils/firebase';
import { Notification } from '../utils/database';

export const envoyerNotification = async (userId: string, notification: Notification) => {
  const notifRef = push(ref(database, `notifications/${userId}`));

  await set(notifRef, notification);
};
