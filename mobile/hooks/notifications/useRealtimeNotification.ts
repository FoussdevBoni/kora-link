import { useEffect, useState, useRef } from 'react';
import { ref, onValue, update, remove } from 'firebase/database';
import { database } from '../../utils/firebase';
import * as Notifications from 'expo-notifications';

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export const useRealtimeNotification = (userId: string) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const lastNotifKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const notifRef = ref(database, `notifications/${userId}`);

    const unsubscribe = onValue(notifRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setNotifications([]);
        setUnreadCount(0);
        return;
      }

      const notifArray: NotificationItem[] = Object.entries(data).map(
        ([key, value]: any) => ({
          id: key,
          title: value.title,
          body: value.body,
          createdAt: value.createdAt,
          read: value.read ?? false,
          ...value
        })
      );

      setNotifications(notifArray);
      const unread = notifArray.filter((n) => !n.read).length;
      setUnreadCount(unread);

      // Notification locale uniquement si nouvelle notification
      const lastKey = Object.keys(data).pop();
      if (lastNotifKeyRef.current !== lastKey) {
        lastNotifKeyRef.current = lastKey;
        const lastNotif = data[lastKey];

        Notifications.scheduleNotificationAsync({
          content: {
            title: lastNotif.title,
            body: lastNotif.body,
            sound: 'default',
          },
          trigger: null,
        });
      }
    });

    return () => unsubscribe();
  }, [userId]);

  // ✅ Marquer toutes les notifications comme lues
  const markAllAsRead = async () => {
    const updates: { [key: string]: any } = {};
    notifications.forEach((notif) => {
      if (!notif.read) {
        updates[`notifications/${userId}/${notif.id}/read`] = true;
      }
    });
    await update(ref(database), updates);
  };

  // ✅ Marquer une seule notification comme lue
  const markAsRead = async (notificationId: string) => {
    await update(ref(database, `notifications/${userId}/${notificationId}`), {
      read: true,
    });
  };

  // ❌ Supprimer toutes les notifications
  const deleteAll = async () => {
    await remove(ref(database, `notifications/${userId}`));
  };

  // ❌ Supprimer une seule notification
  const deleteOne = async (notificationId: string) => {
    await remove(ref(database, `notifications/${userId}/${notificationId}`));
  };

  return {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    deleteAll,
    deleteOne,
  };
};
