import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { FiLogOut } from 'react-icons/fi';
import { useAuth } from '../hooks/auth/useAuth';
import { MenuItem } from '../hooks/navigation/useNavigation';
import { authService } from '../services/authService';
import { prestatairesService } from '../services/prestatairesService';
import { Pause, Play } from 'lucide-react';




interface SidebarProps {
  menuItems?: MenuItem[];
  onLogout: () => void;
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  menuItems, 

})  => {
  const location = useLocation();
  const [activeItem, setActiveItem] = useState('');
  const navigate = useNavigate();
  const {user } = useAuth()

  const [inPause , setInPause] = useState(user?.inPause)
  // Détermine l'élément actif en fonction du chemin
  useEffect(() => {
    const mainPath = '/' + location.pathname.split('/')[1] + '/' + location.pathname.split('/')[2];
    setActiveItem(mainPath);
  }, [location]);

 
  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion :', error);
    }
  };

  const handleToggle = async ()=>{
    try {
      await prestatairesService.updatePrestataire(user?.id , {
        ...user,
        inPause: !user?.inPause
      })
      setInPause(!inPause)
    } catch (error) {
      
    }
  }

  return (
    <div className="h-full flex flex-col bg-primary text-white shadow-lg">
      {/* Logo et titre */}
      <div className="p-5 flex items-center space-x-3">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
          <span className="font-bold text-2xl text-primary">
          {user?.role==='admin'
           ? "A"
           :  "S"

          
          }
          </span>
        </div>
        <h1 className="text-xl font-bold">
        {user?.role==='admin'
           ? "Admin"
           : "Structure"

          
          }
        </h1>
      </div>

      {/* Menu de navigation */}
      <nav className="flex-1 px-4 py-2">
        {menuItems?.map((item) => (
          <Link
          key={item.label}
          to={item.path}
          className={`flex items-center justify-between py-3 px-4 mb-2 rounded-lg transition-all ${
            activeItem === item.path
              ? 'bg-white text-primary font-medium shadow-md'
              : 'text-white hover:bg-primary hover:text-white'
          }`}
        >
          <div className="flex items-center">
            <item.icon className="mr-3 text-lg" />
            <span>{item.label}</span>
          </div>
        
          {item.showBadge && item.badgeCount !== undefined && item.badgeCount > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              {item.badgeCount}
            </span>
          )}
        </Link>
        ))}
      </nav>

      {/* Bouton de déconnexion */}
      <div className="p-4 mt-auto border-t border-[#5DA105]">
        {
          user?.role==='admin' ?  <button
          onClick={handleLogout}
          className="flex items-center p-2 hover:bg-[#FF8E01] rounded-lg w-full transition-all"
        >
          <FiLogOut className="mr-3" />
          <span>Déconnexion</span>
        </button>: <button
  onClick={handleToggle}
  className="flex items-center p-2 hover:bg-[#FF8E01] rounded-lg w-full transition-all"
>
  {inPause ? (
    <Play className="mr-3 text-[#FF8E01]" />
  ) : (
    <Pause className="mr-3 text-[#FF8E01]" />
  )}
  <span className="text-sm font-medium">
    {inPause ? "Reprendre" : "Mettre en pause"}
  </span>
</button>
        }
      </div>
    </div>
  );
};

export default Sidebar;