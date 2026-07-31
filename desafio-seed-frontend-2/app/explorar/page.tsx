import FiltroBusca from "@/components/FiltroBusca";
import Card from "@/components/Card";
import Link from "next/link";

// Definição das propriedades recebidas pela URL
type Props = {
  searchParams: { page?: string; busca?: string };
};

export default async function ExplorarPage({ searchParams }: Props) {
  // Await searchParams é recomendado nas versões mais recentes do Next.js
  const params = await searchParams;
  const page = params?.page || "1";
  const busca = params?.busca || "";

  // Montagem da URL da API
  let urlApi = `https://rickandmortyapi.com/api/character/?page=${page}`;
  if (busca) urlApi += `&name=${busca}`;

  // Requisição Server-Side (sem cache forçado para refletir paginação)
  const res = await fetch(urlApi, { cache: "no-store" });
  const data = await res.json();

  const characters = data.results || [];
  const info = data.info || null;

  // Se não encontrar resultados (Erro amigável - requisito)
  if (data.error) {
    return (
      <div className="text-center mt-12">
        <FiltroBusca buscaInicial={busca} />
        <h2 className="text-2xl font-bold text-slate-800">Nenhum resultado encontrado.</h2>
        <p className="text-gray-500">Tente buscar por um nome diferente.</p>
      </div>
    );
  }

  // Lógica para montar os links de paginação
  const criarLinkPaginacao = (novaPagina: number) => {
    if (busca) return `/explorar?busca=${busca}&page=${novaPagina}`;
    return `/explorar?page=${novaPagina}`;
  };

  const paginaAtual = parseInt(page);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">Explorar Vitrine</h1>
      
      {/* Componente Client-Side para busca */}
      <FiltroBusca buscaInicial={busca} />

      {/* Grid de Dados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {characters.map((char: any) => (
          <Card key={char.id} character={char} />
        ))}
      </div>

      {/* Controles de Paginação Server-Side */}
      <div className="flex justify-center gap-4 items-center">
        {info.prev ? (
          <Link href={criarLinkPaginacao(paginaAtual - 1)} className="px-4 py-2 bg-slate-700 text-white rounded hover:bg-slate-300 font-medium">
            Anterior
          </Link>
        ) : (
          <span className="px-4 py-2 bg-gray-100 text-gray-400 rounded cursor-not-allowed">Anterior</span>
        )}

        <span className="font-semibold text-white-700">
          Página {paginaAtual} de {info.pages}
        </span>

        {info.next ? (
          <Link href={criarLinkPaginacao(paginaAtual + 1)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">
            Próximo
          </Link>
        ) : (
          <span className="px-4 py-2 bg-gray-100 text-gray-400 rounded cursor-not-allowed">Próximo</span>
        )}
      </div>
    </div>
  );
}