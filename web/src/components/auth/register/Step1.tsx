import { Prestataire } from "../../../utils/database";
import { ModernInput, ModernSelect } from "../../ui/Input";

interface Step1Props {
  prestataire: Prestataire;
  errors: { [key: string]: string };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  user?: any;
  categories: { label: string; value: string }[];
}

export const Step1: React.FC<Step1Props> = ({ prestataire, errors, handleInputChange, handleBlur, user, categories }) => {
  return (
          <div className="space-y-8 animate-fade-in-right">
                   <ModernInput
                     label="Nom de l'établissement *"
                     name="nom"
                     value={prestataire.nom || ''}
                     onChange={handleInputChange}
                     onBlur={handleBlur}
                     error={errors.nom}
                     placeholder="Ex: Pharmacie du Centre"
                     icon={
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                       </svg>
                     }
                   />
   
                   <ModernInput
                     label="Adresse email *"
                     name="email"
                     type="email"
                     value={prestataire.email}
                     onChange={handleInputChange}
                     onBlur={handleBlur}
                     error={errors.email}
                     placeholder="votre@email.com"
                     icon={
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                       </svg>
                     }
                   />
   
                   {!user && (
                     <ModernInput
                       label="Mot de passe *"
                       name="password"
                       type="password"
                       value={prestataire.password || ''}
                       onChange={handleInputChange}
                       onBlur={handleBlur}
                       error={errors.password}
                       placeholder="••••••••"
                       icon={
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                         </svg>
                       }
                     />
                   )}
   
                   <ModernSelect
                     label="Type d'établissement"
                     name="category"
                     value={prestataire.category ||''}
                     onChange={handleInputChange}
                     options={categories}
                   />
                 </div>
  )
}
