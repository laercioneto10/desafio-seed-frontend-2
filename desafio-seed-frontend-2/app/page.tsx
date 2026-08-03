import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-5xl font-extrabold mb-6 text-slate-900">
        Bem-vindo à Vitrine Interativa Rick and Morty
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Este projeto consome a API do Rick and Morty. Utilize-a para navegar por centenas de personagens, pesquisar em tempo real e conferir detalhes de cada habitante em uma interface rápida, moderna e responsiva.      </p>
      <Link 
        href="/explorar" 
        className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
      >
        Acessar a Vitrine Completa
      </Link>
    </div>
  );
}