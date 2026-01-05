import { Store } from "lucide-react"
import useStatistics from "../../hooks/statistics/useStatistics"
import { Time } from "../../utils/database"
import StateCard from "../items/StateCard"
import { FaChartLine, FaShoppingCart } from "react-icons/fa"

interface Props {
 attribute?: any,
 value?: any,
 time?: Time
}

export default function StateSections({time , value , attribute}: Props) {
    const { nbrProduts , ventesValues , pendingsTransactions } = useStatistics({time , attribute , value})
  return (
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StateCard
        title="Stock"
        value={nbrProduts}
        icon={<Store />}
      />
      <StateCard
        title="En cours"
        value={pendingsTransactions}
        icon={<FaShoppingCart />}
      />
      <StateCard
        title="Ventes"
        value={`XAF ${ventesValues}`}
        icon={<FaChartLine />}
      />
        </div>

  )
}
