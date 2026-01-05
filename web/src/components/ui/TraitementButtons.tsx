import { Ban, CheckCircle, Truck, XCircle } from "lucide-react";
import { Button } from "./Button";
import { Transaction } from "../../utils/database";

interface ActionButtonProps {
  transaction: Transaction;
  onAction: (newStatut: Transaction['statut']) => void;
}

const ACTIONS_MAP: Record<Transaction['statut'], {
  nextStatut?: Transaction['statut'];
  label: string;
  icon: JSX.Element;
  className: string;
}> = {
  'En attente': {
    nextStatut: 'Acceptée',
    label: 'Valider la transaction',
    icon: <CheckCircle className="w-4 h-4" />,
    className: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white'
  },
  'Acceptée': {
    nextStatut: 'Livrée',
    label: 'Marquer comme livrée',
    icon: <Truck className="w-4 h-4" />,
    className: 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white'
  },
  'Refusée': {
    label: 'Transaction refusée',
    icon: <XCircle className="w-4 h-4" />,
    className: 'bg-red-200 text-red-500'
  },
  'Annulée': {
    label: 'Transaction annulée',
    icon: <Ban className="w-4 h-4" />,
    className: 'bg-gray-300 text-gray-500'
  },
  'Livrée': {
    label: 'Transaction livrée',
    icon: <Truck className="w-4 h-4" />,
    className: 'bg-green-200 text-green-600'
  }
};

export default function TransactionActionButton({ transaction, onAction }: ActionButtonProps) {
  const { statut } = transaction;
  const config = ACTIONS_MAP[statut];
  const isActive = Boolean(config.nextStatut);

  return (
    <Button
      onClick={() => config.nextStatut && onAction(config.nextStatut)}
      icon={config.icon}
      className={`w-full p-3 ${config.className}`}
      isActive={isActive}
    >
      {config.label}
    </Button>
  );
}