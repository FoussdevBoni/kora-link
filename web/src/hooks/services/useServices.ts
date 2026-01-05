import { useEffect, useState } from 'react'
import {  Service, Time } from '../../utils/database'
import { getDataByDate } from '../../functions/getDataByDate'
import { servicesService } from '../../services/servicesService'

interface Props{
  attribute?: keyof Service,
  value?: any,
  time?: Time
}

export default function useServices({attribute , value , time }: Props) {
  const [services , setServices] = useState<Service[]>([])
  const [loading , setLoading] = useState(true)
  const [error , setError] = useState<any>()

 const  getServices = async ()=>{
    setLoading(true)
    try {
      const servicesData = await servicesService.getServices(attribute , value)
       
      setServices(getDataByDate(servicesData , time))
      setLoading(false)
    } catch (error) {
      console.error(error)
      setError(error)
    }
 }

 const deleteService = async (service: Service)=>{
  try {
    await servicesService.deleteService( service.id|| '')
    getServices()
  } catch (error) {
      console.error(error)
      setError(error)
  }
 }

 const updateService = async(service: Service)=>{
    try {
        await servicesService.updateService( service.id || '' , service)
        getServices()
    } catch (error) {
         console.error(error)
      setError(error) 
    }
 }



 useEffect(()=>{
    getServices()
 } , [attribute , value, time])
   
  return {services , getServices , length: services.length , 
    servicesLoading: loading , servicesError: error , 
 deleteService , updateService
}
}
