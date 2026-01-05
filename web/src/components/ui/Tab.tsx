
// Composant Tab
export const Tab = ({ label, isActive, icon, onClick }: { label: string, isActive: boolean, 
    icon?: any, onClick: () => void }) => {
  return (
    <div
      className={`flex items-center cursor-pointer gap-2 px-4 py-3 font-medium ${isActive ? 
        'text-primary border-b-2 border-primary' : 'text-gray-400'}`}
      onClick={onClick}
    >
      {icon}
      {label}
    </div>
  );
};

