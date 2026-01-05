


 export interface Categorie{
    id?: string,
    value: string,
    label: string
    logo: string
  }

export interface User {
  email: string,
  nom: string,
  tel: string,
  password: string,
  ville: string,
  pays: string,
  id?: string,
  solde: number | 0,
  address: string;
  date: string
  }
 
  export interface JourDisponible {
  id: string;
  jour: string;
  heureDebut: string;
  heureFin: string;
  actif: boolean;
}

// Types
export interface DateFerie {
  id: string;
  nom: string;
  date: string;
  recurring?: boolean;
}


  
  export interface Prestataire {
    pays?: string;
    nom?: string;
    ville?: string,
    profile?: string;
    likes?: number,
    reviews?: string[],
    rating?: number,
    date?: string,
    location: any,
    id?: any, 
    adresse: string,
    tel?: string,
    whatsapp?: string,
    email: string;
    password?: string,
    statut: 'En attente' | 'Accepté' | 'Refusé'  ;
    about?: string,
    category?: string;
    role?: 'admin' | 'prestataire',
    datesFeries: DateFerie[] | [],
    joursDisponibles: JourDisponible[] | [],
    isOpen?: boolean,
    inPause: boolean
  }
  

  

   
 



  

  export interface Ticket {
  id?: string;
  userId: string;
  prestataireId: string;
  serviceId: string;
  statut: 'en_attente' | 'en_cours' | 'terminé' | 'annulé';
  createdAt:  string; // timestamp
  updatedAt: string,
  estimatedTime: number; 
  position: number;
  startedAt?: string;
  closedAt?: string;
  canceledAt?: string,
  secretKey?: string
}

 export interface Disponibility {
  start: string,
  end: string
 }
  
 export interface Service {
   id: string;
  prestataireId: string;
  nom: string;
  description?: string;
  isActive: boolean;
  category: string,
  disponibilities: Disponibility[],
  livraisonTime: number , 
  prix: number,
  inPause?: boolean,
  rating?: number,
  reviews: string[],
    isPayant: boolean
}


export interface Notification {
  id: string;
  body: string;
  title: string;
  createdAt: string;
  type?: 'info' | 'success' | 'warning' | 'error' | 'ticket' | 'system';
  read: boolean;
  priority?: 'low' | 'medium' | 'high';
  actionable?: boolean;
  transactionId?: string
}

export interface Review{
 id?: string,
 rating: number,
 comment: string,
 userId: string,
 serviceId: string,
 prestataireId: string
}
   