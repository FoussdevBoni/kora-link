import { sumByKey } from "../../functions/sumByKey"
import { Time } from "../../utils/database"
import usePrestataires from "../prestataires/usePrestataires"
import useProducts from "../services/useServices"
import useUsers from "../users/useUsers"

interface Props {
 attribute?: any,
 value?: any,
 time?: Time
}


export default function useStatistics({time , attribute , value}: Props) {
  const {length: nbrPresta , prestatairesLoading} = usePrestataires({time})

  const {length: nbrUsers , usersLoading} = useUsers({time})
  const {length: nbrProduts , productsLoading} = useProducts({attribute , value , time})
 





const loading = usersLoading || prestatairesLoading || productsLoading 

  return {nbrPresta , nbrProduts , nbrUsers  , loading}
}
