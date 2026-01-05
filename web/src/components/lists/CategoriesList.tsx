// components/CategoriesList.tsx
import React, { useState, useMemo } from 'react';
import { Categorie } from '../../utils/database';
import { CategorieItem } from '../items/CategorieItem';

interface CategoriesListProps {
  categories: Categorie[];
  onEdit: (categorie: Categorie) => void;
  onDelete: (id: string) => void;
}

export const CategoriesList: React.FC<CategoriesListProps> = ({
  categories,
  onEdit,
  onDelete
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = useMemo(() => {
    const lowerSearch = searchTerm.trim().toLowerCase();
    return categories.filter((cat) =>
      cat.label.toLowerCase().includes(lowerSearch)
    );
  }, [categories, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Champ de recherche */}
      <div className="w-full">
        <input
          type="text"
          placeholder="Rechercher une catégorie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM12 12h.01" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune catégorie trouvée</h3>
          <p className="text-gray-500">Essayez un autre mot-clé.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCategories.map((categorie) => (
            <CategorieItem
              key={categorie.id}
              categorie={categorie}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};
