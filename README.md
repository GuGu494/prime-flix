# 🎬 Prime Flix

Um projeto Front-end construído com ReactJS (via Create React App), que consome a API do TMDB (The Movie Database) para listar os filmes em cartaz e permitir que o usuário gerencie sua própria lista de filmes favoritos.

## 🚀 Funcionalidades

- **Home:** Lista de filmes atualmente em cartaz nos cinemas.
- **Detalhes do Filme:** Página dedicada a exibir informações como sinopse, avaliação e imagem de capa do filme, com opção para acessar o trailer no YouTube.
- **Favoritos:** Os usuários podem salvar filmes na sua lista de favoritos. Esses dados são salvos localmente utilizando o `localStorage` do navegador.
- **Notificações:** Feedback visual imediato para o usuário (ex: "Filme salvo com sucesso!") utilizando a biblioteca `react-toastify`.
- **Rotas e Navegação:** Navegação suave e sem recarregamento da página graças ao `react-router-dom`.
- **Tratamento de Erros:** Página 404 customizada para rotas inexistentes.

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenvolvido com as seguintes tecnologias:

- **[ReactJS](https://reactjs.org/)** (v19)
- **[React Router DOM](https://reactrouter.com/)** (v7) - Para gerenciamento de rotas (SPA).
- **[Axios](https://axios-http.com/)** - Para realizar as requisições HTTP à API externa.
- **[React Toastify](https://fkhadra.github.io/react-toastify/)** - Para exibição de alertas elegantes e dinâmicos.
- **CSS3** - Estilização customizada e responsiva.
- **[TMDB API](https://developer.themoviedb.org/docs)** - API utilizada para buscar os dados dos filmes.

## ⚙️ Como executar o projeto

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:
- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/)

### Rodando a Aplicação

1. Clone este repositório:
   ```bash
   git clone https://github.com/GuGu494/prime-flix.git
   ```

2. Acesse a pasta do projeto no terminal/cmd:
   ```bash
   cd prime-flix
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```
   *Ou se preferir usar o yarn:*
   ```bash
   yarn install
   ```

4. Execute a aplicação em modo de desenvolvimento:
   ```bash
   npm start
   ```
   *Ou usando yarn:*
   ```bash
   yarn start
   ```

5. O servidor iniciará na porta `3000`. Acesse `http://localhost:3000` no seu navegador.

## 📦 Estrutura do Projeto

Abaixo uma visão geral da organização das pastas dentro de `src`:

- `components/`: Componentes reutilizáveis da interface, como o `Header`.
- `pages/`: Páginas da aplicação (`Home`, `Filme`, `Favoritos`, `Erro`).
- `services/`: Configuração do `axios` e comunicação com a API externa.
- `routes.js`: Configuração de todas as rotas da aplicação.

## 📝 Licença

Este projeto é de código aberto e possui propósitos educacionais/portfólio.
