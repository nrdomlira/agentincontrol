import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Pokemon, AbilityDetail } from '@/types/pokemon';
import { pokemonService } from '@/services/pokemon';
import { getImageUrl } from '@/services/api';
import { ImageUploader } from './ImageUploader';
import { getTypeColor } from '@/utils/typeColors';

interface PokemonDetailProps {
  pokemon: Pokemon;
  onClose: () => void;
  onCapture?: () => void;
  onRelease?: () => void;
  isCaptured?: boolean;
}

export const PokemonDetail = ({
  pokemon,
  onClose,
  onCapture,
  onRelease,
  isCaptured = false,
}: PokemonDetailProps) => {
  const [selectedAbility, setSelectedAbility] = useState<AbilityDetail | null>(null);
  const [selectedAbilityName, setSelectedAbilityName] = useState<string | null>(null);
  const [hoveredType, setHoveredType] = useState<string | null>(null);

  const handleAbilityClick = async (abilityName: string) => {
    if (abilityName === selectedAbilityName) {
      // Se clicar na mesma habilidade, esconde o detalhe
      setSelectedAbility(null);
      setSelectedAbilityName(null);
    } else {
      try {
        const abilityDetails = await pokemonService.getAbilityDetails(abilityName);
        setSelectedAbility(abilityDetails);
        setSelectedAbilityName(abilityName);
      } catch (error) {
        console.error('Error fetching ability details:', error);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={{
          background: `linear-gradient(180deg, 
            ${getTypeColor(pokemon.types[0].type.name, 'light')} 0%, 
            white 30%)`
        }}>
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold capitalize text-black flex items-center gap-2">
              <div 
                className="relative w-7 h-7 cursor-pointer hover:scale-110 transition-transform"
                onClick={() => {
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
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              {isCaptured ? (
                <ImageUploader
                  currentImage={pokemon.customImage || getImageUrl(pokemon.id)}
                  onImageUpload={(imageUrl) => {
                    pokemonService.updatePokemonImage(pokemon.id, imageUrl);
                  }}
                />
              ) : (
                <div className="relative w-full h-64">
                  <Image
                    src={pokemon.customImage || getImageUrl(pokemon.id)}
                    alt={pokemon.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                    priority
                  />
                </div>
              )}
              
              {(onCapture || onRelease) && (
                <div className="mt-4 flex justify-center">
                  {isCaptured ? (
                    <button
                      onClick={onRelease}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 cursor-pointer"
                    >
                      Release Pokemon
                    </button>
                  ) : (
                    <button
                      onClick={onCapture}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
                    >
                      Capture Pokemon
                    </button>
                  )}
                </div>
              )}
            </div>

            <div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-black">Details</h3>
                  <p className="text-black">Height: {pokemon.height / 10}m</p>
                  <p className="text-black">Weight: {pokemon.weight / 10}kg</p>
                </div>

                <div>
                  <h3 className="font-semibold text-black">Types</h3>
                  <div className="flex gap-2 mt-2">
                    {pokemon.types.map(({ type }) => (
                      <span
                        key={type.name}
                        className="px-3 py-1 rounded-full text-white font-medium"
                        style={{
                          backgroundColor: getTypeColor(type.name, 'dark')
                        }}
                      >
                        {type.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-black">Abilities</h3>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {pokemon.abilities.map(({ ability }) => (
                      <span
                        key={ability.name}
                        className={`px-3 py-1 rounded-full cursor-pointer text-white font-medium transition-all hover:opacity-90 ${
                          ability.name === selectedAbilityName ? 'ring-2 ring-white' : ''
                        }`}
                        style={{
                          backgroundColor: getTypeColor(pokemon.types[0].type.name, 'dark')
                        }}
                        onClick={() => handleAbilityClick(ability.name)}
                      >
                        {ability.name}
                      </span>
                    ))}
                  </div>
                  {selectedAbility && (
                    <div className="mt-2 p-2 bg-zinc-900 rounded text-white">
                      {selectedAbility.effect_entries
                        .find(entry => entry.language.name === 'en')
                        ?.short_effect}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-black">Stats</h3>
                  <div className="space-y-2 mt-2">
                    {pokemon.stats.map(({ stat, base_stat }) => (
                      <div key={stat.name} className="flex items-center">
                        <span className="w-24 text-sm capitalize text-black">
                          {stat.name === 'special-attack' ? 'sp.attack' : 
                           stat.name === 'special-defense' ? 'sp.defense' : 
                           stat.name}
                        </span>
                        <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                          <div
                            className="h-full bg-blue-500"
                            style={{ width: `${(base_stat / 255) * 100}%` }}
                          />
                        </div>
                        <span className="w-12 text-right text-sm text-black">{base_stat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};