"use client";
import React from "react";

interface PokeDetailProps {
  data: any;
  loading: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function PokeDetail({ data, loading, activeTab, setActiveTab }: PokeDetailProps) {
  if (loading) return (
    <div className="bg-white rounded-[2rem] p-8 min-h-[500px] flex flex-col items-center justify-center space-y-6 shadow-2xl shadow-blue-100 border border-slate-100">
      <div className="w-12 h-12 border-[5px] border-blue-50 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Analyzing Database...</p>
    </div>
  );

  if (!data) return (
    <div className="bg-white rounded-[2rem] p-12 min-h-[500px] flex flex-col items-center justify-center text-center shadow-2xl shadow-slate-100 border border-slate-50">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-8 text-4xl shadow-inner animate-bounce">⚡</div>
      <h3 className="text-2xl font-black text-slate-800 mb-2">Identify Pokémon</h3>
      <p className="text-slate-400 max-w-[200px] text-sm leading-relaxed">Select a candidate from the directory to view core metrics.</p>
    </div>
  );

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl shadow-blue-100/50 border border-slate-100 p-8 min-h-[500px] sticky top-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="mb-10">
        <span className="text-slate-100 font-black text-8xl block absolute -top-4 -left-2 select-none z-0">#{data.id}</span>
        <h2 className="text-5xl font-black capitalize text-slate-800 relative z-10 tracking-tighter">{data.name}</h2>
      </div>

      {/* Modern Tab System */}
      <div className="flex gap-2 mb-10 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
        {data.types.map((t: any) => (
          <button 
            key={t.type.name} 
            onClick={() => setActiveTab(t.type.name)} 
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300
              ${activeTab === t.type.name 
                ? "bg-white text-blue-600 shadow-md scale-100 translate-y-[-1px]" 
                : "text-slate-400 hover:text-slate-600"}`}
          >
            {t.type.name}
          </button>
        ))}
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-1 gap-6">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-200 transition-transform hover:scale-[1.02]">
           <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest mb-2">Primary Focus</p>
           <p className="text-3xl font-black capitalize">{activeTab} Attribute</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 text-center group hover:bg-white hover:shadow-lg transition-all">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Indices</p>
            <p className="text-4xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{data.game_indices.length}</p>
          </div>
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 text-center group hover:bg-white hover:shadow-lg transition-all">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Move Set</p>
            <p className="text-4xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{data.moves.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}