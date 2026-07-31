import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-5xl font-extrabold mb-6 text-slate-900">
        Bem-vindo à Vitrine Interativa
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Este projeto consome a Rick and Morty API utilizando as melhores práticas do 
        Next.js App Router. Aqui exploramos a divisão entre Server Components para uma 
        busca de dados performática e Client Components para interatividade fluida.
      </p>
      <Link 
        href="/explorar" 
        className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
      >
        Acessar a Vitrine Completa
      </Link>
    </div>
  );
}