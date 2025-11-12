'use client';
import { useState, useEffect } from 'react';
import { Pokemon } from '@/types/pokemon';
import { pokemonService } from '@/services/pokemon';
import { SearchBar } from '@/components/ui/SearchBar';
import { PokemonList } from '@/components/pokemon/PokemonList';
import { PokemonDetail } from '@/components/pokemon/PokemonDetail';
import { TypeFilter } from '@/components/pokemon/TypeFilter';
import { filterPokemon } from '@/utils/filterPokemon';

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [capturedPokemons, setCapturedPokemons] = useState<Pokemon[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showingCaptured, setShowingCaptured] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [typePokemons, setTypePokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    loadPokemons();
    loadCapturedPokemons();
  }, []);

  useEffect(() => {
    if (selectedType) {
      loadPokemonsByType(selectedType);
    }
  }, [selectedType]);

  const loadPokemons = async () => {
    try {
      const response = await pokemonService.getPokemons(151); // Load first generation
      const detailedPokemons = await Promise.all(
        response.results.map(async (pokemon) => {
          return await pokemonService.getPokemonById(pokemon.name);
        })
      );
      setPokemons(detailedPokemons);
    } catch (error) {
      console.error('Error loading pokemons:', error);
    }
  };

  const loadCapturedPokemons = () => {
    const captured = pokemonService.getCapturedPokemon();
    setCapturedPokemons(captured);
  };

  const loadPokemonsByType = async (type: string) => {
    try {
      const pokemonsByType = await pokemonService.getPokemonsByType(type);
      const detailedPokemons = await Promise.all(
        pokemonsByType.map(async (pokemon: { name: string }) => {
          return await pokemonService.getPokemonById(pokemon.name);
        })
      );
      setTypePokemons(detailedPokemons);
    } catch (error) {
      console.error('Error loading pokemons by type:', error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectPokemon = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleCapturePokemon = () => {
    if (selectedPokemon) {
      pokemonService.capturePokemon(selectedPokemon);
      loadCapturedPokemons();
      setSelectedPokemon(null);
    }
  };

  const handleReleasePokemon = () => {
    if (selectedPokemon) {
      pokemonService.releasePokemon(selectedPokemon.id);
      loadCapturedPokemons();
      setSelectedPokemon(null);
    }
  };

  const allTypes = Array.from(new Set(pokemons.flatMap(pokemon => 
    pokemon.types.map(t => t.type.name)
  ))).sort();

  const handleTypeSelect = (type: string | null) => {
    setSelectedType(type);
  };

  const displayedPokemons = selectedType ? typePokemons : (showingCaptured ? capturedPokemons : pokemons);
  const filteredPokemons = filterPokemon(displayedPokemons, searchQuery);

  const capturedPokemonIds = capturedPokemons.map((p) => p.id);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <h1 className="text-3xl font-bold text-gray-900">Pokédex</h1>
              <SearchBar onSearch={handleSearch} />
              <button
                onClick={() => setShowingCaptured(!showingCaptured)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
                disabled={!!selectedType}
              >
                {showingCaptured ? 'Show All Pokémon' : 'Show Captured'}
              </button>
            </div>
            <TypeFilter 
              types={allTypes}
              selectedType={selectedType}
              onTypeSelect={handleTypeSelect}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <PokemonList
          pokemons={filteredPokemons}
          capturedPokemonIds={capturedPokemonIds}
          onSelectPokemon={handleSelectPokemon}
        />

        {selectedPokemon && (
          <PokemonDetail
            pokemon={selectedPokemon}
            onClose={() => setSelectedPokemon(null)}
            onCapture={handleCapturePokemon}
            onRelease={handleReleasePokemon}
            isCaptured={capturedPokemonIds.includes(selectedPokemon.id)}

          />
        )}
      </main>
    </div>
  );
}
