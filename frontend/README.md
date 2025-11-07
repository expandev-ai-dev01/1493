# Catálogo de Bolos

Um catálogo digital para confeitaria com lista de produtos, filtros, detalhes dos bolos e funcionalidade de carrinho de compras.

## Tecnologias

- React 19.2.0
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router 7.9.3
- Zustand 5.0.8
- TanStack Query 5.90.2

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── App.tsx            # Componente raiz
│   ├── providers.tsx      # Provedores globais
│   └── router.tsx         # Configuração de rotas
├── assets/                # Recursos estáticos
│   └── styles/           # Estilos globais
├── core/                  # Componentes e utilitários compartilhados
│   ├── components/       # Componentes genéricos
│   └── lib/              # Bibliotecas e utilitários
├── domain/               # Domínios de negócio
│   └── cart/            # Domínio do carrinho
└── pages/                # Páginas da aplicação
    ├── layouts/         # Layouts compartilhados
    ├── Home/           # Página inicial
    ├── ProductDetail/  # Detalhes do produto
    ├── Cart/           # Carrinho de compras
    └── NotFound/       # Página 404
```

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Funcionalidades

- ✅ Estrutura base configurada
- ✅ Roteamento com React Router
- ✅ Gerenciamento de estado com Zustand
- ✅ Carrinho de compras persistente
- ⏳ Catálogo de produtos (em desenvolvimento)
- ⏳ Filtros de produtos (em desenvolvimento)
- ⏳ Detalhes do produto (em desenvolvimento)
- ⏳ Sistema de avaliações (em desenvolvimento)

## Próximos Passos

1. Implementar dados mockados dos produtos
2. Criar componentes do catálogo
3. Implementar sistema de filtros
4. Desenvolver página de detalhes
5. Adicionar sistema de avaliações
6. Finalizar funcionalidades do carrinho