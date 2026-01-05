import { FC, useState, useCallback, useMemo, useEffect } from "react";
import { authService } from "../../services/authService";
import { DateFerie, JourDisponible, Prestataire } from "../../utils/database";
import { prestatairesService } from "../../services/prestatairesService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/auth/useAuth";
import useCategories from "../../hooks/categories/useCategories";
import Loader from "../../components/ui/Loader";
import { uploadFileService } from "../../services/uploadFileService";
import { Step1 } from "../../components/auth/register/Step1";
import Step2 from "../../components/auth/register/Step2";
import Step3 from "../../components/auth/register/Step3";

// Types pour une meilleure gestion des erreurs
interface ValidationErrors {
  [key: string]: string;
}

interface FormStep {
  id: number;
  title: string;
  isValid: boolean;
}

const SignUpPrestataire: FC = () => {
  // État principal
  const navigate = useNavigate()
  const {user} = useAuth()
  const {categories , categoriesLoading} = useCategories({})
    // États pour la gestion du formulaire
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(user?.profile);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [prestataire, setPrestataire] = useState<Prestataire>({
    nom: "",
    profile: "",
    likes: 0,
    date: new Date().toISOString(),
    adresse: "",
    location: null,
    email: '',
    password: '',
    tel: '',
    whatsapp: '',
    about: '',
    statut: 'En attente',
    role: 'prestataire',
    joursDisponibles: [],
    datesFeries: []
  });



  const handleJoursChange = useCallback((joursDisponibles: JourDisponible[]) => {
    
    setPrestataire(prev => ({ ...prev, joursDisponibles: joursDisponibles }))
    
 
  }, [prestataire.joursDisponibles, errors])

  
  const handleDatesChange = useCallback((datesFeries: DateFerie[]) => {
    
    setPrestataire(prev => ({ ...prev, datesFeries: datesFeries }))
    
 
  }, [prestataire.datesFeries, errors])

  useEffect(()=>{
    if (user) {
      setPrestataire({
        ...user,
        joursDisponibles: user.joursDisponibles || [],
        datesFeries: user.datesFeries || [],
        password: 'Invisible2@',
        role: 'prestataire'
      })
      setPreview(user.profile || '')
    }
  } , [user])



  // Validation des champs
  const validateField = useCallback((name: string, value: any): string => {
    switch (name) {
      case 'nom':
        return !value?.trim() ? 'Le nom de l\'établissement est requis' :
               value.trim().length < 2 ? 'Le nom doit contenir au moins 2 caractères' : '';
      
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !value ? 'L\'email est requis' :
               !emailRegex.test(value) ? 'Format d\'email invalide' : '';
      
      case 'password':
        return !value ? 'Le mot de passe est requis' :
               value.length < 8 ? 'Le mot de passe doit contenir au moins 8 caractères' :
               !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value) ? 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre' : '';
      
      case 'tel':
        const phoneRegex = /^\+?[\d\s-()]{8,}$/;
        return !value ? 'Le numéro de téléphone est requis' :
               !phoneRegex.test(value) ? 'Format de téléphone invalide' : '';
      
      case 'whatsapp':
        const whatsappRegex = /^\+?[\d\s-()]{8,}$/;
        return value && !whatsappRegex.test(value) ? 'Format WhatsApp invalide' : '';
      
      case 'adresse':
        return !value?.trim() ? 'L\'adresse est requise' :
               value.trim().length < 10 ? 'L\'adresse doit être plus détaillée' : '';
      
      default:
        return '';
    }
  }, []);

  // Validation complète du formulaire
  const validateForm = useCallback((): ValidationErrors => {
    const newErrors: ValidationErrors = {};
    
    Object.entries(prestataire).forEach(([key, value]) => {
      const error = validateField(key, value);
      if (error) {
        newErrors[key] = error;
      }
    });

    return newErrors;
  }, [prestataire, validateField]);

  // Configuration des étapes
  const steps: FormStep[] = useMemo(() => [
    {
      id: 1,
      title: "Informations de base",
      isValid: !validateField('nom', prestataire.nom) && 
               !validateField('email', prestataire.email) && 
               !validateField('password', prestataire.password)
    },
    {
      id: 2,
      title: "Coordonnées",
      isValid: !validateField('tel', prestataire.tel) && 
               !validateField('adresse', prestataire.adresse) &&
               !validateField('whatsapp', prestataire.whatsapp)
    },
    {
      id: 3,
      title: "Profil",
      isValid: !!logoFile
    }
  ], [prestataire, logoFile, validateField]);

  // Gestion des changements d'input avec validation en temps réel
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setPrestataire(prev => ({ ...prev, [name]: value }));
    
    // Marquer le champ comme touché
    setTouched(prev => new Set(prev).add(name));
    
    // Valider le champ en temps réel si déjà touché
    if (touched.has(name)) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  }, [touched, validateField]);

  // Gestion du blur pour déclencher la validation
  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => new Set(prev).add(name));
    
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  }, [validateField]);

  // Gestion de l'upload de fichier avec validation
  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    
    // Validation du fichier
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    
    if (!allowedTypes.includes(file.type)) {
      setErrors(prev => ({
        ...prev,
        profile: 'Format de fichier non supporté. Utilisez JPG, PNG ou WebP.'
      }));
      return;
    }
    
    if (file.size > maxSize) {
      setErrors(prev => ({
        ...prev,
        profile: 'Le fichier est trop volumineux. Maximum 5MB.'
      }));
      return;
    }

    // Créer l'aperçu
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
    setLogoFile(file);
    
    // Supprimer l'erreur s'il y en avait une
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors.profile;
      return newErrors;
    });
  }, []);

  // Supprimer la photo
  const removePhoto = useCallback(() => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview('');
    setLogoFile(null);
  }, [preview]);

  // Navigation entre les étapes avec validation
  const nextStep = useCallback(() => {
    const currentStepErrors: string[] = [];
    
    // Validation spécifique à chaque étape
    switch(step) {
      case 1:
        ['nom', 'email', 'password'].forEach(field => {
          const error = validateField(field, prestataire[field as keyof Prestataire]);
          if (error) currentStepErrors.push(error);
        });
        break;
      case 2:
        ['tel', 'adresse'].forEach(field => {
          const error = validateField(field, prestataire[field as keyof Prestataire]);
          if (error) currentStepErrors.push(error);
        });
        // Validation WhatsApp seulement si rempli
        if (prestataire.whatsapp) {
          const whatsappError = validateField('whatsapp', prestataire.whatsapp);
          if (whatsappError) currentStepErrors.push(whatsappError);
        }
        break;
    }

    if (currentStepErrors.length > 0) {
      // Marquer tous les champs de l'étape comme touchés
      const stepFields = step === 1 ? ['nom', 'email', 'password'] : ['tel', 'adresse', 'whatsapp'];
      setTouched(prev => {
        const newTouched = new Set(prev);
        stepFields.forEach(field => newTouched.add(field));
        return newTouched;
      });
      
      // Mettre à jour les erreurs
      const newErrors = { ...errors };
      stepFields.forEach(field => {
        const error = validateField(field, prestataire[field as keyof Prestataire]);
        if (error) newErrors[field] = error;
      });
      setErrors(newErrors);
      
      return;
    }

    setStep(prev => Math.min(prev + 1, 3));
  }, [step, prestataire, validateField, errors]);

  const prevStep = useCallback(() => {
    setStep(prev => Math.max(prev - 1, 1));
  }, []);

  // Soumission du formulaire avec gestion d'erreurs complète
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation finale
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setTouched(new Set(Object.keys(formErrors)));
      return;
    }

    if (!preview) {
      setErrors(prev => ({
        ...prev,
        profile: 'Une photo de profil est requise'
      }));
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Simulation de l'inscription
      const urlProfile = logoFile ?
       await uploadFileService.uploadFile(logoFile , '/photos/profiles/' , ()=>{}): 
        prestataire.profile || ''
       if (user) {
         await prestatairesService.updatePrestataire(user.id , {
          ...prestataire,
          profile: urlProfile,
          password: ''
         })
        alert("Mise à jour réussie ! Vous pouvez continuer ."+prestataire.category);
         navigate("/prestataire/dashboard")


       } else {
        await authService.register(prestataire.email , prestataire.password || '' , {
        ...prestataire,
        profile: urlProfile,
        password: ''
      })
        // Succès - notification et reset
      alert("Inscription réussie ! Vous pouvez accédez à votre tableau de bord.");
      navigate("/prestataire/dashboard")
       }
      
    
      
    
      removePhoto();
      setStep(1);
      setTouched(new Set());
      
    } catch (error: any) {
      console.error("Erreur lors de l'inscription :", error);
      setErrors({ general: 'Une erreur inattendue s\'est produite. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  }, [prestataire, logoFile, validateForm, removePhoto]);

  
 if (categoriesLoading) {
  return (
    <Loader />
  )
 }
 
 
  return (
    <div   style={{
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'auto',
    WebkitOverflowScrolling: 'touch' // Pour un défilement fluide sur iOS
  }}
  className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 
  dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header avec animation */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-4">
            {user ? 'Mettre à jour mon profil' : 'Rejoignez notre plateforme'}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {user ? 'Modifiez vos informations professionnelles' : 'Créez votre profil professionnel et développez votre activité'}
          </p>
        </div>

        {/* Indicateur de progression moderne */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((stepInfo, index) => (
              <div key={stepInfo.id} className="flex items-center">
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 ${
                  step >= stepInfo.id 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-110' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  {step > stepInfo.id ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="font-bold">{stepInfo.id}</span>
                  )}
                  {step >= stepInfo.id && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20"></div>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-24 h-1 mx-4 rounded-full transition-all duration-500 ${
                    step > stepInfo.id 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600' 
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {steps[step - 1].title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Étape {step} sur {steps.length}
            </p>
          </div>
        </div>

        {/* Formulaire principal avec glassmorphism */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
          <form  className="space-y-8">
            {/* Étape 1: Informations de base */}
            {step === 1 && (
               <Step1 categories={categories} prestataire={prestataire} user={user}
              errors={errors} handleBlur={handleBlur} handleInputChange={handleInputChange} />
            )}

            {/* Étape 2: Coordonnées */}
            {step === 2 && (
              <Step2 prestataire={prestataire} handleBlur={handleBlur}
               handleInputChange={handleInputChange} 
                errors={errors}
                joursDisponibles={prestataire.joursDisponibles}
                datesFeries={prestataire.datesFeries}
                onDatesChange={handleDatesChange}
                onJoursChange={handleJoursChange}
               />
            )}

{/* Étape 3: Photo de profil */}
{step === 3 && (
  <Step3 
  preview={preview} 
  errors={errors} 
  handleFileUpload={handleFileUpload}
  removePhoto={removePhoto}
  />
)}





{/* Navigation entre les étapes */}
<div className="flex justify-between pt-8 border-t border-gray-200 dark:border-gray-700">
  {step > 1 ? (
    <button
      type="button"
      onClick={prevStep}
      className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
    >
      Précédent
    </button>
  ) : (
    <div></div> 
  )}

  {step < steps.length ? (
    <button
      type="button"
      onClick={nextStep}
      disabled={!steps[step - 1].isValid}
      className={`px-8 py-4 rounded-xl font-medium transition-colors duration-300 ${
        steps[step - 1].isValid
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:from-blue-700 hover:to-purple-700'
          : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
      }`}
    >
      Suivant
    </button>
  ) : (
    <button
     type='button'
     onClick={handleSubmit}
      disabled={loading}
      className={`px-8 py-4 rounded-xl font-medium transition-colors duration-300
         relative overflow-hidden ${
        loading
          ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
          : 
          'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:from-blue-700 hover:to-purple-700'
      }`}
    >
      {loading ? (
        <>
          <span className="opacity-0">Enregistrer</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full 
            animate-spin"></div>
          </div>
        </>
      ) : (
        user ? 'Mettre à jour' : 'S\'inscrire'
      )}
    </button>
  )}
</div>

{/* Erreur générale */}
{errors.general && (
  <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-center animate-fade-in">
    {errors.general}
  </div>
)}
</form>
</div>
</div>
</div>
);
};

export default SignUpPrestataire;