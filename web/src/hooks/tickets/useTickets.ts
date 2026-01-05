import { useEffect, useState } from 'react';
import { Ticket } from '../../utils/database';
import { ticketsService } from '../../services/ticketsService';

interface Props {
  attribute?: keyof Ticket;
  value?: any;
  statut?: Ticket['statut'];
  serviceId?: string,
  structureId?: string;
  userId?: string
}

export default function useTickets({ attribute, value, statut , structureId ,
   serviceId , userId }: Props) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const [enCoursCount, setEnCoursCount] = useState(0);
  const [termineCount, setTermineCount] = useState(0);
  const [enAttenteCount, setEnAttenteCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = ticketsService.getTickets(
      (fetchedTickets: Ticket[]) => {
        let filtered = fetchedTickets;

        if (statut) {
          filtered = filtered.filter(t => t.statut === statut);
        }

        setTickets(filtered);

        // Utiliser filter pour compter
        setEnCoursCount(fetchedTickets.filter(t => t.statut === 'en_cours').length);
        setTermineCount(fetchedTickets.filter(t => t.statut === 'terminé').length);
        setEnAttenteCount(fetchedTickets.filter(t => t.statut === 'en_attente').length);

        setLoading(false);
      },
      structureId,
      serviceId,
      userId,
      attribute,
      value

    
    );

    return () => {
      unsubscribe();
    };
  }, [attribute, value, statut , structureId , serviceId]);

  return {
    tickets,
    loading,
    error,
    enCoursCount,
    termineCount,
    enAttenteCount,
  };
}
