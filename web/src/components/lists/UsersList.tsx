import React from 'react';

import { UserItem } from '../items/UserItem';
import { User } from '../../utils/database';


// Interface props du composant
interface UsersTableProps {
  users: User[];
}

const UsersTable: React.FC<UsersTableProps> = ({
  users,
 
}) => {

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">

      <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-800">Gestion des utilisateurs

         
        </h2>
        
        <div className="flex flex-wrap items-center gap-3">
         
        
          
          {/* Filtre par statut */}
          <div className="relative">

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
                  Utilisateur
                  
                </div>
              </th>

                <th 
                scope="col" 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Contact
                  
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                <div className="flex items-center">
                  Pays
                </div>
              </th>
             
             
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {users.length > 0 ? (
              users.map((user) => (
                <UserItem
                  key={user.id}
                  user={user}
                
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


export default UsersTable;