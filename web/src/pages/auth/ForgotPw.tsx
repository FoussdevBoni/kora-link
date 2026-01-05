import React, { useState } from 'react';
import { authService } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleResetPassword = async () => {
    if (!validateEmail(email)) {
      alert('Veuillez entrer une adresse email valide');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword(email);
      setIsEmailSent(true);
    } catch (error) {
      alert("Une erreur est survenue lors de l'envoi du lien de réinitialisation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate(-1); // ou navigate('/login')
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <button onClick={handleBackToLogin} className="text-blue-600 text-sm mb-2">
          &lt; Retour
        </button>

        {!isEmailSent ? (
          <>
            <h1 className="text-2xl font-bold text-gray-800">Mot de passe oublié</h1>
            <p className="text-gray-600 text-sm">
              Entrez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.
            </p>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <button
              onClick={handleResetPassword}
              disabled={!email || isLoading}
              className={`w-full h-12 rounded-lg font-semibold text-white ${
                !email || isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isLoading ? (
                <div className="flex justify-center">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                </div>
              ) : (
                'Envoyer le lien'
              )}
            </button>
          </>
        ) : (
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-800">Email envoyé</h1>
            <p className="text-gray-600">
              Un lien de réinitialisation a été envoyé à <span className="font-semibold">{email}</span>.
              <br /> Veuillez vérifier votre boîte de réception.
            </p>
            <button
              onClick={handleBackToLogin}
              className="w-full h-12 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700"
            >
              Retour à la connexion
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
