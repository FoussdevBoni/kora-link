// src/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Utilise localStorage comme moteur de stockage

import cartSlice from './cartSlice'; // Assurez-vous que CartState est bien importé

// Configuration pour redux-persist
const persistConfig = {
  key: 'root', // Nom de la clé racine dans le stockage
  storage, // Utilise le stockage local (localStorage)
  blacklist: ['nav', 'authing'], // Exclure certains slices de la persistance
};

// Combine les reducers (utile si tu veux en ajouter plus tard)
const rootReducer = combineReducers({
  cart: cartSlice,
});

// Applique redux-persist au rootReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure le store Redux avec le reducer persistant et les middlewares
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore certains chemins ou types si nécessaire
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// Crée l'instance persistor
export const persistor = persistStore(store);

// Types pour RootState et AppDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
