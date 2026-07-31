import Image from "next/image";

type Character = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
};

export default function Card({ character }: { character: Character }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="relative w-full h-64">
        {/* Usamos a tag padrão de imagem para facilitar no desafio sem configurar domínios no next.config */}
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-900 truncate">{character.name}</h2>
        <p className="text-gray-600 text-sm">{character.species}</p>
        <div className="mt-4 flex items-center">
          <span className={`w-3 h-3 rounded-full mr-2 ${character.status === 'Alive' ? 'bg-green-500' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-400'}`}></span>
            <span className="text-sm text-gray-700">{character.status}</span>        
        </div>
      </div>
    </div>
  );
}