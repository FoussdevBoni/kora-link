import { useState } from 'react'
import { ticketsService } from '../../services/ticketsService';
import { useService } from '../../hooks/services/useService';
import useUser from '../../hooks/users/useUser';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import { Ticket } from '../../utils/database';


interface Props {
  ticket: Ticket;
  onTrait: (ticket: Ticket) => void;
}

export default function TicketDetails({ ticket, onTrait }: Props) {
  const [traiting, setTraiting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {service } = useService({serviceId: ticket.serviceId})
  const {user} = useUser({userId: ticket.userId})
  const {prestataire} = usePrestataire({prestataireId: ticket.prestataireId})
  
  const traitTicket = async (statut: Ticket['statut']) => {
    setTraiting(true);
    setError(null);
    
    try {
      const updatedTicket = {
        ...ticket,
        statut: statut,
        updatedAt: new Date().toISOString()
      };
      
      await ticketsService.updateTicket(prestataire?.id , ticket.serviceId, ticket.id || "", updatedTicket);
      onTrait(updatedTicket);
    } catch (error) {
      setError('Erreur lors de la mise à jour du ticket');
      console.error('Error updating ticket:', error);
    } finally {
      setTraiting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR');
  };

  const getStatusColor = (status: Ticket['statut']) => {
    switch (status) {
      case 'en_attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'en_cours':
        return 'bg-blue-100 text-blue-800';
      case 'terminé':
        return 'bg-green-100 text-green-800';
      case 'annulé':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: Ticket['statut']) => {
    switch (status) {
      case 'en_attente':
        return 'En attente';
      case 'en_cours':
        return 'En cours';
      case 'terminé':
        return 'Terminé';
      case 'annulé':
        return 'Annulé';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Détails du Ticket 
        </h2>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.statut)}`}>
          {getStatusLabel(ticket.statut)}
        </span>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Client
          </label>
          <p className="text-gray-900">{user?.nom}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Structure
          </label>
          <p className="text-gray-900">{prestataire?.nom}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Service
          </label>
          <p className="text-gray-900">{service?.nom}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Position dans la file
          </label>
          <p className="text-gray-900">#{ticket.position}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Temps estimé
          </label>
          <p className="text-gray-900">{ticket.estimatedTime} minutes</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Créé le
          </label>
          <p className="text-gray-900">{formatDate(ticket.createdAt)}</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Dernière mise à jour
          </label>
          <p className="text-gray-900">{formatDate(ticket.updatedAt)}</p>
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Actions
        </h3>
        
        <div className="flex flex-wrap gap-3">
          {ticket.statut === 'en_attente' && (
            <>
              <button
                onClick={() => traitTicket('en_cours')}
                disabled={traiting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {traiting ? 'Traitement...' : 'Commencer le traitement'}
              </button>
              <button
                onClick={() => traitTicket('annulé')}
                disabled={traiting}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {traiting ? 'Traitement...' : 'Annuler'}
              </button>
            </>
          )}

          {ticket.statut === 'en_cours' && (
            <>
              <button
                onClick={() => traitTicket('terminé')}
                disabled={traiting}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {traiting ? 'Traitement...' : 'Marquer comme terminé'}
              </button>
              <button
                onClick={() => traitTicket('annulé')}
                disabled={traiting}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {traiting ? 'Traitement...' : 'Annuler'}
              </button>
            </>
          )}

          {(ticket.statut === 'terminé' || ticket.statut === 'annulé') && (
            <p className="text-gray-600 italic">
              Aucune action disponible pour ce statut.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}