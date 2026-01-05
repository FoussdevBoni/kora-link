import  { useEffect, useState } from 'react';
import { prestatairesService } from '../../services/prestatairesService';
import { Prestataire } from '../../utils/database';

interface Props {
    prestataireId: string
}

const usePrestataire = ({prestataireId }: Props) => {

 const [prestataire , setPrestataire] = useState<Prestataire | null>()
 const [ error , setError ] = useState(null)
 const [loading , setLoading] = useState(true)
  const getPrestataire = async ()=>{
        setLoading(true)
        try {
            setLoading(false)
            const prestataireData = await prestatairesService.getPrestataireById(prestataireId)
            setPrestataire(prestataireData)
        } catch (error: any) {
          setError(error)
          setLoading(false)
        }
    }
 useEffect(()=>{
   

    getPrestataire()
 } , [prestataireId])
   
 return {prestataire , prestataireError: error , prestataireLoading: loading , getPrestataire}
   
    
};

export { usePrestataire };