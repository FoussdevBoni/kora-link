
import { useAuth } from "../../hooks/auth/useAuth";
import useStatistics from "../../hooks/statistics/useStatistics";
import Loader from "../../components/ui/Loader";
import StateCard from "../../components/items/StateCard";
import { Star, Store, Users } from "lucide-react";
const AdminDashboard = () => {
  const {user} = useAuth()
  const {loading} = useStatistics({})


  if (loading) {
    return (
      <Loader />
    )
  }


  return (
   
      <div className="min-h-screen bg-gray-50 p-6 ">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Tableau de bord admin</h1>
          {user && <p className="text-gray-600">Bienvenue, {user.nom}</p>}
        </div>
         



     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StateCard
       title="Utilisateurs"
       value={'300k'}
       icon={<Users />}
       />
      <StateCard
       title="Partenaires"
       value={'187'}
       icon={<Store />}
       />
       <StateCard
        title="Note globale"
        value={'5.0'}
         icon={<Star className="text-orange-600" />}
     />
           
   </div>
           

       
     
      </div>
  
  );
};

export default AdminDashboard;