"use client";
import React from "react";

export default function PokeTable({ pokemon, page, totalPages, loading, onPageChange, onSelect }: any) {
  // limit fix kar di hai 10 pe
  const limit = 10;

  return (
    <div className="bg-white rounded-[20px] shadow-lg border-2 border-slate-200 overflow-hidden">
      <div className="p-4 bg-gray-100 border-b">
        <h2 className="text-lg font-bold">Saare Pokemons Ki List</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr className="text-left text-gray-500 text-xs">
              <th className="p-4">S.No</th>
              <th className="p-4">Pokemon Name</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr className="p-10 text-center"><td colSpan={2}>Loading ho raha hai ruk jao...</td></tr>
            ) : (
              pokemon.map((item: any, idx: number) => {
                // Calculation yahan kar di taaki human-like lage
                const realIndex = (page - 1) * limit + idx + 1;
                return (
                  <tr 
                    key={item.name} 
                    onClick={() => {
                      console.log("User ne select kiya: " + item.name);
                      onSelect(item.name);
                    }}
                    className="border-b hover:bg-yellow-50 cursor-pointer"
                  >
                    <td className="p-4 font-mono text-blue-500">#{realIndex}</td>
                    <td className="p-4 capitalize font-medium">{item.name}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 flex justify-between items-center bg-gray-50">
        <button 
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="bg-white border px-4 py-1 rounded shadow hover:bg-gray-100 disabled:opacity-50"
        >
          Piche
        </button>
        <p className="text-sm">Page {page} of {totalPages}</p>
        <button 
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="bg-white border px-4 py-1 rounded shadow hover:bg-gray-100 disabled:opacity-50"
        >
          Aage
        </button>
      </div>
    </div>
  );
}