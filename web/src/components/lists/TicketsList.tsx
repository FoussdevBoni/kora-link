import { useState } from "react";
import { Ticket } from "../../utils/database";
import { TicketItem } from "../items/TicketItem";

// Composant TicketsList modifié pour utiliser MockTicketItem
export function TicketsList({ 
  tickets, 
  isLoading = false, 
  onRefresh ,
  isAdmin
}: {
  tickets: Ticket[];
  isLoading?: boolean;
  onTicketClick?: (ticket: Ticket) => void;
  onRefresh?: () => void;
  isAdmin: boolean
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'position' | 'createdAt' | 'estimatedTime'>('position');

  const filteredAndSortedTickets = tickets
    .filter(ticket => {
      const matchesSearch = ticket.position.toString().includes(searchTerm) ||
        searchTerm === '';
      const matchesStatus = statusFilter === 'all' || ticket.statut === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'position':
          return a.position - b.position;
        case 'createdAt':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'estimatedTime':
          return a.estimatedTime - b.estimatedTime;
        default:
          return 0;
      }
    });

  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'en_attente', label: 'En attente' },
    { value: 'en_cours', label: 'En cours' },
    { value: 'terminé', label: 'Terminé' },
    { value: 'annulé', label: 'Annulé' }
  ];

  return (
    <div className="bg-white shadow-sm rounded-lg border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Liste des tickets</h2>
            <p className="text-sm text-gray-600 mt-1">
              {filteredAndSortedTickets.length} ticket{filteredAndSortedTickets.length > 1 ? 's' : ''} 
              {statusFilter !== 'all' && ` • Filtre: ${statusOptions.find(s => s.value === statusFilter)?.label}`}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={isLoading}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                Actualiser
              </button>
            )}
            
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Exporter
            </button>
            
            
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Rechercher par numéro de ticket..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'position' | 'createdAt' | 'estimatedTime')}
              className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="position">Trier par Position</option>
              <option value="createdAt">Trier par Date de création</option>
              <option value="estimatedTime">Trier par Temps estimé</option>
            </select>
          </div>
        </div>
      </div>

      <div className="overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <span className="text-gray-600">Chargement des tickets...</span>
          </div>
        ) : filteredAndSortedTickets.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun ticket trouvé</h3>
            <p className="text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'Aucun ticket ne correspond à vos critères de recherche.'
                : 'Commencez par créer votre premier ticket.'
              }
            </p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                  {isAdmin && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prestataire</th>}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durée</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Créé le</th>
              </tr>
            </thead>
            
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedTickets.map((ticket) => (
                <TicketItem
                  isAdmin={isAdmin}
                  key={ticket.id} 
                  ticket={ticket} 
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {filteredAndSortedTickets.length > 0 && !isLoading && (
        <div className="bg-white px-6 py-3 border-t border-gray-200">
          <div className="text-sm text-gray-700">
            Affichage de <span className="font-medium">{filteredAndSortedTickets.length}</span> ticket{filteredAndSortedTickets.length > 1 ? 's' : ''}
          </div>
        </div>
      )}
    </div>
  );
}
