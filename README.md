# PixelPerfect

Image Optimizer 100% client-side com React + Vite + TypeScript.

## Funcionalidades

- Upload por clique e drag-and-drop de multiplas imagens
- Compressao por qualidade (0-100)
- Redimensionamento por escala ou dimensoes
- Conversao de formato: JPG, PNG, WebP e AVIF (com fallback quando indisponivel)
- Comparacao visual antes/depois
- Processamento em lote com fila sequencial e progresso global
- Download individual e download em lote (sequencial, sem ZIP nesta versao)

## Regras tecnicas

- Processamento local via Canvas API (sem upload para servidor)
- Remocao de metadados ocorre naturalmente ao redesenhar no canvas
- Aviso para imagens grandes (>20MP), que podem ter maior latencia
- Estado global com Zustand
- UI baseada no design system oficial do boilerplate

## Limitacoes conhecidas

- GIF animado pode ser convertido como frame estatico
- AVIF depende de suporte do navegador (fallback para WebP/PNG)
- Download em lote desta versao nao gera ZIP (depende de aprovacao de nova lib)

## Scripts

- `npm run dev`: ambiente local
- `npm run lint`: lint do projeto
- `npm run test`: testes unitarios
- `npm run build`: build de producao
