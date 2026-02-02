import { api } from './api';
import { type PokemonData } from '../types/pokemon';
import axios from 'axios';

import gamesStaticData from '../data/games.json';

export const getPokemons = async (limit = 20, offset = 0, showAnimated = true): Promise<PokemonData[]> => {
  const { data } = await api.get(`pokemon?limit=${limit}&offset=${offset}`);
  
  const detailedPromises = data.results.map(async (pokemon: { url: string }) => {
    const { data: detail } = await axios.get(pokemon.url);
    
    const gif = detail.sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default;
    const staticImg = detail.sprites.other['official-artwork'].front_default;

    return {
      nome: detail.name,
      numero: detail.id.toString().padStart(3, '0'),
      tipo: detail.types[0].type.name,
      imagem: (showAnimated && gif) ? gif : staticImg, 
    };
  });

  return Promise.all(detailedPromises);
};

export const getPokemonsByRegion = async (generationId: number, showAnimated = true): Promise<PokemonData[]> => {
  const { data } = await api.get(`generation/${generationId}`);
  const sortedSpecies = data.pokemon_species.sort((a: any, b: any) => {
    const idA = parseInt(a.url.split('/').filter(Boolean).pop());
    const idB = parseInt(b.url.split('/').filter(Boolean).pop());
    return idA - idB;
  });
  const detailedPromises = sortedSpecies.map(async (specie: { name: string }) => {
    try {
      const { data: detail } = await api.get(`pokemon/${specie.name}`);

      const gif = detail.sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default;
      const staticImg = detail.sprites.other['official-artwork'].front_default;
      return {
        nome: detail.name,
        numero: detail.id.toString().padStart(3, '0'),
        tipo: detail.types[0].type.name,
        imagem: (showAnimated && gif) ? gif : staticImg,  
      };
    } catch (e) {
      return null;
    }
  });

  const results = await Promise.all(detailedPromises);
  return results.filter((p): p is PokemonData => p !== null);
};

export const getFullPokemonDetails = async (id: string | number) => {

  const { data: pokemon } = await api.get(`pokemon/${id}`);
  const damageRelations = await Promise.all(
    pokemon.types.map((t: any) => axios.get(t.type.url))
  );
  const weaknesses = [...new Set(damageRelations.flatMap((res: any) => 
    res.data.damage_relations.double_damage_from.map((type: any) => type.name)
  ))];
  const { data: species } = await api.get(`pokemon-species/${id}`);
  const { data: evolutionData } = await axios.get(species.evolution_chain.url);
  const evolutionChain: any[] = [];
  let currentStep = evolutionData.chain;
  while (currentStep) {
    const res = await api.get(`pokemon/${currentStep.species.name}`);
    evolutionChain.push({
      nome: currentStep.species.name,
      imagem: res.data.sprites.other['official-artwork'].front_default
    });
    currentStep = currentStep.evolves_to[0];
  }

  return {
    ...pokemon,
    altura: pokemon.height / 10, 
    peso: pokemon.weight / 10,  
    fraquezas: weaknesses,
    evolucoes: evolutionChain,
    stats: pokemon.stats.map((s: any) => ({
      name: s.stat.name,
      value: s.base_stat
    }))
  };
};

export const getPokemonsGames = async (limit = 20, offset = 0, showAnimated = true): Promise<PokemonData[]> => {
  const { data } = await api.get(`pokemon?limit=${limit}&offset=${offset}`);
  
  const detailedPromises = data.results.map(async (pokemon: { url: string }) => {
    const { data: detail } = await axios.get(pokemon.url);
    
    const gif = detail.sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default;
    const staticImg = detail.sprites.other['official-artwork'].front_default;

    return {
      nome: detail.name,
      numero: detail.id.toString().padStart(3, '0'),
      tipo: detail.types[0].type.name,
      imagem: (showAnimated && gif) ? gif : staticImg, 
    };
  });

  return Promise.all(detailedPromises);
};

export interface GameData {
  id_pokeapi: string;
  nome: string;
  plataforma: string;
  imagem: string;
  ano: number | string;
  descricao: string;
  genero: string;
  nota: number | null;
  screenshot: string | null;
  geracao?: string; // Informação extra que vem da PokéAPI
}
export const getPokemonGames = async (): Promise<GameData[]> => {
  const { data } = await api.get("version?limit=48");
  
  const gamePromises = data.results.map(async (version: any) => {
    const { data: detail } = await api.get(`version/${version.name}`);
    const { data: groupDetail } = await api.get(detail.version_group.url);
    const assets = gamesStaticData.find(g => g.id_pokeapi === version.name);

    return {
      id_pokeapi: version.name,
      nome: version.name.replace(/-/g, " "),
      geracao: groupDetail.generation.name.replace(/-/g, " "),
      plataforma: assets?.plataforma || groupDetail.regions[0]?.name || "Diversas",
      imagem: assets?.imagem || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/tm-normal.png`,
      ano: assets?.ano || "N/A",
      // Mapeando os novos campos do JSON
      descricao: assets?.descricao,
      genero: assets?.genero,
      nota: assets?.nota,
      screenshot: assets?.screenshot
    };
  });

  return Promise.all(gamePromises);
};

export const searchMulti = async (query: string) => {
  const cleanQuery = query.toLowerCase().trim();
  
  // 1. Busca Jogos no JSON (Já importado no service)
  const matchedGames = gamesStaticData
    .filter(g => g.nome.toLowerCase().includes(cleanQuery))
    .slice(0, 3)
    .map(g => ({ ...g, type: 'game' }));

  // 2. Busca nomes de Pokemon na API
  const { data } = await api.get(`pokemon?limit=1000`);
  const matchedPokemon = data.results
    .filter((p: any) => p.name.includes(cleanQuery))
    .slice(0, 5)
    .map((p: any) => {
      const id = p.url.split('/').filter(Boolean).pop();
      return { 
        nome: p.name, 
        type: 'pokemon',
        imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
      };
    });

  return [...matchedGames, ...matchedPokemon];
};