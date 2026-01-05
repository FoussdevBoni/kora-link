
import AuthNav from './navigation/AuthNav';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminNav from './navigation/AdminNav';
import PrestataireNav from './navigation/PartnerNav';
import SignUpPrestataire from './pages/auth/Register';


function App() {
  return (
   
        <Routes>

          {/** Auth */}
             <Route path="/*" element={
              <AuthNav />
          } />
           <Route path="/admin/*" element={
              <AdminNav />
          } />
            <Route path="/prestataire/edit-profile" element={
              <SignUpPrestataire />
          } />
           <Route path="/prestataire/*" element={
              <PrestataireNav />
          } />
        
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
 
  );
}

export default App;
