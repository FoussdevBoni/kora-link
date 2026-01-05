import  { useEffect, useState } from 'react';
import { Service } from '../../utils/database';
import { servicesService } from '../../services/servicesService';


interface Props {
    serviceId: string,
}

const useService = ({serviceId }: Props) => {

 const [service , setService] = useState<Service | null>()
 const [ error , setError ] = useState(null)
 const [loading , setLoading] = useState(false)

  const getService = async ()=>{
        setLoading(true)
        try {
            setLoading(false)
            const serviceData = await servicesService.getServiceById(serviceId )
       
            
            setService(serviceData)

        } catch (error: any) {
          setError(error)
          setLoading(false)
        }
    }

   
 useEffect(()=>{
   

    getService()
 } , [serviceId])
   
 return {service , serviceError: error , serviceLoading: loading , getService}
   
    
};

export { useService };