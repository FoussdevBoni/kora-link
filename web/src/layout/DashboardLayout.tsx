import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import Sidebar from './Sidebar';
import { Header } from './Header';
import useNavigation from '../hooks/navigation/useNavigation';
import { useAuth } from '../hooks/auth/useAuth';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [notifications] = useState<number>(3);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const { user } = useAuth();
  const { menuItems } = useNavigation(user?.role );

  useEffect(() => {
    const checkScreenSize = () => {
      const isNowMobile = window.innerWidth < 1024;
      setIsMobile(isNowMobile);
      setSidebarOpen(!isNowMobile);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      
      {/* Overlay mobile si sidebar ouverte */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen z-30 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isMobile ? 'w-72' : 'w-64'}`}
      >
        <Sidebar
          menuItems={menuItems}
          onLogout={() => {}}
          isMobileMenuOpen={false}
          onCloseMobileMenu={() => setSidebarOpen(false)}
        />

        {/* Bouton de fermeture sur mobile */}
        {isMobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-4 right-4 text-white p-2 rounded-full bg-blue-600 hover:bg-blue-700"
          >
            <FiX className="text-xl" />
          </button>
        )}
      </div>

      {/* Contenu principal */}
      <div
        className={`flex-1 flex flex-col h-screen overflow-y-hidden transition-all
           duration-300 ease-in-out ${
          sidebarOpen && !isMobile ? 'lg:ml-64' : ''
        }`}
      >
        {/* Header */}
        <div
          className={`fixed top-0 right-0 z-20 bg-white shadow-md w-full ${
            sidebarOpen && !isMobile ? 'lg:w-[calc(100%-16rem)]' : ''
          }`}
        >
          <div className="flex items-center px-4 py-2">
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-3 text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                <FiMenu className="text-2xl" />
              </button>
            )}
            <div className="flex-1">
              <Header notifications={notifications} />
            </div>
          </div>
        </div>

        {/* Zone scrollable */}
        <div className=" overflow-y-auto p-6 pt-20 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-blue-100 relative">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
