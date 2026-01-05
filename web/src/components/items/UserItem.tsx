import React from 'react';
import { User } from '../../utils/database';



interface Props {
  user: User;
}

export const UserItem: React.FC<Props> = ({ 
    user ,
    }) => {

   
 
  
  
 


  

 



  return (
     <tr className="hover:bg-gray-50">
         

            <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {user?.nom?.charAt(0).toUpperCase()}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{user?.nom}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
             </td>
          
            <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user?.tel} </div>
            </td>
             <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user?.pays} </div>
            </td>
           

            

         
         
    
        </tr>
  );
};
