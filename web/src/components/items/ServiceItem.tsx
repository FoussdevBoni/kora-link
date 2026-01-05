import { memo } from 'react'
import { Button } from '../ui/Button'
import { Service } from '../../utils/database'

interface Props {
  service: Service
  handleDelete: (service: Service) => void
  handleEdit: (service: Service) => void,
  toggleToPause: (service: Service) => void
}

const ServiceItem = memo(({ service, handleDelete, handleEdit , toggleToPause }: Props) => {

  const length = 25


  
  const fallbackLetter = service.nom?.[0]?.toUpperCase() || '?'
  
  const handleEditClick = () => handleEdit(service)
  const handleDeleteClick = () => handleDelete(service)

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      {/* Image */}
      <td className="p-3 text-center">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white text-sm font-bold mx-auto">
            {fallbackLetter}
          </div>
        
      </td>
      
      {/* Nom */}
      <td className="p-3 text-sm font-medium text-gray-800 text-center">
        <span title={service.nom}>{service.nom}</span>
      </td>
       <td className="p-3 text-sm font-medium text-gray-800 text-center">
        <span title={service.livraisonTime}>{service.livraisonTime}</span>
      </td>
      
       {/* Réseravations en attente */}
      <td className="p-3 text-xs text-center">
        <span 
          className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full"
          title={`${length} ticket(s) en attente`}
        >
          {length}
        </span>
      </td>
      
      
      
      {/* Actions */}
      <td className="p-3 text-center">
          <div className="flex justify-center gap-2">
            
            <Button
              onClick={handleEditClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Modifier
            </Button>

            <Button
              onClick={handleDeleteClick}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Supprimer
            </Button>
              <Button
  onClick={() => toggleToPause(service)}
  aria-pressed={service.inPause}
  className={`text-white px-3 py-1 rounded text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2
    ${service.inPause 
      ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
      : "bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
    }`}
>
  {service.inPause ? "Reprendre" : "Pause"}
</Button>
          </div>
      
      </td>
    </tr>
  )
})

ServiceItem.displayName = 'ServiceItem'

export default ServiceItem