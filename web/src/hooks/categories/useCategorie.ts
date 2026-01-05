import  { useEffect, useState } from 'react';
import { Categorie } from '../../utils/database';
import { categoriesService } from '../../services/categoriesService';


interface Props {
    categorieId: string
}

const useCategorie = ({categorieId }: Props) => {

 const [categorie , setCategorie] = useState<Categorie | null>()
 const [ error , setError ] = useState(null)
 const [loading , setLoading] = useState(false)
  const getCategorie = async ()=>{
        setLoading(true)
        try {
            setLoading(false)
            const categorieData = await categoriesService.getCategorieById(categorieId)
            setCategorie(categorieData)
        } catch (error: any) {
          setError(error)
          setLoading(false)
        }
    }
 useEffect(()=>{
   

    getCategorie()
 } , [categorieId])
   
 return {categorie , categorieError: error , categorieLoading: loading , getCategorie}
   
    
};

export { useCategorie };