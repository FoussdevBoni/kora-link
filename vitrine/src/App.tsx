
import { Navigate, Route, Routes } from 'react-router-dom';
import LeeloLandingPage from './pages/LandingPage';



function App() {
  return (
   
        <Routes>

        
           <Route path="/" element={
              <LeeloLandingPage />
          } />
          
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
 
  );
}

export default App;
