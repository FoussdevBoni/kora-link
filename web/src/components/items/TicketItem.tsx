import { usePrestataire } from "../../hooks/prestataires/usePrestataire";
import { useService } from "../../hooks/services/useService";
import useUser from "../../hooks/users/useUser";
import { Ticket } from "../../utils/database";
import { Button } from "../ui/Button";
import { ticketsService } from "../../services/ticketsService";
import { envoyerNotification } from "../../functions/envoyerNotifications";


interface Props {
  isAdmin: boolean,
   ticket: Ticket; 
}
// Composant TicketItem modifié pour utiliser les données mockées
export function TicketItem({ ticket , isAdmin }: Props) {
  const {user} = useUser({userId: ticket.userId})
  const {service} = useService({serviceId: ticket.serviceId})
  const {prestataire} = usePrestataire({prestataireId: ticket.prestataireId})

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

     const handleTicketClick = async () => {
      if (!user?.id || !service?.id || ! ticket.id) {
        alert("Une erreur s'est produite. Assurez-vous que vous êtes connecté")
        return
      }
    const statut: Ticket['statut'] = ticket.statut === 'en_attente'? 'en_cours': 'terminé'
    
    try {
      const updatedTicket = {
        ...ticket,
        statut: statut,
        updatedAt: new Date().toISOString()
      };
      
      await ticketsService.updateTicket(service?.prestataireId , service?.id , ticket.id , updatedTicket);

      await envoyerNotification(ticket.userId , {
        title: statut==='en_cours'? "Ticket en traitement": "Ticket terminé",
        body: statut==='en_cours'? "C'est à votre tour actuellement": "Votre ticket a été traité avec succès",
        createdAt: new Date().toISOString(),
        read: false,
        type: statut==='en_cours'? "info": "success",
        priority: statut==='en_cours'? "high":"low",
        ticketId: ticket.id || "",
      })

      alert("Validé avec succès")
    } catch (error) {
      console.error('Error updating ticket:', error);
    } finally {
    }
  };


  return (
    <tr 
      className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200 cursor-pointer group"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <span className="text-sm font-bold text-blue-700">#{ticket.position}</span>
        
          </div>
         
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-xs font-semibold text-gray-600">
              {user?.nom.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="text-sm font-medium text-gray-900">
            {user?.nom || 'Utilisateur inconnu'}
          </div>
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-xs font-semibold text-purple-600">S</span>
          </div>
          <div className="text-sm font-medium text-gray-900">
            {service?.nom || 'Service inconnu'}
          </div>
        </div>
      </td>

       {
        isAdmin &&  <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-gray-900">
          {prestataire?.nom || 'Prestataire inconnu'}
        </div>
      </td>
       }

     

      <td className="px-6 py-4 whitespace-nowrap">
       <Button  isActive={ticket.statut==='en_attente' || ticket.statut==='en_cours'} 
       className={` w-full  ${getStatusColor(ticket.statut)}`}
       onClick={()=>{
        handleTicketClick()
       }}
       >
          {{
         en_attente: 'Commencer',
          en_cours: 'Terminer',
         terminé: 'Fini',
         annulé: 'Annulé',
          }[ticket.statut]}
       </Button>
       
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center text-sm text-gray-900">
          <span className="font-medium">{ticket.estimatedTime}</span>
          <span className="text-gray-500 ml-1">min</span>
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">
          <div className="font-medium">
            {new Date(ticket.createdAt).toLocaleDateString('fr-FR')}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(ticket.createdAt).toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>
      </td>
    </tr>
  );
}