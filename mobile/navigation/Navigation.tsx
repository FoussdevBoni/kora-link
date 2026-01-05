




import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import StackNavigation from './StackNavigation';
import { useAuth } from '../hooks/auth/useAuth';

const RootNavigator = () => {
const {user} = useAuth()
  return (
    <NavigationContainer>
      {user ? <StackNavigation user={user}/> :   <AuthNavigator />}
    </NavigationContainer>
  );
};

export default RootNavigator;







