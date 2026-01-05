import { useState, useCallback } from 'react'

// Types
interface Disponibility {
  start: string,
  end: string
}

export interface Service {
  id: string;
  prestataireId: string;
  nom: string;
  description?: string;
  prix: number;
  isActive: boolean;
  disponibilities: Disponibility[],
  isPayant: boolean
}

interface Props {
  service?: Service
  onSubmit: (service: Partial<Service>) => Promise<void>
  onCancel: () => void
  isLoading?: boolean,
}

export default function ServiceForm({ 
  service, 
  onSubmit, 
  onCancel, 
  isLoading = false ,
}: Props) {
  const [formData, setFormData] = useState<Partial<Service>>({
    ...service,
    nom: service?.nom || '',
    description: service?.description || '',
    prix: service?.prix || 0,
    disponibilities: service?.disponibilities || [],
    isPayant: service?.isPayant || false
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const validateForm = useCallback(() => {
    const newErrors: Record<string, string> = {}

    if (!formData.nom?.trim()) newErrors.nom = 'Le nom est requis'
    if (!formData.description?.trim()) newErrors.description = 'La description est requise'
    
    // Validation du prix si le service est payant
    if (formData.isPayant && (!formData.prix || formData.prix <= 0)) {
      newErrors.prix = 'Le prix doit être supérieur à 0 pour un service payant'
    }
    
    // Validation des disponibilités
    if (!formData.disponibilities || formData.disponibilities.length === 0) {
      newErrors.disponibilities = 'Au moins une disponibilité est requise'
    } else {
      formData.disponibilities.forEach((disp, index) => {
        if (!disp.start) {
          newErrors[`disp_start_${index}`] = 'Heure de début requise'
        }
        if (!disp.end) {
          newErrors[`disp_end_${index}`] = 'Heure de fin requise'
        }
        if (disp.start && disp.end && disp.start >= disp.end) {
          newErrors[`disp_${index}`] = 'L\'heure de fin doit être après l\'heure de début'
        }
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData])
  

  const handleInputChange = useCallback((field: keyof Service, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }, [errors])

  // Gestion des disponibilités
  const addDisponibility = useCallback(() => {
    const newDisponibilities = [...(formData.disponibilities || []), { start: '', end: '' }]
    setFormData(prev => ({ ...prev, disponibilities: newDisponibilities }))
    // Effacer l'erreur générale des disponibilités
    if (errors.disponibilities) {
      setErrors(prev => ({ ...prev, disponibilities: '' }))
    }
  }, [formData.disponibilities, errors.disponibilities])

  const removeDisponibility = useCallback((index: number) => {
    const newDisponibilities = (formData.disponibilities || []).filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, disponibilities: newDisponibilities }))
    
    // Nettoyer les erreurs liées à cette disponibilité
    const newErrors = { ...errors }
    delete newErrors[`disp_start_${index}`]
    delete newErrors[`disp_end_${index}`]
    delete newErrors[`disp_${index}`]
    setErrors(newErrors)
  }, [formData.disponibilities, errors])

  const updateDisponibility = useCallback((index: number, field: 'start' | 'end', value: string) => {
    const newDisponibilities = [...(formData.disponibilities || [])]
    newDisponibilities[index] = { ...newDisponibilities[index], [field]: value }
    setFormData(prev => ({ ...prev, disponibilities: newDisponibilities }))
    
    // Effacer les erreurs relatives à cette disponibilité
    const newErrors = { ...errors }
    delete newErrors[`disp_${field}_${index}`]
    delete newErrors[`disp_${index}`]
    setErrors(newErrors)
  }, [formData.disponibilities, errors])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm() || isLoading) return
    try {
      await onSubmit({ ...formData })
    } catch (error) {
      console.error('Erreur lors de la soumission:', error)
    }
  }, [formData, validateForm, onSubmit, isLoading])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {service ? 'Modifier le service' : 'Ajouter un nouveau service'}
          </h1>
          <p className="text-gray-600">
            Remplissez les informations ci-dessous pour {service ? 'modifier' : 'créer'} votre service
          </p>
        </div>

        <div className="space-y-8">
          {/* Informations principales */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 ml-4">Informations principales</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du service *
                </label>
                <input
                  type="text"
                  value={formData.nom || ''}
                  onChange={(e) => handleInputChange('nom', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                    errors.nom ? 'border-red-300' : 'border-gray-200 focus:border-blue-400'
                  }`}
                  placeholder="Ex: caisse"
                />
                {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 resize-none ${
                    errors.description ? 'border-red-300' : 'border-gray-200 focus:border-blue-400'
                  }`}
                  placeholder="Décrivez votre service en détail..."
                />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
              </div>

              {/* Section améliorée pour le type de service */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Type de service *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Option Service Gratuit */}
                  <div 
                    className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                      formData.isPayant === false 
                        ? 'border-green-400 bg-green-50 shadow-md' 
                        : 'border-gray-200 bg-white hover:border-green-300 hover:bg-green-25'
                    }`}
                    onClick={() => handleInputChange('isPayant', false)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        <input
                          type="radio"
                          name="isPayant"
                          checked={formData.isPayant === false}
                          onChange={() => handleInputChange('isPayant', false)}
                          className="w-4 h-4 text-green-600 focus:ring-green-500"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-2">🆓</span>
                          <h3 className="text-lg font-semibold text-gray-900">Service Gratuit</h3>
                        </div>
                        <p className="text-sm text-gray-600">
                          Votre service sera proposé gratuitement aux utilisateurs
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Option Service Payant */}
                  <div 
                    className={`relative border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                      formData.isPayant === true 
                        ? 'border-blue-400 bg-blue-50 shadow-md' 
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-25'
                    }`}
                    onClick={() => handleInputChange('isPayant', true)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        <input
                          type="radio"
                          name="isPayant"
                          checked={formData.isPayant === true}
                          onChange={() => handleInputChange('isPayant', true)}
                          className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-2">💰</span>
                          <h3 className="text-lg font-semibold text-gray-900">Service Payant</h3>
                        </div>
                        <p className="text-sm text-gray-600">
                          Définissez un prix pour votre service
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Champ prix conditionnel */}
              {formData.isPayant === true && (
                <div className="md:col-span-2">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix du service (FCFA) *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={formData.prix || ''}
                        onChange={(e) => handleInputChange('prix', parseFloat(e.target.value) || 0)}
                        className={`w-full px-4 py-3 pl-12 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                          errors.prix ? 'border-red-300' : 'border-gray-200 focus:border-blue-400'
                        }`}
                        placeholder="2000"
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                        FCFA
                      </div>
                    </div>
                    {errors.prix && <p className="text-red-500 text-sm mt-1">{errors.prix}</p>}
                    
                    {formData.prix && formData.prix > 0 && (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-700 text-sm flex items-center">
                          <span className="mr-2">✅</span>
                          Prix configuré : {formData.prix.toLocaleString()} FCFA
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Message informatif pour service gratuit */}
              {formData.isPayant === false && (
                <div className="md:col-span-2">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center">
                      <span className="text-green-500 mr-2">ℹ️</span>
                      <p className="text-green-700 text-sm">
                        Parfait ! Votre service sera proposé gratuitement aux utilisateurs.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section Disponibilités */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Horaires de disponibilité</h2>
              </div>
              <button
                type="button"
                onClick={addDisponibility}
                className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-all duration-300 flex items-center gap-2 font-medium"
              >
                <span className="text-lg">+</span>
                Ajouter un créneau
              </button>
            </div>

            {errors.disponibilities && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{errors.disponibilities}</p>
              </div>
            )}

            <div className="space-y-4">
              {(formData.disponibilities || []).map((disp, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-800">
                      Créneau {index + 1}
                    </h3>
                    {(formData.disponibilities?.length || 0) > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDisponibility(index)}
                        className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-lg"
                        title="Supprimer ce créneau"
                      >
                        <span className="text-xl">×</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Heure de début *
                      </label>
                      <input
                        type="time"
                        value={disp.start}
                        onChange={(e) => updateDisponibility(index, 'start', e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                          errors[`disp_start_${index}`] || errors[`disp_${index}`] 
                            ? 'border-red-300' 
                            : 'border-gray-200 focus:border-blue-400'
                        }`}
                      />
                      {errors[`disp_start_${index}`] && (
                        <p className="text-red-500 text-sm mt-1">{errors[`disp_start_${index}`]}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Heure de fin *
                      </label>
                      <input
                        type="time"
                        value={disp.end}
                        onChange={(e) => updateDisponibility(index, 'end', e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                          errors[`disp_end_${index}`] || errors[`disp_${index}`] 
                            ? 'border-red-300' 
                            : 'border-gray-200 focus:border-blue-400'
                        }`}
                      />
                      {errors[`disp_end_${index}`] && (
                        <p className="text-red-500 text-sm mt-1">{errors[`disp_end_${index}`]}</p>
                      )}
                    </div>
                  </div>

                  {errors[`disp_${index}`] && (
                    <p className="text-red-500 text-sm mt-2">{errors[`disp_${index}`]}</p>
                  )}

                  {disp.start && disp.end && disp.start < disp.end && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-blue-700 text-sm">
                        📅 Service disponible de {disp.start} à {disp.end}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {(!formData.disponibilities || formData.disponibilities.length === 0) && (
                <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
                  <div className="text-gray-400 mb-4">
                    <span className="text-4xl">🕒</span>
                  </div>
                  <p className="text-gray-500 mb-4">Aucun créneau horaire défini</p>
                  <button
                    type="button"
                    onClick={addDisponibility}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-300 font-medium"
                  >
                    Ajouter le premier créneau
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-300 font-medium"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Enregistrement...
                </>
              ) : (
                <>
                  💾 {service ? 'Modifier' : 'Ajouter'} le service
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}