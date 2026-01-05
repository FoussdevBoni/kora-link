import { CollectionName, Layout } from "../utils/database"

// Mapping bien typé :
const collectionNames: Record<Layout, CollectionName> = {
    restaurant: 'plats',
    supermarket: 'articles',
    hotel: 'logements',
    pharmacie: 'medicaments',
    agenceTransport: "plats",
    admin: "plats"
}

// Fonction avec retour typé :
const getCollectionName = (layout: Layout): CollectionName => {
  return collectionNames[layout]
}

export { getCollectionName }
