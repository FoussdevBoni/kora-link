import React, { useMemo } from "react";
import useTickets from "../tickets/useTickets";
import { Service, Ticket } from "../../utils/database";

interface Props {
  service?: Service;
  position: number;
}

export default function useEstimatedTime({ service, position }: Props) {
  // Protection si service ou IDs non définis, on récupère pas de tickets
  const { tickets } = useTickets(
    service && service.prestataireId && service.id
      ? {
          structureId: service.prestataireId,
          serviceId: service.id,
          attribute: "statut",
          value: "en_attente",
        }
      : {}
  );

  // Memo pour recalculer uniquement à chaque changement de tickets ou position
  const pendingBefore = useMemo(() => {
    if (!tickets || tickets.length === 0) return [];

    return tickets.filter(
      (ticket) =>
        typeof ticket.position === "number" && ticket.position < position
    );
  }, [tickets, position]);

  const estimatedMinutes =
    pendingBefore.length * (service?.livraisonTime ?? 5);

  return {
    estimatedMinutes,
    pendingBeforeCount: pendingBefore.length,
  };
}
