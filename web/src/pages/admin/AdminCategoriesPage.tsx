
// pages/CategoriesPage.tsx
import  { useEffect, useState } from 'react';
import { Categorie } from '../../utils/database';
import { CategoriesList } from '../../components/lists/CategoriesList';
import { useNavigate } from 'react-router-dom';
import useCategories from '../../hooks/categories/useCategories';
import Loader from '../../components/ui/Loader';
import { categoriesService } from '../../services/categoriesService';




 const Categories = () => {

  const {categories: mockCategories , categoriesLoading , } = 
  useCategories({})
  console.log(mockCategories)
  
  
  
  
  const [categories, setCategories] = useState<Categorie[]>(mockCategories);
  useEffect(()=>{
    setCategories(mockCategories)
  } , [mockCategories])
  
  const navigate = useNavigate()
  const handleCreate = () => {
   navigate("/admin/new-categorie")
  };

  const handleEdit = (categorie: Categorie) => {
   navigate("/admin/update-categorie" , {state: categorie})
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      await categoriesService.deleteCategorie(id)
      setCategories(prev => prev.filter(cat => cat.id !== id));
    }
  };


  if (categoriesLoading) {
    return(
      <Loader />
    )
  }
  

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Gestion des Catégories</h1>
              <button
                onClick={handleCreate}
                className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
              >
                Nouvelle Catégorie
              </button>
            
          </div>
        </div>
        
          <CategoriesList
            categories={categories}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        
      </div>
    </div>
  );
};


export function AdminCategoriesPage() {
 

 
 
   return (
     <div className="p-4">
     
 
       <Categories  />
     </div>
   )
}

