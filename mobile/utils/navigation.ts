// types/navigation.ts

import { StackNavigationProp } from "@react-navigation/stack";
import { Prestataire, Service } from "./database";

export type RootStackParamList = {
    // Auth screens
    'login': undefined;
    'register': undefined;
    'forgot-password': undefined;
  
    // Layouts
    'user': any;
    'select-service': {structure: Prestataire};
    'confirm-ticket': {service: Service};
    'service-details': {service: Service}

    // details
       'structure-details': {structure: Prestataire};

    'home': undefined
    'profile': undefined
    'edit-profile': undefined
    'notifications': undefined
    'tickets': undefined




   
    
  };


  
  
  export type NavigationProp = StackNavigationProp<RootStackParamList>;
