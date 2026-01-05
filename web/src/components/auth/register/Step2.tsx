import React from 'react'
import { ErrorMessage, ModernInput } from '../../ui/Input'
import { DateFerie, JourDisponible, Prestataire } from '../../../utils/database';
import { SelectAvailableDays } from '../../ui/SelectAvailableDays';
import { SelectDatesFeries } from '../../ui/SelectDatesFeries';
interface Step2Props {
  prestataire: Prestataire;
  errors: { [key: string]: string };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onDatesChange: (datesFeries: DateFerie[])=>void;
  onJoursChange: (joursDisponibles: JourDisponible[])=>void
 joursDisponibles: JourDisponible[];
 datesFeries: DateFerie[]
}
export default function Step2(
    {
    prestataire , 
    handleInputChange , 
    handleBlur , 
    onJoursChange,
    errors ,
    onDatesChange,
    datesFeries, 
    joursDisponibles
}: Step2Props) {
    

  return (
      <div className="space-y-8 animate-fade-in-right">
                <ModernInput
                  label="Numéro de téléphone *"
                  name="tel"
                  type="tel"
                  value={prestataire.tel}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  error={errors.tel}
                  placeholder="+229 XX XX XX XX"
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  }
                />

                <ModernInput
                  label="WhatsApp (optionnel)"
                  name="whatsapp"
                  type="tel"
                  value={prestataire.whatsapp}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  error={errors.whatsapp}
                  placeholder="+229 XX XX XX XX"
                  icon={
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
                    </svg>
                  }
                />

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Adresse complète *
                  </label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200">
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
</div>
<textarea
  name="adresse"
  value={prestataire.adresse}
  onChange={(e) => handleInputChange(e as any)}
  onBlur={(e) => handleBlur(e as any)}
  placeholder="Décrivez précisément votre localisation"
  className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 min-h-[120px] ${
    errors.adresse 
      ? 'border-red-300 focus:border-red-500 dark:border-red-600' 
      : 'border-gray-200 focus:border-blue-500 hover:border-gray-300 dark:border-gray-600 dark:focus:border-blue-400'
  } text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
/>
</div>
<ErrorMessage error={errors.adresse} />
</div>

<div className="space-y-2">
  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
    À propos de vous
  </label>
  <textarea
    name="about"
    value={prestataire.about}
    onChange={(e) => handleInputChange(e as any)}
    placeholder="Décrivez vos services, spécialités, etc."
    className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 hover:border-gray-300 dark:border-gray-600 dark:focus:border-blue-400 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 min-h-[120px] text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
  />
</div>
  <div className="space-y-6">
      <SelectDatesFeries
        datesFeries={datesFeries}
        onDatesChange={onDatesChange}
      />
      <SelectAvailableDays 
        joursDisponibles={joursDisponibles}
        onJoursChange={onJoursChange}
      />
    </div>
</div>
  )
}
