import { useEffect, useState } from "react";
import { getPokemonGames, type GameData } from "../services/pokemonService";
import { GameCard } from "../components/GameCard";

export const Games = () => {
  const [games, setGames] = useState<GameData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState<GameData | null>(null);
  const closePopup = () => setSelectedGame(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        const data = await getPokemonGames();
        setGames(data);
      } catch (error) {
        console.error("Erro ao carregar jogos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <section className="relative min-h-screen  pb-10">
      <div className="container mx-auto px-6 relative z-10">

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="animate-bounce font-medium text-primary">Buscando titulos...</p>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {games.map((game, index) => (
                <div
                key={game.nome}
                onClick={() => setSelectedGame(game)} 
                className="animate-reveal flex flex-col bg-primary rounded-2xl border border-border/30 overflow-hidden transition-all hover:scale-105 shadow-md hover:border-border cursor-default"
                style={{ "--delay": `${(index % 10) * 0.1}s` } as React.CSSProperties}
                >
                <div className="aspect-[3/4] overflow-hidden bg-border/10">
                <img
                    src={game.imagem}
                    alt={game.nome}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110"
                />
                </div>

                <div className="p-5 flex justify-between  gap-3">
                  <h3 className="text-md font-bold capitalize text-text leading-tight">
                    Pokémon {game.nome}
                  </h3>
                  <div className="flex items-center mt-auto">
                    <span className="text-xs text-muted-foreground font-medium">
                      {game.plataforma}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <GameCard game={selectedGame} onClose={closePopup} />
    </section>
  );
};