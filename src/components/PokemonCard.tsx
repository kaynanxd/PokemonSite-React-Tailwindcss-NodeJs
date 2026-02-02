import { X, TrendingUp } from "lucide-react";
import React, { Fragment } from 'react';

export const PokemonCard = ({ pokemon, onClose, isAnimated }: any) => {
  if (!pokemon || !pokemon.stats) return null;

  const gif = pokemon.sprites.versions?.['generation-v']?.['black-white']?.animated?.front_default;
  const staticImg = pokemon.sprites.other['official-artwork'].front_default;
  const displayImage = (isAnimated && gif) ? gif : staticImg;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl rounded-3xl p-8 md:p-12 shadow-2xl animate-reveal text-black my-auto">
        
        <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-black/5 hover:bg-black/10 transition-all">
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2 gap-12 mt-4">
          
          {/*coluna 1*/}
          <div className="flex flex-col">
            <span className="text-black/30 font-black text-2xl">#{pokemon.id.toString().padStart(3, '0')}</span>
            <h2 className="text-5xl font-black capitalize leading-none mb-6">{pokemon.name}</h2>
            
            <div className="flex justify-center items-center h-64 w-full rounded-3xl mb-6">
               <img 
                 src={displayImage} 
                 className={`w-48 h-48 object-contain transition-all ${isAnimated ? 'pixelated scale-125' : 'scale-110'}`}
                 alt={pokemon.name}
               />
            </div>


            {/*Tipo*/}
            <div>
              <p className=" flex  text-sm font-black text-black/60 uppercase tracking-widest mb-2">Tipo</p>
              <div className="flex flex-wrap gap-2">
                {pokemon.types.map((tipo: any) => (
                  <span key={tipo.type.name} className=" px-3 py-1 bg-black/10 text-black border border-border rounded-lg text-xs font-bold capitalize">
                    {tipo.type.name}
                  </span>
                ))}
              </div>
            </div>

            {/*Fraquezas*/}
            <div>
              <p className="text-sm  flex  font-black text-black/60 uppercase tracking-widest mb-2 mt-6">Fraquezas</p>
              <div className="flex  flex-wrap gap-2">
                {pokemon.fraquezas.map((fraqueza: string) => (
                  <span key={fraqueza} className="px-3 py-1 bg-black/10 text-black border border-border rounded-lg text-xs font-bold capitalize">
                    {fraqueza}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* coluna 2*/}
          <div className="space-y-6">

            {/* Peso e Altura*/}
            <div className="flex gap-10 mt-2 flex justify-between mx-10">
               <div>
                  <p className="text-[10px] text-black/40 uppercase font-black tracking-widest mb-1">Altura</p>
                  <p className="font-bold text-2xl">{pokemon.altura}m</p>
               </div>
               <div>
                  <p className="text-[10px] text-black/40 uppercase font-black tracking-widest mb-1">Peso</p>
                  <p className="font-bold text-2xl">{pokemon.peso}kg</p>
               </div>
            </div>

            {/* Stats */}
            <div className="space-y-3 pt-2">
              <p className="flex justify-center items-center gap-2 text-sm font-black text-black/60 uppercase tracking-widest"> Stats Base</p>
              {pokemon.stats.map((s: any) => (
                <div key={s.name} className="w-full">
                  <div className="flex justify-between text-[10px] font-bold uppercase mb-1">
                    <span className="text-black/50">{s.name}</span>
                    <span>{s.value}</span>
                  </div>
                  <div className="h-1.5 bg-black/5 rounded-full overflow-hidden">
                    <div className="h-full bg-black transition-all duration-1000" style={{ width: `${(s.value / 255) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/*Evolucoes*/}
            <div className="pt-2">
              <p className="text-sm justify-center flex font-black text-black/60 uppercase tracking-widest mb-4">Evoluções</p>
              <div className="flex items-center justify-around ">
                {pokemon.evolucoes.map((evo: any, idx: number) => (
                  <Fragment key={evo.nome}>
                    <div className="flex flex-col items-center">
                      <img src={evo.imagem} className="w-24 h-24 object-contain" alt={evo.nome} />
                      <span className="text-sm font-black capitalize mt-1 text-black/60">{evo.nome}</span>
                    </div>
                    {idx < pokemon.evolucoes.length - 1 && <span className="text-black font-bold">→</span>}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={onClose} 
          className="w-full mt-10 py-4 bg-black/100 text-white font-black rounded-2xl hover:bg-black/80 hover:scale-105 transition-all uppercase tracking-[0.2em] text-sm"
        >
          Voltar para a lista
        </button>
      </div>
    </div>
  );
};