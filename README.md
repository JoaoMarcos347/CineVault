<div align="center">
  <img src="assets/logo_1.png" alt="CineVault Logo" width="80" />
  <img src="assets/logo_2.png" alt="CineVault" width="300" />

  <p><strong>Sua coleção pessoal de filmes, direto no navegador.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/OMDb_API-003B6F?style=flat" alt="OMDb API" />
  </p>

  <a href="#demo">Demo</a> &bull;
  <a href="#funcionalidades">Funcionalidades</a> &bull;
  <a href="#como-rodar">Como Rodar</a> &bull;
  <a href="#aprendizados">Aprendizados</a>
</div>

---

## Sobre o Projeto

O **CineVault** é uma aplicação web que permite pesquisar filmes usando a [OMDb API](https://www.omdbapi.com/) (base de dados do IMDb) e salvar seus favoritos em uma lista pessoal. Os dados persistem no `localStorage` do navegador, sem necessidade de backend.

O projeto foi construido com foco em boas praticas de frontend: design responsivo, acessibilidade, feedback visual ao usuario e uma UI moderna com tema dark + glassmorphism.

---

## Demo

> **Em breve:** adicione aqui o link do deploy (GitHub Pages, Vercel ou Netlify).

<!-- ![CineVault Screenshot](assets/screenshot.png) -->

---

## Funcionalidades

| Feature | Descricao |
|---|---|
| **Busca por filme** | Pesquisa por titulo e ano usando a OMDb API |
| **Modal de detalhes** | Exibe poster, sinopse, genero e elenco do filme |
| **Lista persistente** | Filmes salvos no `localStorage` — sobrevivem ao refresh |
| **Skeleton loading** | Placeholder animado no modal enquanto a API responde |
| **Undo ao remover** | Ao remover um filme, um botao "Desfazer" aparece por 5 segundos |
| **Contador de filmes** | Mostra a quantidade de filmes no Vault em tempo real |
| **Busca por Enter** | Pressionar Enter nos inputs dispara a pesquisa |
| **Fechar modal** | Botao X, clique no backdrop ou tecla Escape |
| **Responsivo** | Layout adaptado para mobile, tablet e desktop |
| **Acessibilidade** | `aria-labels`, `focus-visible`, `prefers-reduced-motion` |

---

## Tecnologias

- **HTML5** — Semantica, acessibilidade, `aria-labels`
- **CSS3** — Custom properties, CSS Grid, `backdrop-filter`, `@keyframes`, media queries
- **JavaScript (ES6+)** — `async/await`, Fetch API, DOM manipulation, `localStorage`
- **OMDb API** — Dados de filmes via REST API
- **Bootstrap Icons** — Icones SVG via CDN
- **Notie.js** — Notificacoes toast leves e sem dependencias

---

## Como Rodar

### Instalacao

```bash
# Clone o repositorio
git clone https://github.com/JoaoMarcos347/CineVault.git
cd CineVault

# Crie o arquivo de API key com a sua key pessoal
echo "const API_KEY = 'sua_key_aqui';" > key.js

# Abra no navegador (ou use Live Server no VS Code)
```

> **Nota:** O arquivo `key.js` esta no `.gitignore` para nao expor a chave no repositorio.

<details>
<summary><strong>Como conseguir sua API key (gratis)</strong></summary>

1. Acesse [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
2. Selecione o plano **Free (1.000 requests/dia)** — nao precisa de cartao
3. Preencha seu email e clique em **Submit**
4. Abra seu email e clique no link de ativacao
5. Pronto! Copie a key recebida e cole no comando acima

</details>

---

## Estrutura do Projeto

```
CineVault/
├── assets/
│   ├── logo_1.png
│   └── logo_2.png
├── src/
│   └── notie-master/       # Biblioteca de notificacoes
├── index.html               # Estrutura da pagina e modal
├── style.css                # Estilos globais, grid, responsivo
├── modal.css                # Estilos do modal (glassmorphism)
├── script.js                # Logica principal (API, CRUD, undo)
├── modal.js                 # Controle de abertura/fechamento do modal
├── key.js                   # API key (nao versionado)
└── README.md
```

---

## Aprendizados

Esse projeto me permitiu praticar:

- **Consumo de API REST** — requisicoes `GET` com `async/await` e tratamento de erros
- **Manipulacao do DOM** — renderizacao dinamica de listas sem frameworks
- **Persistencia client-side** — `localStorage` para manter estado entre sessoes
- **UX patterns** — skeleton loading, undo com timeout, feedback via toast notifications
- **CSS moderno** — `backdrop-filter`, CSS Grid responsivo, custom properties, animacoes `@keyframes`
- **Acessibilidade** — `aria-label`, `focus-visible`, `prefers-reduced-motion`, contraste de cores

---

## Melhorias Futuras

- [ ] Rating pessoal com estrelas e comentarios
- [ ] Filtros por genero e ordenacao por ano/nome
- [ ] Drag & drop para reordenar a lista
- [ ] Dark/Light mode toggle
- [ ] Estatisticas do Vault (genero mais visto, ano medio)
- [ ] Deploy no GitHub Pages

---

## Licenca

Distribuido sob a licenca MIT. Veja `LICENSE` para mais informacoes.

---

<div align="center">
  Feito por <strong>Joao Marcos</strong> — em busca de oportunidades fullstack!

  [![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/joão-marcos-alves-aleixo-moreira-79978834a)
  [![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/JoaoMarcos347)
</div>
