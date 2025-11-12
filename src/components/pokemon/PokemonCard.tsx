import Image from 'next/image';
import { Pokemon } from '@/types/pokemon';
import { getImageUrl } from '@/services/api';
import { getTypeColor } from '@/utils/typeColors';

interface PokemonCardProps {
  pokemon: Pokemon;
  onSelect: (pokemon: Pokemon) => void;
  isCaptured?: boolean;
  onCapture?: () => void;
  onRelease?: () => void;
}

export const PokemonCard = ({ pokemon, onSelect, isCaptured, onCapture, onRelease }: PokemonCardProps) => {
  const imageUrl = pokemon.customImage || getImageUrl(pokemon.id);

  return (
    <div
      className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer overflow-hidden"
      onClick={() => onSelect(pokemon)}
      style={{
        background: `linear-gradient(180deg, 
          ${getTypeColor(pokemon.types[0].type.name, 'light')} 0%, 
          white 50%)`
      }}
    >
      <div className="p-4">
        <div className="relative w-full h-48">
          <Image
            src={imageUrl}
            alt={pokemon.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain"
            priority
          />
        </div>
        <div className="mt-4">
          <p className="text-black text-sm">#{pokemon.id.toString().padStart(3, '0')}</p>
          <h3 className="text-lg font-semibold text-black capitalize flex items-center gap-2">
            <div 
              className="relative w-5 h-5 cursor-pointer hover:scale-110 transition-transform"
              onClick={(e) => {
                e.stopPropagation();
                if (isCaptured && onRelease) {
                  onRelease();
                } else if (!isCaptured && onCapture) {
                  onCapture();
                }
              }}
            >
              <Image
                src={isCaptured ? "/images/pokeball.svg" : "/images/pokeball-open.svg"}
                alt={isCaptured ? "Release Pokemon" : "Capture Pokemon"}
                fill
                className="object-contain"
                title={isCaptured ? "Click to release" : "Click to capture"}
              />
            </div>
            {pokemon.name}
          </h3>
          <div className="flex gap-2 mt-2">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className="px-2 py-1 text-xs rounded-full text-white font-medium"
                style={{
                  backgroundColor: getTypeColor(type.name, 'dark')
                }}
              >
                {type.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      {isCaptured && (
        <div className="absolute top-2 right-2">
          <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            Captured
          </div>
        </div>
      )}
    </div>
  );
};