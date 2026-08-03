import FiltroBusca from "@/components/FiltroBusca";
import Card from "@/components/Card";
import Link from "next/link";

type Props = {
  searchParams: Promise<{ page?: string; busca?: string }>;
};

export default async function ExplorarPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = params?.page || "1";
  const busca = params?.busca || "";

  const paginaAtual = Math.max(1, parseInt(page) || 1);

  let urlApi = `https://rickandmortyapi.com/api/character?page=${paginaAtual}`;
  if (busca) urlApi += `&name=${encodeURIComponent(busca)}`;

  let data: any = null;

  try {
    const res = await fetch(urlApi, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      next: { revalidate: 60 }, 
    });

    data = await res.json().catch(() => null);

    if (!data && res.status >= 500) {
      throw new Error(`Erro na API: Status ${res.status}`);
    }
  } catch (error) {
    console.error("Erro ao conectar na API:", error);
    return (
      <div className="text-center mt-12">
        <FiltroBusca buscaInicial={busca} />
        <h2 className="text-2xl font-bold text-red-400 mt-6">Erro ao carregar dados.</h2>
        <p className="text-slate-400">Ocorreu um problema ao se conectar com o servidor da API.</p>
      </div>
    );
  }

  if (data?.error) {
    return (
      <div className="text-center mt-12">
        <FiltroBusca buscaInicial={busca} />
        <h2 className="text-2xl font-bold text-slate-200 mt-6">Nenhum resultado encontrado.</h2>
        <p className="text-slate-400">Tente buscar por um nome diferente ou volte para as páginas anteriores.</p>
      </div>
    );
  }

  const characters = data?.results || [];
  const info = data?.info || null;

  const criarLinkPaginacao = (novaPagina: number) => {
    if (busca) return `/explorar?busca=${encodeURIComponent(busca)}&page=${novaPagina}`;
    return `/explorar?page=${novaPagina}`;
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">Explorar Vitrine</h1>
      
      <FiltroBusca buscaInicial={busca} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {characters.map((char: any) => (
          <Card key={char.id} character={char} />
        ))}
      </div>

      {info && (
        <div className="flex justify-center gap-4 items-center">
          {info.prev ? (
            <Link
              href={criarLinkPaginacao(paginaAtual - 1)}
              className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 font-medium transition"
            >
              Anterior
            </Link>
          ) : (
            <span className="px-6 py-2 bg-slate-800/50 text-slate-500 rounded-lg cursor-not-allowed font-medium">
              Anterior
            </span>
          )}

          <span className="font-semibold text-slate-300">
            Página {paginaAtual} de {info.pages}
          </span>

          {info.next ? (
            <Link
              href={criarLinkPaginacao(paginaAtual + 1)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 font-medium transition"
            >
              Próximo
            </Link>
          ) : (
            <span className="px-6 py-2 bg-slate-800/50 text-slate-500 rounded-lg cursor-not-allowed font-medium">
              Próximo
            </span>
          )}
        </div>
      )}
    </div>
  );
}