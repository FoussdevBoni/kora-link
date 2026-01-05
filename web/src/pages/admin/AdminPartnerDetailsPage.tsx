import {  useState } from 'react';

import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Eye, 
  Heart, 
  Clock, 
  ChevronLeft,
  Share2,
  Calendar,
  Award,
  Verified
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { usePrestataire } from '../../hooks/prestataires/usePrestataire';
import Loader from '../../components/ui/Loader';
import { prestatairesService } from '../../services/prestatairesService';
import { Prestataire } from '../../utils/database';





const PartnerDetailsPage = () => {
  const [isLiked, setIsLiked] = useState(false);
  const [showContact, setShowContact] = useState(false);

 const location = useLocation()
  // Données d'exemple
  const partner: Prestataire =  location.state
  const {prestataire , prestataireLoading , getPrestataire} = 
  usePrestataire({prestataireId: partner.id})
  
 

  const handleAccept = async () => {
    try {
        await prestatairesService.updatePrestataire(partner.id  , {
        ...prestataire,
        statut: 'Accepté',
      
      })
      getPrestataire()

       alert("Profil mis à jour avec succès")

    } catch (error) {
      console.log(prestataire)
            alert("Une erreur s'est produite")
    }   
  };

  const handleReject = async () => {
     try {
      await prestatairesService.updatePrestataire(partner.id , {
        ...prestataire,
        statut: 'Refusé',
      
      })
      getPrestataire()
       alert("Profil mis à jour avec succès")
     } catch (error) {
      alert("Une erreur s'est produite")
     }
  };


  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'Accepté': return 'bg-green-100 text-green-800 border-green-200';
      case 'En attente': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Refusé': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating) 
            ? 'fill-yellow-400 text-yellow-400' 
            : i < rating 
            ? 'fill-yellow-200 text-yellow-400' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

   if (!prestataire || prestataireLoading  ) {
    return(
      <Loader />
    )
   }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header avec gradient et blur */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <button className="flex items-center gap-2 text-white/90 hover:text-white transition-colors group">
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-medium">Retour</span>
              </button>
              <button className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors">
                <Share2 className="w-5 h-5 text-white" />
              </button>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Photo de profil avec effet glassmorphism */}
              <div className="relative group">
                <div className="w-32 h-32 lg:w-40 lg:w-40 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl lg:text-3xl">
                    {prestataire?.nom?.charAt(0) || 'P'}
                  </div>
                </div>
                {prestataire.statut === 'Accepté' && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
                    <Verified className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              {/* Informations principales */}
              <div className="flex-1 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl lg:text-4xl font-bold">{prestataire.nom}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border
                     ${getStatusColor(prestataire.statut|| 'En attente')}`}>
                    {prestataire.statut|| 'En attente'}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-4 text-white/80">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{prestataire.ville}, {prestataire.pays}</span>
                  </div>
                
                </div>

                <div className="flex items-center gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {renderStars(prestataire.note || 0)}
                    </div>
                    <span className="font-semibold">{prestataire.note}</span>
                    <span className="text-white/70">({prestataire.reviews} avis)</span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-white/70">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{prestataire.reviews?.length}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{prestataire.likes}</span>
                    </div>
                  </div>
                </div>

                <p className="text-white/90 text-lg leading-relaxed max-w-2xl">
                  {prestataire.about}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* Boutons d'action */}
            {(prestataire.statut === 'En attente' || !prestataire.statut) && (
              <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Actions administrateur</h2>
                <div className="flex gap-4">
                  <button
                    onClick={handleAccept}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    ✓ Accepter
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    ✗ Rejeter
                  </button>
                </div>
              </div>
            )}

            {/* Informations détaillées */}
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-blue-600" />
                Informations détaillées
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Adresse</p>
                      <p className="text-gray-600">{prestataire.adresse}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Membre depuis</p>
                      <p className="text-gray-600">Mars 2023</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Disponibilités</p>
                      <p className="text-gray-600">{prestataire.disponibilites}</p>
                    </div>
                  </div>
                  
                 
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar contact */}
          <div className="space-y-6">
            {/* Carte de contact */}
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 p-6 border border-gray-100 sticky top-6">
              <div className="text-center mb-6">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center mb-4 mx-auto transition-all duration-300 ${
                    isLiked 
                      ? 'border-red-500 bg-red-50 text-red-500' 
                      : 'border-gray-300 hover:border-red-300 hover:bg-red-50 hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <h3 className="font-bold text-gray-900 text-lg">Contacter {prestataire.nom}</h3>
                <p className="text-gray-600 text-sm">Réponse généralement sous 2h</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setShowContact(!showContact)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Voir les contacts
                </button>

                {showContact && (
                  <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                    <a
                      href={`tel:${prestataire.tel}`}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Téléphone</p>
                        <p className="text-sm text-gray-600">{prestataire.tel}</p>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${prestataire.whatsapp?.replace(/[^\d]/g, '')}`}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
                        <MessageCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">WhatsApp</p>
                        <p className="text-sm text-gray-600">{prestataire.whatsapp}</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${prestataire.email}`}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                        <Mail className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Email</p>
                        <p className="text-sm text-gray-600">{prestataire.email}</p>
                      </div>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Statistiques */}
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Statistiques</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Stock actuel</span>
                  <span className="font-semibold">{0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Revenu total</span>
                  <span className="font-semibold">XAF {3}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">
                    Commandes en attentes
                  </span>
                  <span className="font-semibold">{98}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Vues du profil</span>
                  <span className="font-semibold">{98}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerDetailsPage;