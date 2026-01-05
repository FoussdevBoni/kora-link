import { useState } from 'react';
import { Eye, X } from 'lucide-react';

interface GridImageProps {
  images: string[];
  columns: number;
  onDelete?: (index: number) => void;
  action?: 'delete' | 'update' | 'view';
  onView?: (index: number) => void; // nouvelle callback si action = view
}

export default function GridImage({
  images,
  columns,
  onDelete,
  action = 'delete',
  onView,
}: GridImageProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;

  const handleAction = (index: number) => {
    if (action === 'delete' && onDelete) return onDelete(index);
    if (action === 'view' && onView) return onView(index);
    // futur : if (action === 'update') ...
  };

  return (
    <div className="w-full">
      <div className="grid gap-4" style={{ gridTemplateColumns }}>
        {images.map((image, index) => (
          <div
            key={index}
            className="relative aspect-square overflow-hidden rounded-lg group"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <img
              src={image}
              alt={`Image ${index + 1}`}
              className="h-full w-full object-cover"
            />

            {/* Overlay */}
            {hoveredIndex === index && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-200">
                <button
                  onClick={() => handleAction(index)}
                  className="rounded-full bg-white/80 p-2 text-black shadow-md hover:bg-white"
                  aria-label={`${action === 'delete' ? 'Supprimer' : 'Voir'} l’image`}
                >
                  {action === 'delete' && <X size={20} />}
                  {action === 'view' && <Eye size={20} />}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
