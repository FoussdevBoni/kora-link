import React, { useState } from 'react';
import {  Eye, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import {  Prestataire } from '../../utils/database';

import { Button } from '../ui/Button';

interface Props {
  prestataire: Prestataire;
   onStatusChange: (prestataireId: string, newStatus: Prestataire['statut']) => void;
}

export const PrestataireItem: React.FC<Props> = ({ 
    prestataire ,
     onStatusChange,
    }) => {
  const navigate = useNavigate()

  const [showDropdown, setShowDropdown] = useState(false);
    // Fonction pour traduire le statut en français
    const getStatusText = (status: Prestataire['statut']): string => {
      switch (status) {
        case 'En attente': return 'En attente';
        case 'Accepté': return 'Accepté';
        case 'Refusé': return 'Refusé';
        default: return status;
      }
    };
  
    // Fonction pour obtenir la couleur de badge selon le statut
    const getStatusColor = (status:  Prestataire['statut']): string => {
      switch (status) {
        case 'En attente': return 'bg-yellow-100 text-yellow-800';
        case 'Accepté': return 'bg-green-100 text-green-800';
        case 'Refusé': return 'bg-red-100 text-red-800';

        default: return 'bg-gray-100 text-gray-800';
      }
    };
  
  
    // Fonction pour afficher/masquer le menu d'actions
    const toggleDropdown = () => {
      setShowDropdown(!showDropdown);
    };
  
    // Fermer le dropdown quand une action est sélectionnée
    const handleAction = (action: () => void) => {
      action();
      setShowDropdown(false);
    };


  

 



  return (
     <tr className="hover:bg-gray-50">
         

            <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {prestataire?.nom?.charAt(0).toUpperCase()}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{prestataire?.nom}</div>
                      <div className="text-sm text-gray-500">{prestataire.email}</div>
                    </div>
                  </div>
             </td>
          
            <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{prestataire?.tel} </div>
            </td>
           

            

         
          <td className="px-4 py-4 whitespace-nowrap">
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full 
                ${getStatusColor(prestataire.statut)}`}>
              {getStatusText(prestataire.statut)}
            </span>
          </td>
       
          <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-center relative">
            <div className="flex justify-center">
              <div className="relative">
                <button 
                  className="p-1 rounded-full hover:bg-gray-100 focus:outline-none"
                  onClick={toggleDropdown}
                >
                  <MoreVertical size={16} />
                </button>
                
                {showDropdown && (
                  <div className="absolute right-0 z-10 mt-1 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <button
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        navigate(`/prestataire/prestataire-details` , {state: prestataire})
                      }}
                    >
                      <Eye size={14} className="mr-2" />
                      Voir détails
                    </button>
                   
                   
    
                    <div className="border-t border-gray-100 my-1"></div>
                   <Button
                   className='bg-green-500 ml-5'
                    onClick={() => handleAction(() => prestataire.id && 
                    onStatusChange(prestataire.id, 'Accepté'))}
                    isActive={!prestataire.statut || prestataire.statut==='En attente'}
                   >
                    Accepter
                   </Button>
                    <div className="border-t border-gray-100 my-1"></div>

                   <Button
                   className='bg-red-500 ml-5'
                    onClick={() => handleAction(() => prestataire.id && 
                    onStatusChange(prestataire.id, 'Refusé'))}
                    isActive={!prestataire.statut || prestataire.statut==='En attente'}
                   >
                    Refuser
                   </Button>


                   
                      
                        
                   
                    
                  </div>
                )}
              </div>
            </div>
          </td>
        </tr>
  );
};
