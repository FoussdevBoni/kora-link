import { useAuth } from '../hooks/auth/useAuth'
import Loader from '../components/ui/Loader'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage'
import AdminUsersPage from '../pages/admin/AdminUsersPage'

import DashboardLayout from '../layout/DashboardLayout'
import AdminPrestatairesPage from '../pages/admin/AdminPartnersPage'
import PartnerDetailsPage from '../pages/admin/AdminPartnerDetailsPage'
import TicketsPage from '../pages/admin/AdminTicketsPage'
import { AdminCategoriesPage } from '../pages/admin/AdminCategoriesPage'
import AdminNewCategoriePage from '../pages/admin/NewCategoriePage'
import UpdateCategorie from '../pages/admin/UpdateCategorie'


export default function AdminNav() {
    const { loading} = useAuth()
    if (loading) {
      return(
        <Loader />
      ) 
    }
  return (
    <DashboardLayout>
        <Routes>

        
         
          
          {/* 🔐 Admin */}
          <Route path="/dashboard" element={
              <AdminDashboardPage />
          } />
          <Route path="/users" element={
              <AdminUsersPage />
          } />

           <Route path="/tickets" element={
              <TicketsPage />
          } />
            <Route path="/prestataires" element={
              <AdminPrestatairesPage />
          } />
             <Route path="/new-categorie" element={
              <AdminNewCategoriePage />
          } />
             <Route path="/update-categorie" element={
              <UpdateCategorie />
          } />
             <Route path="/categories" element={
              <AdminCategoriesPage />
          } />

            <Route path="/prestataire-details" element={
              <PartnerDetailsPage />
          } />

         

          {/* 🧭 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    </DashboardLayout>
  )
}
