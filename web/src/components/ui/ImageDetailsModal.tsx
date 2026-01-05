import { X } from 'lucide-react';

interface ImageDetailModalProps {
  imageUrl: string;
  onClose: () => void;
}

export default function ImageDetailModal({ imageUrl, onClose }: ImageDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative max-w-3xl w-full p-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-white p-2 text-black hover:bg-gray-200 transition"
          aria-label="Fermer l’image"
        >
          <X size={20} />
        </button>
        <img
          src={imageUrl}
          alt="Image en détail"
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
