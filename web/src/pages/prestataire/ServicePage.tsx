import { useState, useCallback } from 'react'
import ServicesList from "../../components/lists/ServicesList"
import { useAuth } from "../../hooks/auth/useAuth"
import { Service } from "../../utils/database"
import useServices from '../../hooks/services/useServices'
import { useNavigate } from 'react-router-dom'

export default function ServicesPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { services, servicesLoading, deleteService , updateService } = useServices({
     attribute: 'prestataireId' , value: user?.id })
  const [searchTerm, setSearchTerm] = useState('')



  const isAdmin = user?.role === 'admin'

 

  const handleEdit = useCallback((service: Service) => {
    // Navigation vers la page d'édition
    navigate(`/prestataire/update-service` , {state: service})
  }, [])

const toggleToPause = async (service: Service)=>{
 try {
  updateService({
    ...service,
    inPause: !service.inPause
   })
 
 } catch (error) {
  
 }
}

  const mainServices = services

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Gestion des services
        </h1>
        <p className="text-gray-600">
          {mainServices.length} services(s) disponible(s)
        </p>
      </div>

      {/* Barre de contrôles */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Recherche */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          

          {/* Bouton d'ajout (admin uniquement) */}
          {!isAdmin && (
            <button
              onClick={() => {
                navigate('/prestataire/new-service')
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              + Ajouter un service
            </button>
          )}
        </div>
      </div>

      {/* Liste des produits */}
      <ServicesList
        services={mainServices}
        handleDelete={deleteService}
        handleEdit={handleEdit}
        loading={servicesLoading}
        searchTerm={searchTerm}
        toggleToPause={toggleToPause}
 
      />

     
    </div>
  )
}