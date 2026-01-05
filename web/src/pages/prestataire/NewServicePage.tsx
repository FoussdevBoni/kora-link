import { useState, useCallback } from 'react'
import ServiceForm from '../../components/forms/ServiceForm'
import { useAuth } from '../../hooks/auth/useAuth'
import { Service } from '../../utils/database'
import { useNavigate } from 'react-router-dom'
import { servicesService } from '../../services/servicesService'

export default function NewServicePage() {
  const { user } = useAuth()
  const navigate  = useNavigate()

  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)



  const handleSubmit = useCallback(async (serviceData: Partial<Service>) => {

    setIsSubmitting(true)
    try {
      // Ajout des données automatiques
      const newServiceData : any = {
        ...serviceData,
        prestataireId: user?.id,
      }

      await servicesService.createService(newServiceData)
      setShowSuccessModal(true)
    } catch (error) {
      console.error('Erreur lors de la création du service:', error)
      // Ici vous pouvez ajouter une notification d'erreur
      alert("Une erreur s'est servicee")
    } finally {
      setIsSubmitting(false)
    }
  }, [isSubmitting, user])

  const handleCancel = useCallback(() => {
    navigate('/prestataire/services')
  }, [])






 



  return (
    <>


     
      <ServiceForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
      />
      


      {/* Modal de succès */}
      {showSuccessModal  && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-auto shadow-2xl">
            <div className="text-center">
              {/* Icône de succès */}
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              {/* Titre */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎉 Service ajouté avec succès !
              </h3>

             

              <p className="text-gray-600 mb-8">
                Votre service est maintenant disponible et visible par vos clients.
              </p>

              {/* Action rapide */}
              <button
                onClick={() => {
                  setShowSuccessModal(false)
                }}
                className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
              >
                Ajouter un autre service
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}