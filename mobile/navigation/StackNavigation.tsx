
// navigation/StackNavigation.tsx
import React, { ReactNode, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, View } from 'react-native';
import Home from '../screens/user/Home';
import SelectService from '../components/lists/SelectService';
import SelectServiceScreen from '../screens/user/SelectServiceScreen';
import BookTicket from '../screens/user/BookTicket';
import PayementScreen from '../screens/user/PayementAndBooking';
import ProfileScreen from '../screens/user/ProfileScreen';
import NotificationsScreen from '../screens/user/NotificationsScreen';
import TicketsScreen from '../screens/user/TicketsScreen';
import { useRealtimeNotification } from '../hooks/notifications/useRealtimeNotification';
import { User } from '../utils/database';
import RegisterScreen from '../screens/auth/RegisterScreen';
import StructureDetails from '../screens/user/StructureDetails';




const Stack = createStackNavigator();


const StackNavigation = ({ user }: { user: User }) => {
  const navigation = useNavigation();
  useRealtimeNotification(user.id)
 



  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" component={Home} />
      <Stack.Screen name="select-service" component={SelectServiceScreen} />
      <Stack.Screen name="service-details" component={BookTicket} />
      <Stack.Screen name="structure-details" component={StructureDetails} />
      <Stack.Screen name="confirm-ticket" component={PayementScreen} />
      <Stack.Screen name="profile" component={ProfileScreen} />
     <Stack.Screen name="notifications" component={NotificationsScreen} />
    <Stack.Screen name="tickets" component={TicketsScreen} />
   <Stack.Screen name="edit-profile" component={RegisterScreen} />







     





     




    </Stack.Navigator>
  );
};

export default StackNavigation;
