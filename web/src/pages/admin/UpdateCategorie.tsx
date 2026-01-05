

// pages/NewCategoriePage.tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Categorie } from '../../utils/database';
import { CategorieForm } from '../../components/forms/CategorieForm';
import { categoriesService } from '../../services/categoriesService';


 const UpdateCategorie: React.FC= () => {

  const location = useLocation()
  const categorie: Categorie = location.state


  const navigate = useNavigate();

  const handleSubmit = async (categorieData: Omit<Categorie, 'id'>) => {
   

    await categoriesService.updateCategorie(categorie.id|| '' , {

      ...categorieData,
      id: categorie.id
    })
    
    navigate('/admin/categories');
  };

  const handleCancel = () => {
    navigate('/admin/categories');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/categories')}
            className="text-primary hover:text-primary/80 flex items-center space-x-2 mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour aux catégories</span>
          </button>
        </div>

        <CategorieForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          categorie={categorie}
        />
      </div>
    </div>
  );
};


export default UpdateCategorie