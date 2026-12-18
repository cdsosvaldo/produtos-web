# produtos-web — Atividade H (Reposição: Thinking in React)

Implementação completa do exemplo oficial [**Thinking in React**](https://react.dev/learn/thinking-in-react) com **Vite + React + TypeScript (strict) + CSS Modules**, pronta para deploy na **Vercel** ou **Netlify**.

## Hierarquia de Componentes

```text
App
 └── FilterableProductTable        (estado mínimo: filterText, inStockOnly)
      ├── SearchBar                (inputs controlados + fluxo inverso via callbacks)
      └── ProductTable             (deriva filtragem e agrupamento por categoria)
           ├── ProductCategoryRow
           └── ProductRow
```

## Como executar localmente

```bash
npm install
npm run check   # tsc -b --noEmit
npm run dev     # http://localhost:5173
npm run build   # gera dist/ para Vercel / Netlify
```

## Deploy na Vercel ou Netlify

1. Suba a pasta `produtos-web` para um repositório no GitHub.
2. Importe o repositório na **Vercel** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`) ou **Netlify**.
3. *(Opcional — Quer ir além)* Caso suba também `../produtos-api` com Docker na **Render**, configure a variável de ambiente `VITE_API_URL=https://sua-api.onrender.com` na Vercel/Netlify.
