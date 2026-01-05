import { useState, useEffect } from 'react';
import { FiBell, FiSearch, FiUser, FiChevronDown, FiSettings, FiLogOut, FiLock } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/auth/useAuth';
import { authService } from '../services/authService';


// Définir un type pour les props
interface NavbarProps {
  notifications: number;
}

export const Header = ({ notifications }: NavbarProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const {user } = useAuth()

  


  // Get user initials for the avatar
  const getUserInitials = () => {
    if (!user) return "...";
    const firstInitial = user.nom ? user.nom[0] : "";

    
    return `${firstInitial}`;
  };

  // Get full name
  const getFullName = () => {
    if (!user) return "Chargement...";
    return user.role!=='admin' ? `${user.nom}`: "ADMIN";
  };

  // Get user email
  const getUserEmail = () => {
    if (!user || !user.email) return "Chargement...";
    return user.email;
  };
 
  const navigate = useNavigate()

  const logout = async ()=>{
    try {
      await authService.logout()
      navigate("/")
    } catch (error) {
      
    }
  }

  return (
    <div className="bg-white z-50 shadow-sm h-16 flex items-center justify-between px-6 glass-effect">
      {/* Titre de la page */}
      <div className="hidden md:block">
        <h1 className="text-xl font-semibold text-gray-800">Tableau de bord</h1>
      </div>

      {/* Barre de recherche */}
      <div className={`relative ${searchFocused ? 'flex-grow max-w-md' : 'w-64'} transition-all duration-300`}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FiSearch className={`${searchFocused ? 'text-blue-500' : 'text-gray-400'}`} />
        </div>
        <input
          type="text"
          placeholder="Rechercher..."
          className={`block w-full pl-10 pr-4 py-2 rounded-lg border ${
            searchFocused
              ? 'border-blue-300 ring-2 ring-blue-100'
              : 'border-gray-200 focus:border-blue-300 focus:ring-2 focus:ring-blue-100'
          } transition-all duration-200`}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      {/* Actions et notifications */}
      <div className="flex items-center space-x-4">
        {/* Icône de notification avec badge */}
        <div className="relative">
          <button className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-[#75C706]-50 transition-colors">
            <FiBell className="text-xl" />
            {notifications > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {notifications}
              </span>
            )}
          </button>
        </div>

        {/* Menu utilisateur */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-medium text-sm">
              {getUserInitials()}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-700">{getFullName()}</p>
              <p className="text-xs text-gray-500">{getUserEmail()}</p>
            </div>
            <FiChevronDown className={`text-gray-400 transition-transform duration-200 ${dropdownOpen ? 'transform rotate-180' : ''}`} />
          </button>

          {/* Dropdown menu */}
          {dropdownOpen  && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100 animate-fadeIn">
             
              <Link to="/reset-password" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
               <FiLock className="mr-2" /> Changer mot de passe  
              </Link>
              {
                user?.role!=='admin' &&  <a href={`/prestataire/edit-profile`} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                <FiUser className="mr-2" /> Modifier mon profil
              </a>
              }
              <div className="border-t border-gray-100 my-1"></div>
              <a onClick={logout} className="flex cursor-pointer items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <FiLogOut className="mr-2" /> Déconnexion
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

