import { Route, Routes } from 'react-router-dom'
import Login from '../pages/auth/Login'
import SignUpPrestataire from '../pages/auth/Register'
import ForgotPassword from '../pages/auth/ForgotPw'

export default function AuthNav() {
  return (
     <Routes>

          {/** Auth */}
             <Route path="/" element={
              <Login />
          } />
           <Route path="/signin" element={
              <Login />
          } />
           <Route path="/signup" element={
              <SignUpPrestataire />
          } />

             <Route path="/reset-password" element={
              <ForgotPassword />
          } />
          
       

        </Routes>
  )
}
