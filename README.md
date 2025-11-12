# 🎮 Ianocontrole - Pokédex Interativa

Um aplicativo moderno e interativo para explorar, capturar e gerenciar seus Pokémons favoritos! Construído com tecnologias de ponta para oferecer a melhor experiência ao usuário.

![Pokemon App](./public/pokemon-app-preview.png)

## ✨ Características

- 🔍 **Busca e Filtro Avançado**: Procure Pokémons por nome e filtre por tipo
- 💾 **Sistema de Captura**: Capture e libere Pokémons com pokébolas interativas
- 🖼️ **Upload de Imagens**: Adicione suas próprias imagens dos Pokémons capturados
- 📊 **Detalhes Completos**: Visualize estatísticas, habilidades e informações detalhadas
- 🎨 **Design Responsivo**: Interface otimizada para desktop, tablet e mobile
- 🚀 **Integração com API Pokémon**: Dados em tempo real da PokéAPI

## 🛠️ Tecnologias Utilizadas

### Frontend
- **[Next.js](https://nextjs.org)** 14+ - Framework React moderno com SSR/SSG
- **[React](https://react.dev)** 18+ - Biblioteca para construção de UI
- **[TypeScript](https://www.typescriptlang.org)** - Tipagem estática para maior segurança
- **[Tailwind CSS](https://tailwindcss.com)** - Framework CSS utilitário para styling
- **[Heroicons](https://heroicons.com)** - Ícones SVG de alta qualidade

### API & Backend
- **[PokéAPI](https://pokeapi.co)** - API pública de dados de Pokémon
- **Node.js** - Runtime JavaScript

### Ferramentas de Desenvolvimento
- **[ESLint](https://eslint.org)** - Linter para JavaScript/TypeScript
- **[PostCSS](https://postcss.org)** - Transformador de CSS
- **npm** - Gerenciador de pacotes

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 16 ou superior) - [Download](https://nodejs.org)
- **npm** ou **yarn** - Incluído com Node.js

## 🚀 Como Executar o Projeto

### Passo 1: Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/ianocontrole.git
cd ianocontrole
```

### Passo 2: Instalar Dependências

```bash
npm install
```

Ou, se preferir usar yarn:

```bash
yarn install
```

### Passo 3: Executar o Servidor de Desenvolvimento

```bash
npm run dev
```

Ou com yarn:

```bash
yarn dev
```

### Passo 4: Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

A aplicação será carregada automaticamente e qualquer modificação no código será refletida em tempo real! 🔄

## 📦 Scripts Disponíveis

```bash
# Inicia o servidor de desenvolvimento
npm run dev

# Cria uma build otimizada para produção
npm run build

# Inicia a aplicação em modo produção
npm start

# Executa o ESLint para verificar qualidade do código
npm run lint
```

## 📂 Estrutura do Projeto

```
src/
├── app/                    # Páginas da aplicação
│   ├── page.tsx           # Página principal
│   ├── layout.tsx         # Layout raiz
│   └── globals.css        # Estilos globais
├── components/            # Componentes React
│   ├── pokemon/           # Componentes de Pokémon
│   │   ├── PokemonCard.tsx
│   │   ├── PokemonDetail.tsx
│   │   ├── PokemonList.tsx
│   │   ├── TypeFilter.tsx
│   │   └── ImageUploader.tsx
│   └── ui/                # Componentes de UI
│       └── SearchBar.tsx
├── services/              # Serviços e integrações
│   ├── api.ts            # Configurações da API
│   └── pokemon.ts        # Lógica de Pokémon
├── types/                 # Tipagem TypeScript
│   └── pokemon.ts        # Interfaces de Pokémon
└── utils/                 # Funções utilitárias
    ├── filterPokemon.ts
    └── typeColors.ts
```

## 🎯 Como Usar

1. **Pesquisar Pokémons**: Use a barra de busca para encontrar Pokémons por nome
2. **Filtrar por Tipo**: Clique no filtro de tipos para visualizar Pokémons específicos
3. **Capturar**: Clique na pokébola aberta ou no botão "Capture Pokemon" para capturar
4. **Visualizar Detalhes**: Clique em um Pokémon para ver suas estatísticas e habilidades
5. **Liberar**: Clique na pokébola fechada ou no botão "Release Pokemon" para liberar
6. **Adicionar Imagem**: Pokémons capturados permitem upload de imagens personalizadas

## 🌐 API Utilizada

O projeto utiliza a [PokéAPI](https://pokeapi.co), uma API pública e gratuita que fornece dados completos sobre Pokémons, incluindo:

- Informações básicas (nome, ID, altura, peso)
- Tipos e habilidades
- Estatísticas de combate
- Evoluções
- Artigos e descrições

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido como projeto de aprendizado para dominar tecnologias modernas de desenvolvimento web.

## 📞 Suporte

Se tiver dúvidas ou encontrar problemas, abra uma [issue](https://github.com/seu-usuario/ianocontrole/issues) no GitHub.

---

**Divirta-se capturando todos os Pokémons!** ⚡✨
