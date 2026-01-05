import { ErrorMessage } from "../../ui/Input";


interface Props {
 preview?: string;
 handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>)=>void ,
  errors: { [key: string]: string };
  removePhoto:  ()=>void
}
export default function Step3({preview , handleFileUpload , errors , removePhoto}: Props) {
  return (
     <div className="space-y-8 animate-fade-in-right">
    <div className="text-center">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
        Photo de profil
      </h3>
      <p className="text-gray-600 dark:text-gray-400">
        Ajoutez une photo qui représente votre établissement
      </p>
    </div>

    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40 rounded-full border-4 border-white dark:border-gray-700 shadow-lg mb-6 overflow-hidden">
        {preview ? (
          <img 
            src={preview} 
            alt="Preview" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <label className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300">
          <span>Choisir une photo</span>
          <input 
            type="file" 
            className="hidden" 
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileUpload}
          />
        </label>

        {preview && (
          <button
            type="button"
            onClick={removePhoto}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-6 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300"
          >
            Supprimer
          </button>
        )}
      </div>

      <ErrorMessage error={errors.profile} />
    </div>
    
  </div>
  )
}
