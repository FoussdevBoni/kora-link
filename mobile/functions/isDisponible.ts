import { Disponibility } from "../utils/database";

export function isOpenNow(disponibilities: Disponibility[]): boolean {
  if (!disponibilities || disponibilities.length === 0) {
    return false;
  }

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return disponibilities.some(({ start, end }) => {
    const [startHour, startMinute] = start.split(':').map(Number);
    const [endHour, endMinute] = end.split(':').map(Number);

    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;

    if (startMinutes <= endMinutes) {
      // Créneau normal (ex: 08:00 → 17:00)
      return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
    } else {
      // Créneau de nuit (ex: 22:00 → 02:00)
      return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
    }
  });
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

export const isStructureOpen = (
  joursDisponibles: JourDisponible[],
  datesFeries: DateFerie[]
): boolean => {
  const now = new Date();
  const jourSemaine = now.toLocaleDateString('fr-FR', { weekday: 'long' }).toLowerCase(); // exemple : "lundi"
  const heureActuelle = now.toTimeString().slice(0, 5); // "HH:mm"
  const dateAuj = now.toISOString().split('T')[0]; // "YYYY-MM-DD"

  // 🔒 Vérification jour férié
  const estFerie = datesFeries.some((ferie) => {
    if (ferie.recurring) {
      const [_, moisFerie, jourFerie] = ferie.date.split('-');
      const [__, moisActuel, jourActuel] = dateAuj.split('-');
      return moisFerie === moisActuel && jourFerie === jourActuel;
    }
    return ferie.date === dateAuj;
  });

  if (estFerie) return false;

  // 📅 Vérification jour d'ouverture actif
  const dispoDuJour = joursDisponibles.find(
    (j) => j.jour.toLowerCase() === jourSemaine && j.actif
  );

  if (!dispoDuJour) return false;

  // ⏱️ Vérification de la plage horaire
  return (
    heureActuelle >= dispoDuJour.heureDebut &&
    heureActuelle <= dispoDuJour.heureFin
  );
};


