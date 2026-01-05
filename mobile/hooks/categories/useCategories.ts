import { useEffect, useState } from 'react'
import { Categorie } from '../../utils/database'
import { categoriesService } from '../../services/categoriesService'

interface Props{
  attribute?: keyof Categorie,
  value?: any,
}

export default function useCategories({attribute , value}: Props) {
  const [categories , setCategories] = useState<Categorie[]>([])
  const [loading , setLoading] = useState(true)
  const [error , setError] = useState<any>()

 const  getCategories = async ()=>{
    setLoading(true)
    try {
      const categoriesData = await categoriesService.getCategories(attribute , value)
       
      setCategories(categoriesData)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setError(error)
    }
 }

 const deleteCategorie = async (categorieId: string)=>{
  try {
    await categoriesService.deleteCategorie(categorieId)
    getCategories()
  } catch (error) {
      console.error(error)
      setError(error)
  }
 }

 const updateCategorie = async(categorie: Categorie)=>{
    try {
        await categoriesService.updateCategorie(categorie.id || "" , categorie)
        getCategories()
    } catch (error) {
         console.error(error)
      setError(error) 
    }
 }



 useEffect(()=>{
    getCategories()
 } , [attribute , value])
   
  return {categories , getCategories , length: categories.length , 
    categoriesLoading: loading , categoriesError: error , 
 deleteCategorie , updateCategorie
}
}
