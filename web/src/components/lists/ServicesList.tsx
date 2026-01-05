import { memo, useMemo } from 'react'
import { Service } from '../../utils/database'
import Loader from '../ui/Loader'
import ServiceItem from '../items/ServiceItem'

interface Props {
  services: Service[]
  handleDelete: (service: Service) => void
  handleEdit: (service: Service) => void,
  toggleToPause: (service: Service) => void,
  loading?: boolean
  searchTerm?: string

}

const ServicesList = memo(({
  services,
  handleDelete,
  handleEdit,
  toggleToPause,
  loading = false,
  searchTerm = '',

}: Props) => {
  // Filtrage et tri des produits
  const filteredAndSortedServices = useMemo(() => {
    let filtered = services

    // Filtrage par terme de recherche
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim()
      filtered = services.filter(service =>
        service.nom?.toLowerCase().includes(term) ||
        service.description?.toLowerCase().includes(term)
      )
    }

    // Tri des produits
    return [...filtered]
  }, [services, searchTerm])

  if (loading) {
    return (
      <Loader />
    )
  }



  if (services.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📦</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucun produit disponible
        </h3>
        <p className="text-gray-600">
          Commencez par ajouter votre premier produit.
        </p>
      </div>
    )
  }

  if (filteredAndSortedServices.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🔍</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucun produit trouvé
        </h3>
        <p className="text-gray-600">
          Essayez de modifier votre recherche : "{searchTerm}"
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                
              </th>
              <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nom
              </th>
              
              
                   <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Temps estimé
                </th>
                 <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tickets en cours
                </th>
              
              <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAndSortedServices.map((service) => (
              <ServiceItem
                toggleToPause={toggleToPause}
                key={service.id}
                service={service}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
              />
            ))}
          </tbody>
        </table>
      </div>
      
     
    </div>
  )
})

ServicesList.displayName = 'ServicesList'

export default ServicesList