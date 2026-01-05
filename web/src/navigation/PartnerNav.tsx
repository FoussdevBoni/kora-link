import { useAuth } from '../hooks/auth/useAuth'
import Loader from '../components/ui/Loader'
import { Navigate, Route, Routes } from 'react-router-dom'


import SignUpPrestataire from '../pages/auth/Register'
import DashboardLayout from '../layout/DashboardLayout'
import ServicesPage from '../pages/prestataire/ServicePage'
import NewServicesPage from '../pages/prestataire/NewServicePage'
import UpdateServicePage from '../pages/prestataire/UpdateServicePage'
import TicketsPage from '../pages/prestataire/TicketsPage'
import DashboardOverview from '../pages/prestataire/Dashboard'

export default function PrestataireNav() {
    const { loading} = useAuth()
    if (loading) {
      return(
        <Loader />
      ) 
    }
  return (
    <DashboardLayout>
        <Routes>

        
         
          
           <Route path="/dashboard" element={
              <DashboardOverview />
          } />

         

           <Route path="/services" element={
              <ServicesPage />
          } />
            <Route path="/new-service" element={
              <NewServicesPage />
          } />
            <Route path="/update-service" element={
              <UpdateServicePage />
          } />
           <Route path="/tickets" element={
              <TicketsPage />
          } />
         
         

          {/* 🧭 Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    </DashboardLayout>
  )
}
