import { FC } from "react";

export  // Composant pour afficher les erreurs
  const ErrorMessage: FC<{ error?: string }> = ({ error }) => {
    if (!error) return null;
    return (
      <div className="flex items-center gap-2 mt-2 text-red-500 text-sm animate-fade-in">
        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </div>
    );
  };


 // Composant Input avec design moderne
  export const ModernInput: FC<{
    label: string;
    name: string;
    type?: string;
    value?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
    error?: string;
    placeholder?: string;
    icon?: React.ReactNode;
  }> = ({ label, name, type = "text", value, onChange, onBlur, error, placeholder, icon }) => (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200">
            {icon}
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`w-full ${icon ? 'pl-12' : 'pl-4'} pr-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 ${
            error 
              ? 'border-red-300 focus:border-red-500 dark:border-red-600' 
              : 'border-gray-200 focus:border-blue-500 hover:border-gray-300 dark:border-gray-600 dark:focus:border-blue-400'
          } text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400`}
        />
      </div>
      <ErrorMessage error={error} />
    </div>
  );

  // Composant Select moderne
 export  const ModernSelect: FC<{
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
    error?: string;
  }> = ({ label, name, value, onChange, options, error }) => (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full pl-4 pr-10 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80 appearance-none ${
            error 
              ? 'border-red-300 focus:border-red-500 dark:border-red-600' 
              : 'border-gray-200 focus:border-blue-500 hover:border-gray-300 dark:border-gray-600 dark:focus:border-blue-400'
          } text-gray-900 dark:text-white`}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <ErrorMessage error={error} />
    </div>
  );
