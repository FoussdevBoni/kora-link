import  { useEffect, useState } from 'react'
import usersService from '../../services/usersService'
import { User } from '../../utils/database'

interface Props {
   
    userId?: string, 
}

export default function useUser({ userId }: Props) {
    const [user , setUser] = useState<User | null>(null)
    const [loading , setLoading] = useState(true)
   const [error , setError] = useState<any>()

    const getUser = async ()=>{
        try {
           if (userId) {
                const userData = await usersService.getUserById(userId)
                setUser(userData)
            }
          setLoading(false)

        } catch (error) {
          setError(error)
        }
    }


    useEffect(()=>{
        getUser()
    } , [userId ])

  return {user , loading , error}
}
