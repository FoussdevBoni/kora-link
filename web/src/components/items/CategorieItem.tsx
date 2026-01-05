
// components/CategorieItem.tsx
import React from 'react';
import { Categorie } from '../../utils/database';

interface CategorieItemProps {
  categorie: Categorie;
  onEdit: (categorie: Categorie) => void;
  onDelete: (id: string) => void;
}

export const CategorieItem: React.FC<CategorieItemProps> = ({
  categorie,
  onEdit,
  onDelete
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-4">
      
        <div className="flex-grow">
          <h3 className="text-lg font-semibold text-gray-800">{categorie.logo}  {categorie.label}</h3>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(categorie)}
            className="bg-primary text-white px-3 py-1 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors text-sm"
          >
            Modifier
          </button>
          <button
            onClick={() => categorie.id && onDelete(categorie.id)}
            className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors text-sm"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};
