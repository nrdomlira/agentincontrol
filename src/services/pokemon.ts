import { api } from './api';
import type {
  Pokemon,
  PokemonListResponse,
  CapturedPokemon,
  AbilityDetail,
  Evolution
} from '../types/pokemon';

const STORAGE_KEY = 'captured_pokemon';

export const pokemonService = {
  // Get list of all Pokemon
  async getPokemons(limit = 20, offset = 0): Promise<PokemonListResponse> {
    const { data } = await api.get(`/pokemon?limit=${limit}&offset=${offset}`);
    return data;
  },

  // Get Pokemon details by ID or name
  async getPokemonById(idOrName: number | string): Promise<Pokemon> {
    const { data } = await api.get(`/pokemon/${idOrName}`);
    return data;
  },

  // Get Pokemon ability details
  async getAbilityDetails(abilityName: string): Promise<AbilityDetail> {
    const { data } = await api.get(`/ability/${abilityName}`);
    return data;
  },

  // Get Pokemon evolution chain
  async getEvolutionChain(id: number): Promise<Evolution> {
    const { data } = await api.get(`/evolution-chain/${id}`);
    return data;
  },

  // Get Pokemon by type
  async getPokemonsByType(type: string): Promise<Pokemon[]> {
    const { data } = await api.get(`/type/${type}`);
    return data.pokemon.map((p: any) => p.pokemon);
  },

  // Local storage operations for captured Pokemon
  getCapturedPokemon(): CapturedPokemon[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  capturePokemon(pokemon: Pokemon): void {
    const captured = this.getCapturedPokemon();
    const capturedPokemon: CapturedPokemon = {
      ...pokemon,
      captureDate: new Date().toISOString()
    };
    
    captured.push(capturedPokemon);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
  },

  releasePokemon(id: number): void {
    const captured = this.getCapturedPokemon();
    const filtered = captured.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  updatePokemonImage(id: number, imageUrl: string): void {
    const captured = this.getCapturedPokemon();
    const updated = captured.map(pokemon => {
      if (pokemon.id === id) {
        return { ...pokemon, customImage: imageUrl };
      }
      return pokemon;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};