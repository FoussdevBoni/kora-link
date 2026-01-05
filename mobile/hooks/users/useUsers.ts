import { useEffect, useState } from 'react'
import { User, Time } from '../../utils/database'
import { getDataByDate } from '../../functions/getDataByDate'
import usersService from '../../services/usersService'

interface Props{
  time?: Time
}

export default function useUsers({time}: Props) {
  const [users , setUsers] = useState<User[]>([])
  const [loading , setLoading] = useState(true)
  const [error , setError] = useState<any>()

 const  getUsers = async ()=>{
    setLoading(true)
    try {
      const usersData = await usersService.getUsers()
       
      setUsers(getDataByDate(usersData , time))
      setLoading(false)
    } catch (error) {
      console.error(error)
      setError(error)
    }
 }

 const deleteUser = async (userId: string)=>{
  try {
    await usersService.deleteUser(userId)
    getUsers()
  } catch (error) {
      console.error(error)
      setError(error)
  }
 }





 useEffect(()=>{
    getUsers()
 } , [time])
   
  return {users , getUsers , length: users.length , 
    usersLoading: loading , usersError: error , 
 deleteUser 
}
}
