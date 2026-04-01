const searchBtn = document.getElementById('search-btn');
const movieListContainer = document.getElementById('movie-list');
const movieNameInput = document.getElementById('movie-name');
const movieYearInput = document.getElementById('movie-year');
const overlay = document.getElementById('modal-overlay');
const movieCountEl = document.getElementById('movie-count');
let currentMovie = null;
let undoTimeout = null;

// Inicializa a lista puxando do Local Storage ou cria uma array vazia
let movieList = JSON.parse(localStorage.getItem('movieList')) || [];

// Renderiza a lista na tela logo que a página carrega
updateMovieList();
updateCounter();

function updateCounter() {
  const count = movieList.length;
  movieCountEl.textContent = count > 0 ? `(${count})` : '';
}

function showSkeleton() {
  overlay.classList.add('open');
  document.getElementById('movie-title').textContent = '';
  document.getElementById('movie-poster').src = '';
  document.getElementById('movie-poster').alt = '';
  document.getElementById('movie-plot').textContent = '';
  document.querySelector('#movie-genre h5').textContent = '';
  document.querySelector('#movie-cast h5').textContent = '';
  document.getElementById('modal-container').classList.add('skeleton-loading');
}

function hideSkeleton() {
  document.getElementById('modal-container').classList.remove('skeleton-loading');
}

async function searchMovie() {
  try {
    if (movieNameInput.value.trim() === '') {
      notie.alert({ type: 3, text: 'Digite o nome do filme.', stay: false });
      return;
    }

    const title = movieNameInput.value.split(' ').join('+');
    let url = `https://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`;
    url += yearParameter();

    showSkeleton();

    const response = await fetch(url);
    const data = await response.json();

    hideSkeleton();

    if (data.Response === 'True') {
      currentMovie = data;
      createMovieCard(data);
    } else {
      overlay.classList.remove('open');
      notie.alert({ type: 3, text: 'Filme não encontrado.', stay: false });
    }
  } catch (error) {
    hideSkeleton();
    overlay.classList.remove('open');
    notie.alert({ type: 3, text: 'Erro de conexão. Verifique sua internet.', stay: false });
  }
}

searchBtn.addEventListener('click', searchMovie);

// Enter key triggers search
movieNameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchMovie();
});
movieYearInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchMovie();
});

function yearParameter() {
  const year = movieYearInput.value;
  if ((year.length === 4 && !isNaN(year)) || year === '') return `&y=${year}`;
  return alert('Ano inválido');
}

function createMovieCard(currentMovie) {
  // Atualiza apenas os textos e imagem sem recriar o HTML inteiro
  document.getElementById('movie-title').textContent =
    `${currentMovie.Title} - ${currentMovie.Year}`;

  const poster = document.getElementById('movie-poster');
  poster.src = currentMovie.Poster;
  poster.alt = `poster do ${currentMovie.Title}`;

  document.getElementById('movie-plot').textContent = currentMovie.Plot;
  document.querySelector('#movie-genre h5').textContent = currentMovie.Genre;
  document.querySelector('#movie-cast h5').textContent = currentMovie.Actors;

  // Substitui o botão para garantir que o evento de clique seja o correto (evitando múltiplos cliques antigos)
  const oldBtn = document.getElementById('add-to-list');
  const newBtn = oldBtn.cloneNode(true);
  oldBtn.parentNode.replaceChild(newBtn, oldBtn);

  newBtn.addEventListener('click', () => {
    if (movieList.some((movie) => movie.imdbID === currentMovie.imdbID)) {
      notie.alert({
        type: 3,
        text: 'Filme já adicionado.',
        stay: false,
      });
      return;
    }

    addMovieToList(currentMovie);
    updateMovieList();
    updateCounter();
    overlay.classList.remove('open');
  });
}

function addMovieToList(movieObject) {
  movieList.push(movieObject);
  localStorage.setItem('movieList', JSON.stringify(movieList));
}

function updateMovieList() {
  movieListContainer.innerHTML = '';
  movieList.forEach((movieObject) => {
    movieListContainer.innerHTML += `<article>
      <img
        src="${movieObject.Poster}"
        alt="poster do ${movieObject.Title}"
      />
      <button class="remove-btn" onclick="removeMovieFromList('${movieObject.imdbID}')">
        <i class="bi bi-trash3-fill"></i>Remover
      </button>
    </article>`;
  });
}

function removeMovieFromList(id) {
  // Cancel any pending undo from a previous removal
  if (undoTimeout) {
    clearTimeout(undoTimeout);
    undoTimeout = null;
  }

  const removedMovie = movieList.find((movie) => movie.imdbID === id);
  movieList = movieList.filter((movie) => movie.imdbID !== id);
  localStorage.setItem('movieList', JSON.stringify(movieList));
  updateMovieList();
  updateCounter();

  notie.alert({
    type: 1,
    text: `"${removedMovie.Title}" removido. <b style="cursor:pointer;text-decoration:underline" onclick="undoRemove()">Desfazer</b>`,
    stay: false,
    time: 5,
  });

  undoTimeout = setTimeout(() => {
    undoTimeout = null;
  }, 5000);

  // Store for undo
  window._lastRemoved = removedMovie;
}

function undoRemove() {
  if (!window._lastRemoved || !undoTimeout) return;

  clearTimeout(undoTimeout);
  undoTimeout = null;

  movieList.push(window._lastRemoved);
  localStorage.setItem('movieList', JSON.stringify(movieList));
  updateMovieList();
  updateCounter();
  window._lastRemoved = null;

  notie.alert({ type: 1, text: 'Filme restaurado!', stay: false, time: 2 });
}
