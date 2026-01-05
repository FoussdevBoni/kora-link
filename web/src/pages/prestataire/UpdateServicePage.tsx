import { useState, useCallback } from 'react'
import ServiceForm from '../../components/forms/ServiceForm'
import { useAuth } from '../../hooks/auth/useAuth'
import { Service } from '../../utils/database'
import { useLocation, useNavigate } from 'react-router-dom'
import Breadcrumb from '../../components/ui/Breadcrumb'
import { servicesService } from '../../services/servicesService'

export default function UpdateServicePage() {
  const { user } = useAuth()
  const location = useLocation()
  const serviceToUpdate = location.state
  const navigate  = useNavigate()

 
  
  const [isSubmitting, setIsSubmitting] = useState(false)



  const handleSubmit = useCallback(async (serviceData: Partial<Service>) => {
    console.log(serviceData)

    setIsSubmitting(true)
    try {
      // Ajout des données automatiques
      const newServiceData : any = {
        ...serviceData,
      }

      await servicesService.updateService( newServiceData.id , newServiceData)
      navigate(-1)
    } catch (error) {
      console.error('Erreur lors de la création du produit:', error)
      // Ici vous pouvez ajouter une notification d'erreur
    } finally {
      setIsSubmitting(false)
    }
  }, [isSubmitting, user])

  const handleCancel = useCallback(() => {
    navigate('/prestataire/services')
  }, [])






 


  return (
    <>
   
       <Breadcrumb routeName="Précédent" pageName="Modifier un service" />

      
      <ServiceForm
        layout={user?.layout || 'admin'}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
        service={serviceToUpdate}
      />
      
        


        
        
      
      


    
    </>
  )
}  