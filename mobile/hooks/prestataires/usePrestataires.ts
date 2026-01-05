import { useEffect, useState } from 'react'
import { Prestataire } from '../../utils/database'
import { prestatairesService } from '../../services/prestatairesService'
import { getDataByDate } from '../../functions/getDataByDate'
import { isOpenNow, isStructureOpen } from '../../functions/isDisponible'

interface Props{
  attribute?: keyof Prestataire,
  value?: any,
}

export default function usePrestataires({attribute , value }: Props) {
  const [prestataires , setPrestataires] = useState<Prestataire[]>([])
  const [loading , setLoading] = useState(true)
  const [error , setError] = useState<any>()

 const  getPrestataires = async ()=>{
    setLoading(true)
    try {
      const response = await prestatairesService.getPrestataires(attribute , value)

       const prestatairesData = response.filter(item=>(item.role!=='admin'))

       const prestataireArray = prestatairesData.map((prestataire)=>{
        return ({
          ...prestataire,
          isOpen: isStructureOpen(prestataire.joursDisponibles || [] , prestataire.datesFeries || [])
        })
       })
      setPrestataires(prestataireArray)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setError(error)
    }
 }

 const deletePrestataire = async (prestataireId: string)=>{
  try {
    await prestatairesService.deletePrestataire(prestataireId)
    getPrestataires()
  } catch (error) {
      console.error(error)
      setError(error)
  }
 }

 const updatePrestataire = async(prestataire: Prestataire)=>{
    try {
        await prestatairesService.updatePrestataire(prestataire.id , prestataire)
        getPrestataires()
    } catch (error) {
         console.error(error)
      setError(error) 
    }
 }



 useEffect(()=>{
    getPrestataires()
 } , [attribute , value])
   
  return {prestataires , getPrestataires , length: prestataires.length , 
    prestatairesLoading: loading , prestatairesError: error , 
 deletePrestataire , updatePrestataire
}
}
