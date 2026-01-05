import React from 'react';
import { Clock, CalendarDays } from 'lucide-react';
import { JourDisponible } from '../../utils/database';





interface SelectAvailableDaysProps {
  joursDisponibles: JourDisponible[];
  onJoursChange: (jours: JourDisponible[]) => void;
  className?: string;
}



// Composant SelectAvailableDays
export const SelectAvailableDays: React.FC<SelectAvailableDaysProps> = ({
  joursDisponibles,
  onJoursChange,
  className = ""
}) => {
  const joursDefault = [
    'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'
  ];

  const toggleJour = (jour: string) => {
    const jourExiste = joursDisponibles.find(j => j.jour === jour);
    
    if (jourExiste) {
      // Basculer l'état actif/inactif
      const nouveauxJours = joursDisponibles.map(j => 
        j.jour === jour ? { ...j, actif: !j.actif } : j
      );
      onJoursChange(nouveauxJours);
    } else {
      // Ajouter le jour avec des heures par défaut
      const nouveauJour: JourDisponible = {
        id: Date.now().toString(),
        jour,
        heureDebut: '09:00',
        heureFin: '17:00',
        actif: true
      };
      onJoursChange([...joursDisponibles, nouveauJour]);
    }
  };

  const modifierHoraires = (jour: string, heureDebut: string, heureFin: string) => {
    const nouveauxJours = joursDisponibles.map(j => 
      j.jour === jour ? { ...j, heureDebut, heureFin } : j
    );
    onJoursChange(nouveauxJours);
  };

  const getJourStatus = (jour: string) => {
    const jourData = joursDisponibles.find(j => j.jour === jour);
    return jourData ? jourData.actif : false;
  };

  const getJourHoraires = (jour: string) => {
    const jourData = joursDisponibles.find(j => j.jour === jour);
    return jourData ? { debut: jourData.heureDebut, fin: jourData.heureFin } : { debut: '09:00', fin: '17:00' };
  };

  const toggleTous = () => {
    const tousActifs = joursDefault.every(jour => getJourStatus(jour));
    
    if (tousActifs) {
      // Désactiver tous
      onJoursChange(joursDisponibles.map(j => ({ ...j, actif: false })));
    } else {
      // Activer tous
      const nouveauxJours = joursDefault.map(jour => {
        const jourExiste = joursDisponibles.find(j => j.jour === jour);
        if (jourExiste) {
          return { ...jourExiste, actif: true };
        } else {
          return {
            id: Date.now().toString() + jour,
            jour,
            heureDebut: '09:00',
            heureFin: '17:00',
            actif: true
          };
        }
      });
      onJoursChange(nouveauxJours);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <CalendarDays className="h-5 w-5 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Jours Disponibles</h3>
        </div>
        <button
          type='button'
          onClick={()=>{
            toggleTous()
          }}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm"
        >
          {joursDefault.every(jour => getJourStatus(jour)) ? 'Tout désactiver' : 'Tout activer'}
        </button>
      </div>

      <div className="space-y-4">
        {joursDefault.map((jour) => {
          const isActif = getJourStatus(jour);
          const horaires = getJourHoraires(jour);
          
          return (
            <div
              key={jour}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                isActif 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                  type='button'
                    onClick={() => {
                        toggleJour(jour)
                    }}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
                      isActif 
                        ? 'bg-green-600 border-green-600' 
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {isActif && (
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                  <span className={`font-medium ${isActif ? 'text-gray-800' : 'text-gray-500'}`}>
                    {jour}
                  </span>
                </div>
                
                {isActif && (
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <input
                        type="time"
                        value={horaires.debut}
                        onChange={(e) => modifierHoraires(jour, e.target.value, horaires.fin)}
                        className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                      <span className="text-gray-500">à</span>
                      <input
                        type="time"
                        value={horaires.fin}
                        onChange={(e) => modifierHoraires(jour, horaires.debut, e.target.value)}
                        className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Résumé */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <span className="font-medium">
            {joursDisponibles.filter(j => j.actif).length} jour(s) disponible(s)
          </span>
          {joursDisponibles.filter(j => j.actif).length > 0 && (
            <span className="ml-2">
              ({joursDisponibles.filter(j => j.actif).map(j => j.jour).join(', ')})
            </span>
          )}
        </p>
      </div>
    </div>
  );
};