const ID = "2993";
const PLACEHOLDER_IMAGE = "https://placehold.co/210x295";

export const getShowData = async (id = ID) => {
  const URL = `https://api.tvmaze.com/shows/${id}`;
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Error al obtener la serie");
  const data = await res.json();

  return {
    name: data.name,
    rating: data.rating?.average ?? "N/A",
    image: data.image?.medium ?? PLACEHOLDER_IMAGE
  };
};

export const getEpisodeList = async (id = ID) => {
  const URL = `https://api.tvmaze.com/shows/${id}/episodes`;
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Error al obtener episodios");
  
  const episodes = await res.json();

  const episodeList = episodes.map(episode => ({
    number: episode.number,
    season: episode.season,
    rating: episode.rating?.average || 0
  }));

  return Object.groupBy(episodeList, episode => episode.season);
};