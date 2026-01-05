import  { useEffect, useState } from 'react';
import { Ticket } from '../../utils/database';
import { ticketsService } from '../../services/ticketsService';
import { useService } from '../services/useService';
import { servicesService } from '../../services/servicesService';


interface Props {
    ticketId: string,
    serviceId: string
}


const useTicket = ({ticketId  , serviceId }: Props) => {
 const [ticket , setTicket] = useState<Ticket | null>()
 const [ error , setError ] = useState(null)
 const [loading , setLoading] = useState(false)
  const getTicket = async ()=>{
        setLoading(true)
        try {
            setLoading(false)
             const service = await servicesService.getServiceById(serviceId)
             const structureId = service?.prestataireId || ""
            const ticketData = await ticketsService
            .getTicketById(structureId , serviceId , ticketId )
            setTicket(ticketData)
        } catch (error: any) {
          setError(error)
          setLoading(false)
        }
    }
 useEffect(()=>{
   

    getTicket()
 } , [ticketId])
   
 return {ticket , ticketError: error , ticketLoading: loading , getTicket}
   
    
};

export { useTicket };