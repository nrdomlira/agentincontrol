import { Pokemon } from '../types/pokemon';

export const filterPokemon = (pokemon: Pokemon[], searchQuery: string): Pokemon[] => {
  const query = searchQuery.toLowerCase().trim();
  
  if (!query) return pokemon;
  
  return pokemon.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(query);
    const matchesNumber = p.id.toString().includes(query);
    return matchesName || matchesNumber;
  });
};