"use client";
import { useState, useEffect } from "react";
import PokeTable from "./components/PokeTable"; 
import PokeDetail from "./components/PokeDetail";

export default function PokemonPage() {
  const [dataList, setDataList] = useState([]); // variable name change
  const [p, setP] = useState(1); // 'p' for page
  const [total, setTotal] = useState(0);
  const [isListLoading, setIsListLoading] = useState(false);
  const [currentPoke, setCurrentPoke] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [tab, setTab] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const getData = async () => {
      console.log("Fetching page: " + p);
      setIsListLoading(true);
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10&offset=${(p - 1) * 10}`);
        const result = await res.json();
        setDataList(result.results);
        setTotal(result.count);
      } catch (e) {
        setErr("Server problem aa gayi!");
      } finally {
        setIsListLoading(false);
      }
    };
    getData();
  }, [p]);

  const selectHandler = async (pokeName: string) => {
    setIsDetailLoading(true);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`);
      const info = await response.json();
      setCurrentPoke(info);
      setTab(info.types[0].type.name);
    } catch (e) {
      console.log("Detail fetch error");
    } finally {
      setIsDetailLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 border-b-2 border-slate-200 pb-5">
          <h1 className="text-3xl font-bold text-slate-700">Pokemon Explorer Beta</h1>
          <p className="text-sm text-gray-500">MERN Stack Assessment Task</p>
        </header>
        
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="w-full lg:w-[60%]">
            <PokeTable 
              pokemon={dataList} 
              page={p} 
              totalPages={Math.ceil(total / 10)} 
              loading={isListLoading}
              onPageChange={(val: any) => setP(val)}
              onSelect={selectHandler}
            />
          </div>
          <div className="w-full lg:w-[40%]">
            <PokeDetail 
              data={currentPoke} 
              loading={isDetailLoading} 
              activeTab={tab} 
              setActiveTab={setTab} 
            />
          </div>
        </div>
      </div>
      {err && <div className="p-4 bg-red-500 text-white fixed bottom-0 left-0 w-full text-center">{err}</div>}
    </div>
  );
}