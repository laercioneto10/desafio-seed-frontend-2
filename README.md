# Desafio Front-End 2026.2 - Dashboard / Vitrine Interativa

Projeto desenvolvido em Next.js (App Router) simulando um cenário real de desenvolvimento na Seed. O projeto consome a **Rick and Morty API** para apresentar uma vitrine paginada e filtrável.

## 🚀 Como rodar o projeto localmente

1. Clone o repositório
2. Instale as dependências com `npm install`
3. Execute o servidor de desenvolvimento com `npm run dev`
4. Acesse `http://localhost:3000` no seu navegador.

## 🔗 API Utilizada
- **Nome:** Rick and Morty API
- **Link:** [https://rickandmortyapi.com](https://rickandmortyapi.com)

---

## 🧠 Perguntas de Reflexão Teórica

**1. Por que a busca inicial dos dados na rota `/explorar` foi feita em um Server Component em vez de um Client Component?**
Realizar a requisição inicial no Server Component melhora drasticamente o FCP (First Contentful Paint) e o SEO da aplicação, já que o HTML é entregue ao navegador já preenchido com os dados. Além disso, reduz a quantidade de JavaScript que o cliente precisa baixar, evita requests em cascata (waterfall) e cria uma barreira de segurança, pois permite esconder possíveis chaves de API ou headers sensíveis no servidor.

**2. Se precisarmos adicionar um botão de "Curtir / Favoritar" dentro de cada Card da vitrine, como você estruturaria esse componente mantendo a performance da aplicação?**
A listagem (`page.tsx`) e o layout do `Card.tsx` permaneceriam como Server Components para manter a performance de renderização. Eu isolaria apenas a lógica de favoritar em um micro-componente (ex: `<BotaoFavorito id={item.id} />`). Somente este arquivo receberia a diretiva `"use client"` e utilizaria hooks para manipular o estado e o `localStorage`. Dessa forma, mantemos a reatividade onde é necessária sem enviar JS desnecessário para o layout inteiro.

**3. Em sua implementação, como você usou o `useState` e `useEffect`? Como eles impactam as renderizações do sistema?**
O `useState` foi utilizado no componente isolado `FiltroBusca.tsx` para gerenciar a entrada de texto do usuário (o input) de forma controlada. Não utilizei o `useEffect` para fazer o fetch, pois o padrão moderno do App Router recomenda fazer isso via Server Components ou usando a alteração de rota (`useRouter`) para disparar uma nova requisição no servidor. Cada mudança de estado no `useState` desencadeia uma re-renderização apenas daquele componente cliente específico e de seus filhos.

**4. Quais métodos HTTP foram utilizados e por que o projeto utiliza principalmente o método GET?**
Foi utilizado exclusivamente o método `GET`. Como o objetivo do desafio é construir uma vitrine (listagem e busca), o papel da aplicação é apenas ler e consumir recursos de uma API pública. Métodos como `POST`, `PUT` ou `DELETE` seriam necessários caso a aplicação precisasse criar, atualizar ou remover dados na base original.

**5. Foram usadas variáveis centralizadas no código? Como você implementou isso?**
O padrão da arquitetura centralizou os parâmetros de roteamento (estado da busca e da página) diretamente na URL (`searchParams`). Para projetos maiores, a URL base da API (`https://rickandmortyapi.com/api/character`) idealmente seria isolada em um arquivo de variáveis de ambiente (`.env.local` como `NEXT_PUBLIC_API_URL`) para facilitar a mudança de ambientes de desenvolvimento e produção.

**6. Como a aplicação se adapta a telas de celular, tablet e desktop? Quais mecanismos você utilizou para isso?**
A responsividade foi tratada de forma fluida (Mobile First) utilizando o sistema de grids e breakpoints do Tailwind CSS. Na listagem de Cards, utilizei classes como `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`, garantindo que o layout se expanda de 1 coluna em celulares para até 4 colunas em monitores grandes automaticamente.

**7. O filtro é aplicado apenas aos itens da página atual ou a todos os itens disponíveis na API?**
Como a requisição inclui o texto buscado diretamente na URL da API (ex: `&name=mario`), o filtro ocorre no banco de dados do próprio servidor da API. Portanto, o filtro é aplicado a **todos os itens disponíveis na API**, retornando uma nova paginação total baseada exclusivamente naqueles resultados. Se a filtragem ocorresse via `.filter()` no JavaScript após receber os dados, ela se limitaria apenas à página atual.
