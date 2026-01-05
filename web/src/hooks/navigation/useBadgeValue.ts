

interface BadgeData {
  commandesLength: number;
  reservationsLength: number;
  prestatairesLength: number
}

export default function useBadgeValue() {
  
    

    const data: BadgeData = {
        commandesLength: 0,
        reservationsLength: 0,
        prestatairesLength: 0
    }

  return { data };
}
