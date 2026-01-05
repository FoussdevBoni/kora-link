import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import {getDatabase} from 'firebase/database'
// Configuration principale
const firebaseConfig = {
  apiKey: "AIzaSyBlP6invIKCd8BQgWIikHKYjZ5BzcG1Wgg",
  authDomain: "quick-line-main.firebaseapp.com",
  projectId: "quick-line-main",
  storageBucket: "quick-line-main.firebasestorage.app",
  messagingSenderId: "698902044252",
  appId: "1:698902044252:web:cb408998d2a8c3f312d099",
  measurementId: "G-MP5NMYKDES"
};

// Configuration secondaire pour le storage
const storageFirebaseConfig = {
  apiKey: "AIzaSyAGoZlA-LHLi-j5_883LJ3KF5k7mjTL-Q8",
  authDomain: "indikmoi-89ad4.firebaseapp.com",
  databaseURL: "https://indikmoi-89ad4-default-rtdb.firebaseio.com",
  projectId: "indikmoi-89ad4",
  storageBucket: "indikmoi-89ad4.appspot.com",
  messagingSenderId: "982564547875",
  appId: "1:982564547875:web:f382920e2ab090d9c0f096",
  measurementId: "G-HGCDS7KX3P"
};

// Initialisation
const app = initializeApp(firebaseConfig);
const secondaryApp = initializeApp(storageFirebaseConfig, "secondary"); // nommer l'app secondaire

// Services
const db = getFirestore(app);
const database = getDatabase(app)
const auth = getAuth(app);
const storage = getStorage(secondaryApp); // stockage sur l'autre projet

export { db, auth, storage , database };
