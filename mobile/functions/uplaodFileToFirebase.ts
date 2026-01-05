import { getStorage, ref, uploadBytesResumable, getDownloadURL, listAll } from "firebase/storage";
import { storage } from "../utils/firebase";
import { User } from "../utils/database";

// Fonction pour lister les fichiers dans un dossier spécifique
const listFiles = async (folder: string, user: User) => {
  try {
    // Vérifier que l'utilisateur est défini
    if (!user || !user.id) throw new Error("Utilisateur non valide");

    // Créer une référence pour le dossier
    const listRef = ref(storage, `images/${user.id}/${folder}`);

    // Récupérer la liste des fichiers
    const listResp = await listAll(listRef);
    return listResp.items;
  } catch (error) {
    console.error("Erreur lors du listing des fichiers :", error);
    return [];
  }
};

// Fonction pour uploader un fichier sur Firebase Storage
const uploadToFirebase = async (
  uri: string,
  name: string,
  folder: string,
  user: User,
  onProgress?: (progress: number) => void
): Promise<{ downloadUrl: string; metadata: any }> => {
  try {
    if (!user || !user.id) throw new Error("Utilisateur non valide");

    // Récupérer le blob depuis l'URI
    const fetchResponse = await fetch(uri);
    const theBlob = await fetchResponse.blob();

    // Référence du fichier dans Firebase Storage
    const imageRef = ref(getStorage(), `images/${user.id}/${folder}/${name}`);

    // Commencer l'upload
    const uploadTask = uploadBytesResumable(imageRef, theBlob);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          if (typeof onProgress === "function") {
            onProgress(progress);
          }
        },
        (error) => {
          console.error("Erreur d'upload :", error);
          reject(error);
        },
        async () => {
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          resolve({
            downloadUrl,
            metadata: uploadTask.snapshot.metadata,
          });
        }
      );
    });
  } catch (error) {
    console.error("Erreur lors de l'upload :", error);
    throw error;
  }
};

export { listFiles, uploadToFirebase };
