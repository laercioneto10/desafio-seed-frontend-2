'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FiltroBusca({ buscaInicial }: { buscaInicial: string }) {
  const [texto, setTexto] = useState(buscaInicial);
  const router = useRouter();

  const handleBusca = (e: React.FormEvent) => {
    e.preventDefault();
    // Atualiza a URL sem recarregar a tela (Navegação Client-Side)
    // Se a busca estiver vazia, removemos o parâmetro
    if (texto.trim() === '') {
      router.push(`/explorar`);
    } else {
      router.push(`/explorar?busca=${encodeURIComponent(texto)}&page=1`);
    }
  };

  return (
    <form onSubmit={handleBusca} className="mb-8 flex gap-2 max-w-lg mx-auto">
      <input 
        type="text" 
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Busque por um personagem..." 
        className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
      />
      <button 
        type="submit" 
        className="bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
      >
        Buscar
      </button>
    </form>
  );
}