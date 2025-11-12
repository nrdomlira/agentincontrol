import { Pokemon } from '@/types/pokemon';
import { PokemonCard } from './PokemonCard';

interface PokemonListProps {
  pokemons: Pokemon[];
  capturedPokemonIds?: number[];
  onSelectPokemon: (pokemon: Pokemon) => void;
}

export const PokemonList = ({
  pokemons,
  capturedPokemonIds = [],
  onSelectPokemon,
}: PokemonListProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {pokemons.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          onSelect={onSelectPokemon}
          isCaptured={capturedPokemonIds.includes(pokemon.id)}
        />
      ))}
    </div>
  );
};