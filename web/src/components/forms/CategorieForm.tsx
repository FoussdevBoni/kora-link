

// components/CategorieForm.tsx
import React, { useState, useEffect } from 'react';
import { Categorie } from '../../utils/database';
import { Button } from '../ui/Button';
import { normaliserNom } from '../../services/categoriesService';

interface CategorieFormProps {
  categorie?: Categorie;
  onSubmit: (categorie: Omit<Categorie, 'id'>) => Promise<void>;
  onCancel: () => void;
}

export const CategorieForm: React.FC<CategorieFormProps> = ({
  categorie,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    value: '',
    label: '',
    logo: ''
  });
  const [loading , setLoading] = useState(false)
 

  useEffect(() => {
    if (categorie) {
      setFormData({
        value: categorie.value,
        label: categorie.label,
        logo: ''
      });
    }
  }, [categorie]);


 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   const categorieValue = normaliserNom(formData.label)

   try {
     if (formData.label.trim() ) {
        setLoading(true)
     await  onSubmit({
       ...formData,
       value: categorieValue,
       logo: formData.logo
     });

    setLoading(false)
    }else {
        alert("Veillez saisir tous les champs")
    }

   } catch (error) {
    alert("Une erreur s'est produite")
    console.log()
   }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
   
      setFormData(prev => ({ ...prev, [name]: value }));
    
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {categorie ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">
            Nom de la catégorie
          </label>
          <input
            type="text"
            id="label"
            name="label"
            value={formData.label}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Entrez le nom de la catégorie"
            required
          />
        </div>


          <div>
          <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-2">
            Ajouter un logo ( Sticker ou emoji)
          </label>
          <input
            type="text"
            id="logo"
            name="logo"
            value={formData.logo}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Exemple: 🥗"
            required
          />
        </div>


        

        

        <div className="flex space-x-4 pt-4">
          <Button
            isActive={!loading}
            type="submit"
            className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
          >
            
             {loading ? "En cours...": <>
              {categorie ? 'Mettre à jour' : 'Créer'}
             </>}
            
          </Button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 
            focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 
            transition-colors"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
};
