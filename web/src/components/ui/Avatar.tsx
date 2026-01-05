import { UserIcon } from "lucide-react";

export // Composant Avatar
const Avatar = ({ src, className, size = "md", withBorder = false }: {className?: string, src?: string, size?: "sm" | "md" | "lg" | "xl", withBorder?: boolean }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-20 h-20",
    xl: "w-32 h-32"
  };
  
  return (
    <div className={`${sizeClasses[size]} ${className} rounded-full overflow-hidden ${withBorder ? 'ring-4 ring-green-500' : ''}`}>
      {src ? (
        <img src={src} alt="Avatar" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
          <UserIcon className="text-gray-400" size={size === "xl" ? 48 : size === "lg" ? 32 : size === "md" ? 20 : 16} />
        </div>
      )}
    </div>
  );
};