import { useState, useEffect } from 'react';
import { Service, Ticket } from "../../utils/database";
import { TicketsList } from '../../components/lists/TicketsList';
import Modal from '../../components/ui/modal';
import TicketDetails from '../../components/details/TicketDetails';
import useTickets from '../../hooks/tickets/useTickets';
import { useAuth } from '../../hooks/auth/useAuth';
import useServices from '../../hooks/services/useServices';
import Loader from '../../components/ui/Loader';


interface Props {
  serviceId: string
}





// Composant principal TicketsPage
export  function TicketsByService({serviceId}:Props) {
 const {user} =   useAuth()

   const {tickets: ticketsData , loading: isLoading } = 
   useTickets({structureId: user?.id , serviceId})
  
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [openModal , setOpenModal] = useState(false)
  const [selectedTicket , setSelectedTicket] = useState<Ticket>()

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
          isAdmin={false}
          tickets={tickets}
          isLoading={isLoading}
          onRefresh={handleRefresh}
        />


        {
          openModal && selectedTicket && (
            <Modal 
             title={`Ticket ${selectedTicket.position}`}
            isOpen={openModal} onClose={()=>{
              setOpenModal(false)
            }}>
               <TicketDetails 
                  ticket={selectedTicket}
                 onTrait={()=>{
                  setOpenModal(false)
                 }}
               
               />
            </Modal>
          )
        }
      </div>
    </div>
  );
}



export default function TicketsPage() {
  const { user, loading } = useAuth()
  const { services, servicesLoading } = useServices({
    attribute: 'prestataireId',
    value: user?.id,
  })

  const [activeTab, setActiveTab] = useState<string | null>(null)

  useEffect(() => {
    if (services && services.length > 0 && !activeTab) {
      setActiveTab(services[0].id)
    }
  }, [services])

  if (loading || servicesLoading || !services || services.length === 0) {
    return <Loader />
  }

  return (
    <div className="p-4">
      <div className="flex gap-4 mb-6">
        {services.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-4 py-2 rounded ${
              activeTab === item.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {item.nom}
          </button>
        ))}
      </div>

      {activeTab && <TicketsByService serviceId={activeTab} />}
    </div>
  )
}
