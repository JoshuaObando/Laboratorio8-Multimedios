// src/index.js
import { getShowData, getEpisodeList } from "./services/tvmaze.js";

const $header = document.getElementById("header");
const $episodes = document.getElementById("episodes");



// Crea el HTML de un solo episodio
const createEpisodeHTML = (episode) => {
  const rating = Math.floor(episode.rating || 0); // Redondea el rating
  return `
    <div class="episode rating-${rating}">
      ${episode.number}
    </div>
  `;
};

// Crea el HTML completo de una temporada
const createSeasonHTML = (episodes, seasonNumber) => {
  const episodesHTML = episodes.map(createEpisodeHTML).join("");

  return `
    <article class="season">
      <header class="season-header">T${seasonNumber}</header>
      <div class="episodes-grid">
        ${episodesHTML}
      </div>
    </article>
  `;
};



const render = async () => {
  try {
    // Obtener datos
    const show = await getShowData();
    const seasons = await getEpisodeList();

    // Renderizar el Header (póster + nombre)
    $header.innerHTML = `
      <img class="poster" src="${show.image}" alt="${show.name}">
      <div class="show-info">
        <h1>${show.name}</h1>
        <p>Rating: ${show.rating}</p>
      </div>
    `;

    const seasonsHTML = Object.entries(seasons)
      .map(([seasonNum, episodes]) => 
        createSeasonHTML(episodes, seasonNum)
      )
      .join("");

    $episodes.innerHTML = seasonsHTML;

  } catch (error) {
    console.error("Error al renderizar:", error);
    $episodes.innerHTML = `
      <p style="color: #ff6b6b; padding: 20px;">
        Error al cargar los datos: ${error.message}
      </p>
    `;
  }
};

// Ejecutar la renderización
render();