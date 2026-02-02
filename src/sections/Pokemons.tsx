import { getPokemons, getPokemonsByRegion, getFullPokemonDetails } from "../services/pokemonService"
import { useEffect, useState, useRef} from "react";
import { type PokemonData } from "../types/pokemon";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Power, PowerOff } from "lucide-react";
import { PokemonCard } from "../components/PokemonCard";

export const Pokemons=() => {

    const regions = [
    { id: 0, name: "Todos" },{ id: 1, name: "Kanto" }, { id: 2, name: "Johto" },    { id: 3, name: "Hoenn" },    { id: 4, name: "Sinnoh" },  
    { id: 5, name: "Unova" },{ id: 6, name: "Kalos" },{ id: 7, name: "Alola" },    { id: 8, name: "Galar" },    { id: 9, name: "Paldea" },  
    ];

    const [pokemons, setPokemons] = useState<PokemonData[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentRegion, setCurrentRegion] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [offset, setOffset] = useState(0);
    const [isAnimated, setIsAnimated] = useState(true);
    const observerTarget = useRef(null);
    const [selectedPokemon, setSelectedPokemon] = useState<any | null>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);
    const closePopup = () => setSelectedPokemon(null);

    //clique no card
    const handleCardClick = async (pokemon: any) => {
    setLoadingDetails(true);
    try {
        const details = await getFullPokemonDetails(pokemon.nome);
        setSelectedPokemon(details);
    } catch (err) {
        console.error("Erro ao carregar detalhes", err);
    } finally {
        setLoadingDetails(false);
    }
    };

    const nextRegion = () => {
  setCurrentRegion((prev) => (prev + 1) % regions.length);
    };
    const prevRegion = () => {
  setCurrentRegion((prev) => (prev - 1 + regions.length) % regions.length);
    };

    //carrega os pokemon
    const loadMorePokemons = async () => {
        if (loading || !hasMore || currentRegion !== 0) return;
        setLoading(true);
        try {
        const limit = 50;
        const newPokemons = await getPokemons(limit, offset, isAnimated);
        if (newPokemons.length === 0) {
            setHasMore(false);
        } else {
            setPokemons((prev) => {
                const existingIds = new Set(prev.map(p => p.numero));
                const filtered = newPokemons.filter(p => !existingIds.has(p.numero));
                return [...prev, ...filtered];
            });
            setOffset((prev) => prev + limit);
        }
        } catch (error) {
        console.error(error);
        } finally {
        setLoading(false);
        }
    };

    //trocar de região
    useEffect(() => {
        const reload = async () => {
            setLoading(true);
            setPokemons([]); 
            setOffset(0);    
            
            if (currentRegion === 0) {
                setHasMore(true);
                const firstLoad = await getPokemons(50, 0, isAnimated);
                setPokemons(firstLoad);
                setOffset(50);
            } else {
                setHasMore(false); 
                const data = await getPokemonsByRegion(currentRegion, isAnimated);
                setPokemons(data);
            }
            setLoading(false);
        };
        reload();
    }, [currentRegion, isAnimated]); 

    //carrega mais pokemon no fim da lista
    useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && currentRegion === 0 && hasMore) {
          loadMorePokemons();
        }
      },
      { threshold: 0.1 }
    );
    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [offset, currentRegion, hasMore, loading]);

    return <section className="relative flex overflow-hidden">
        <div className="container mx-auto px-6 pb-10 relative z-10">

            {/* Menu de Filtros */}
            <div className="flex items-center justify-center animate-fade-in gap-5">
                <div className=" flex bg-primary rounded-full p-3">
                    <button onClick={prevRegion} className="p-2 rounded-full bg-border/30 border border-primary/30 hover:bg-border/60 hover:scale-110 transition-all text-primary">
                        <ChevronLeft className="text-black" size={24} />
                    </button>

                    <div className="relative min-w-[150px] flex justify-center items-center">

                        <span className="text-xl font-bold uppercase tracking-widest text-text z-10 animate-reveal-side" 
                            key={currentRegion}
                            style={{ "--delay": "0.1s" } as any}>
                        {regions.find(r => r.id === currentRegion)?.name}
                        </span>
                    </div>

                    <button onClick={nextRegion} className="p-2 rounded-full bg-border/30 border border-primary/30 hover:bg-border/60 hover:scale-110 transition-all text-primary">
                        <ChevronRight className="text-black" size={24} />
                    </button>
                </div>

                <button 
                    onClick={() => setIsAnimated(!isAnimated)}
                    className={`flex items-center gap-2 p-4 rounded-full transition-all border-2 ${
                    isAnimated 
                    ? "bg-primary border-transparent text-black font-bold" 
                    : "bg-border/20 border-border text-black/40"
                    }`}
                >
                    {isAnimated ? <Power size={25} /> : <PowerOff size={25} />}
                    <span className="text-sm uppercase tracking-tighter">
                     Gifs
                    </span>
                </button>

            </div>

            <div className="overflow-hidden grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6 items-center justify-center text-center  p-4 rounded-2xl">
                    
            {/* Card*/}
                    {pokemons.map((pokemon, index) => (
                    <div key={`${currentRegion}-${pokemon.numero}-${index}`} 
                    className="animate-reveal flex flex-col items-center justify-center bg-primary rounded-2xl border border-border/30  transition-all duration-300 hover:scale-105 hover:-translate-y-1 shadow-md hover:border-border"
                    onClick={() => handleCardClick(pokemon)} style={{ "--delay": `${(index % 20) * 0.05}s` } as React.CSSProperties}
                    >

                        <div className=" rounded-xl p-6 py-10 mb-4 ">
                            <img 
                                className={`w-64 h-32 object-contain scale-110 ${isAnimated ? 'pixelated' : ''}`}
                                src={pokemon.imagem}
                            />
                        </div>

                        <div className="flex justify-between w-full p-3">
                            <p className="text-sm font-bold capitalize  "> <span className="text-black/50 font-light">#{pokemon.numero}</span> {pokemon.nome}</p>
                            <p className="text-sm text-muted ">{pokemon.tipo}</p>
                        </div>

                    </div>
                    ))}
            </div>

            {/* mensagem de busca e acabou*/}
            <div ref={observerTarget} className="h-40 flex flex-col justify-center items-center gap-2">
            {loading && (
                <p className="animate-bounce text-text font-medium"> Buscando Pokémons...</p>
            )}
            {!loading && !hasMore && pokemons.length > 0 && (
                <div className="flex items-center gap-2">
                <p className="text-text opacity-70 font-semibold">
                    Você chegou ao fim da {currentRegion === 0 ? "Pokédex" : `região ${regions.find(r => r.id === currentRegion)?.name}`}!
                </p>
                </div>
            )}
            </div>
        </div>
        <PokemonCard
        pokemon={selectedPokemon} 
        onClose={closePopup} 
        isAnimated={isAnimated} 
        />
    </section>
}