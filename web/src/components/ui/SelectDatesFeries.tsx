import React, { useState } from 'react';
import { Calendar, X, Plus } from 'lucide-react';
import { DateFerie } from '../../utils/database';



interface SelectDatesFeriesProps {
  datesFeries: DateFerie[];
  onDatesChange: (dates: DateFerie[]) => void;
  className?: string;
}



// Composant SelectDatesFeries
export const SelectDatesFeries: React.FC<SelectDatesFeriesProps> = ({
  datesFeries = [],
  onDatesChange,
  className = ""
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDate, setNewDate] = useState({
    nom: '',
    date: '',
    recurring: false
  });

  const joursCommuns = [
    { nom: "Nouvel An", date: "2024-01-01", recurring: true },
    { nom: "Fête du Travail", date: "2024-05-01", recurring: true },
    { nom: "Fête Nationale", date: "2024-08-01", recurring: true },
    { nom: "Noël", date: "2024-12-25", recurring: true },
  ];

  const ajouterDateFerie = () => {
    if (newDate.nom && newDate.date) {
      const nouvelleDateFerie: DateFerie = {
        id: Date.now().toString(),
        nom: newDate.nom,
        date: newDate.date,
        recurring: newDate.recurring
      };
      onDatesChange([...datesFeries, nouvelleDateFerie]);
      setNewDate({ nom: '', date: '', recurring: false });
      setShowAddForm(false);
    }
  };

  const supprimerDateFerie = (id: string) => {
    onDatesChange(datesFeries.filter(date => date.id !== id));
  };

  const ajouterDateCommune = (dateCommune: Omit<DateFerie, 'id'>) => {
    const existe = (datesFeries || []).some(d => d.nom === dateCommune.nom);
    if (!existe) {
      const nouvelleDateFerie: DateFerie = {
        id: Date.now().toString(),
        ...dateCommune
      };
      onDatesChange([...datesFeries, nouvelleDateFerie]);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-100 rounded-lg">
            <Calendar className="h-5 w-5 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Dates Fériées</h3>
        </div>
        <button
         type='button'
          onClick={() => {
            setShowAddForm(!showAddForm)
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
        >
          <Plus className="h-4 w-4" />
          <span>Ajouter</span>
        </button>
      </div>

      {/* Dates fériées communes (suggestions rapides) */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-600 mb-3">Ajouter rapidement :</h4>
        <div className="flex flex-wrap gap-2">
          {joursCommuns.map((jour) => (
            <button
             type='button'
              key={jour.nom}
              onClick={() => {
                 ajouterDateCommune(jour)
              }}
              disabled={datesFeries.some(d => d.nom === jour.nom)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {jour.nom}
            </button>
          ))}
        </div>
      </div>

      {/* Formulaire d'ajout */}
      {showAddForm && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la fête
              </label>
              <input
                type="text"
                value={newDate.nom}
                onChange={(e) => setNewDate({ ...newDate, nom: e.target.value })}
                placeholder="Ex: Pâques"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={newDate.date}
                onChange={(e) => setNewDate({ ...newDate, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center mt-4">
            <input
              type="checkbox"
              id="recurring"
              checked={newDate.recurring}
              onChange={(e) => setNewDate({ ...newDate, recurring: e.target.checked })}
              className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
            />
            <label htmlFor="recurring" className="ml-2 text-sm text-gray-700">
              Récurrente chaque année
            </label>
          </div>
          <div className="flex space-x-3 mt-4">
            <button
              onClick={ajouterDateFerie}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
            >
              Ajouter
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Liste des dates fériées */}
      <div className="space-y-3">
        {datesFeries.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Aucune date fériée définie</p>
        ) : (
          datesFeries.map((date) => (
            <div
              key={date.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1 bg-red-100 rounded">
                  <Calendar className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{date.nom}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(date.date).toLocaleDateString('fr-FR')}
                    {date.recurring && (
                      <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                        Récurrente
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <button
                onClick={() => supprimerDateFerie(date.id)}
                className="p-1 text-gray-400 hover:text-red-600 transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

