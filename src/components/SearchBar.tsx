import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, SearchX } from 'lucide-react';
import { getFullPokemonDetails, searchMulti } from '../services/pokemonService';
import { PokemonCard } from './PokemonCard';
import { GameCard } from './GameCard';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<{ data: any, type: 'pokemon' | 'game' | null }>({ data: null, type: null });
  const wrapperRef = useRef<HTMLDivElement>(null);

  // pra fechar o popup
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Busca
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length < 2) return (setSuggestions([]), setIsOpen(false));
      
      setIsLoading(true);
      setIsOpen(true);
      try {
        const results = await searchMulti(query);
        setSuggestions(results);
      } catch (e) { console.error(e); } 
      finally { setIsLoading(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);
  
  //clique no card
  const handleSelect = async (item: any) => {
    setIsOpen(false);
    setQuery('');
    if (item.type === 'game') {
      setSelected({ data: item, type: 'game' });
    } else {
      setIsLoading(true);
      const details = await getFullPokemonDetails(item.nome);
      setSelected({ data: details, type: 'pokemon' });
      setIsLoading(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar Pokémon ou Jogo..." className="w-full p-2 pl-10 bg-border/20 rounded-3xl border border-border/40 outline-none focus:border-border/80 text-sm"
        />
        <Search className="absolute left-3 text-muted" size={18} />
        {isLoading && <Loader2 className="absolute right-3 animate-spin text-muted" size={18} />}
      </div>

      {isOpen && query.length >= 2 && !isLoading && (
        <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-[150%] max-w-[500px] bg-white rounded-[2rem] shadow-2xl border border-border/10 overflow-hidden z-[110] animate-fade-in">
          {suggestions.length > 0 ? (
            <div className="p-2 flex flex-col gap-1">
              {suggestions.map((item, idx) => (
                <div key={idx} onClick={() => handleSelect(item)} className="flex items-center gap-4 p-3 hover:bg-zinc-50 cursor-pointer rounded-2xl transition-all group">
                  <div className="w-14 h-14 bg-zinc-100 rounded-xl flex items-center justify-center shrink-0">
                    <img src={item.imagem} className="object-contain w-full h-full p-1" alt="" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold capitalize text-black">{item.nome}</p>
                    <p className="text-[9px] uppercase text-zinc-400 font-black tracking-widest mt-0.5">
                      {item.type === 'game' ? 'GAME' : 'Pokémon'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 flex flex-col items-center justify-center text-center gap-2">
              <SearchX size={32} className="text-zinc-200" />
              <p className="text-xs font-bold text-black uppercase tracking-tighter">Nenhum resultado</p>
            </div>
          )}
        </div>
      )}

      {selected.data && (
        selected.type === 'pokemon' 
          ? <PokemonCard pokemon={selected.data} onClose={() => setSelected({ data: null, type: null })} isAnimated={true} />
          : <GameCard game={selected.data} onClose={() => setSelected({ data: null, type: null })} />
      )}
    </div>
  );
};