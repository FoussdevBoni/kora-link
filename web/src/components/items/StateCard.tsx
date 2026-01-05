import  { ReactNode } from 'react';

interface Props {
  value: any;
  icon: ReactNode;
  title: string;
}

export default function StateCard({ value, icon, title }: Props) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
      <div className="text-green-500 text-3xl mr-4">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
