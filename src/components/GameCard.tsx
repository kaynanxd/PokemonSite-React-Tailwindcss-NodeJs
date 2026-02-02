import { X, Calendar, Monitor, Star, Gamepad2, Info } from "lucide-react";

interface GameData {
  id_pokeapi: string;
  nome: string;
  plataforma: string;
  imagem: string;
  ano: number | string;
  descricao: string;
  genero: string;
  nota: number | null;
  screenshot: string | null;
  geracao?: string; 
}

export const GameCard = ({ game, onClose }: { game: GameData | null, onClose: () => void }) => {
  if (!game) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md animate-fade-in" onClick={onClose} />

      <div className="relative bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-reveal text-black flex flex-col max-h-[90vh]">
        
        {/* banner com screenshot*/}
        <div className="relative h-64 shrink-0 bg-zinc-900">
          {game.screenshot ? (
            <img 
              src={game.screenshot} 
              className="w-full h-full object-cover opacity-70" 
              alt="Gameplay" 
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
               <Gamepad2 size={48} className="text-white/20" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md transition-all text-white border border-white/30 z-10"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-8 pb-10 md:px-12 md:pb-12 -mt-20 relative overflow-y-auto custom-scrollbar">
          <div className="grid md:grid-cols-[250px_1fr] gap-8">
            
            {/*coluna 1*/}
            <div className="flex flex-col gap-4">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-zinc-100">
                <img src={game.imagem} className="w-full h-full object-cover" alt={game.nome} />
              </div>
              
              {game.nota ? (
                <div className="flex items-center justify-center gap-2 bg-yellow-400 py-3 rounded-xl font-black text-xl shadow-lg border-2 border-yellow-500">
                  <Star size={20} fill="currentColor" />
                  {game.nota}/100
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 bg-zinc-100 py-3 rounded-xl font-bold text-zinc-400 text-sm border-2 border-dashed border-zinc-200">
                  Sem Avaliação
                </div>
              )}
            </div>

            {/*coluna 2*/}
            <div className="flex flex-col pt-20 md:pt-24">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-black text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter">
                  {game.genero}
                </span>
                {game.geracao && (
                  <span className="text-black/40 font-black text-[10px] uppercase tracking-widest">
                    {game.geracao}
                  </span>
                )}
              </div>
              
              <h2 className="text-4xl font-black leading-none mb-6 tracking-tight">
                {game.nome}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8 border-y border-zinc-100 py-6">
                <div className="space-y-1">
                  <p className="flex items-center gap-2 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                    <Monitor size={12} /> Plataforma
                  </p>
                  <p className="font-bold text-sm md:text-base leading-tight">{game.plataforma}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-2 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                    <Calendar size={12} /> Lançamento
                  </p>
                  <p className="font-bold text-base">{game.ano}</p>
                </div>
              </div>

              {/*Descrição*/}
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                  <Info size={12} /> Resumo do Título
                </p>
                <p className="text-sm leading-relaxed text-zinc-600 font-medium whitespace-pre-line">
                  {game.descricao}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-100 bg-zinc-50/50 flex justify-center">
           <button 
             onClick={onClose}
             className="px-10 py-3 bg-black text-white font-black rounded-xl hover:scale-105 transition-all uppercase tracking-widest text-xs"
           >
             Voltar ao catálogo
           </button>
        </div>
      </div>
    </div>
  );
};