import { useEffect, useState } from 'react'
import { Prestataire, Time } from '../../utils/database'
import { prestatairesService } from '../../services/prestatairesService'
import { getDataByDate } from '../../functions/getDataByDate'

interface Props{
  attribute?: keyof Prestataire,
  value?: any,
  time?: Time
}

export default function usePrestataires({attribute , value , time}: Props) {
  const [prestataires , setPrestataires] = useState<Prestataire[]>([])
  const [loading , setLoading] = useState(true)
  const [error , setError] = useState<any>()

 const  getPrestataires = async ()=>{
    setLoading(true)
    try {
      const prestatairesData = await prestatairesService.getPrestataires(attribute , value)
       
      setPrestataires(getDataByDate(prestatairesData , time))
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
 } , [attribute , value, time])
   
  return {prestataires , getPrestataires , length: prestataires.length , 
    prestatairesLoading: loading , prestatairesError: error , 
 deletePrestataire , updatePrestataire
}
}
