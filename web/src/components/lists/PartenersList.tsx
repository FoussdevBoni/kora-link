import React, { useState } from 'react';
import {  Filter, ChevronDown } from 'lucide-react';
import { Categorie, Prestataire } from '../../utils/database';
import { PrestataireItem } from '../items/PartenerItem';


// Interface props du composant
interface PrestatairesTableProps {
  prestataires: Prestataire[];
  onStatusChange: (prestataireId: string, newStatus: Prestataire['statut']) => void;
  categorie: Categorie['value']
}

const PrestatairesTable: React.FC<PrestatairesTableProps> = ({
  prestataires,
  onStatusChange,
}) => {
  // États pour la pagination, le tri et la recherche


  const [filterStatus, setFilterStatus] = useState<string>('all');




  const filteredPrestataires = filterStatus!=='all' ?  
  prestataires.filter(item=>item.statut === filterStatus)
  : prestataires


 

  const currentPrestataires = filteredPrestataires

  


 

 

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">

      <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-800">Gestion des partenaires

         
        </h2>
        
        <div className="flex flex-wrap items-center gap-3">
         
        
          
          {/* Filtre par statut */}
          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-9 pr-8 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="Accepté">Acceptées</option>
              <option value="Refusé">Refusées</option>

            </select>
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>
      </div>



      
    
      {/* Tableau */}
      <div className="w-[70vw] overflow-x-auto overflow-y-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
             
              <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Nom et contacts
                  
                </div>
              </th>

                <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Adresses
                  
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Statut
                </div>
              </th>
             
              <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {currentPrestataires.length > 0 ? (
              currentPrestataires.map((prestataire) => (
                <PrestataireItem
                  key={prestataire.id}
                  prestataire={prestataire}
                  onStatusChange={onStatusChange}
                
                />
              ))
            ) : (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                  Aucune donnée trouvée
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
  

    

    </div>
  );
};


export default PrestatairesTable;