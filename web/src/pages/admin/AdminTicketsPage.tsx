import { useState, useEffect } from 'react';
import { Ticket } from "../../utils/database";
import { TicketsList } from '../../components/lists/TicketsList';
import useTickets from '../../hooks/tickets/useTickets';







// Composant principal TicketsPage
export default function TicketsPage() {
  const {tickets: ticketsData , loading: isLoading } = useTickets({})
  const [tickets, setTickets] = useState<Ticket[]>([]);

  // Simulation du chargement des données
  useEffect(() => {
    setTickets(ticketsData)
  }, [ticketsData]);





  const handleRefresh = async () => {
    window.location.reload()
  };

  // Statistiques pour le dashboard
  const stats = {
    total: tickets.length,
    enAttente: tickets.filter(t => t.statut === 'en_attente').length,
    enCours: tickets.filter(t => t.statut === 'en_cours').length,
    termine: tickets.filter(t => t.statut === 'terminé').length,
    annule: tickets.filter(t => t.statut === 'annulé').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Tickets</h1>
          <p className="mt-2 text-gray-600">
            Gérez et suivez tous les tickets de votre système de file d'attente
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-sm text-gray-600">Total tickets</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-amber-600">{stats.enAttente}</div>
            <div className="text-sm text-gray-600">En attente</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-blue-600">{stats.enCours}</div>
            <div className="text-sm text-gray-600">En cours</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-emerald-600">{stats.termine}</div>
            <div className="text-sm text-gray-600">Terminés</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-2xl font-bold text-red-600">{stats.annule}</div>
            <div className="text-sm text-gray-600">Annulés</div>
          </div>
        </div>

        {/* Liste des tickets */}
        <TicketsList
          isAdmin={true}
          tickets={tickets}
          isLoading={isLoading}
          onRefresh={handleRefresh}
        />
      </div>
    </div>
  );
}