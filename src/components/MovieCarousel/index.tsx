import MovieCarouselClient from "./MovieCarouselClient";

const Index = async () => {
  const movies = await fetch(
    "https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&page=1",
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_BEARER_TOKEN}`,
      },
    },
  ).then((res) => res.json());
  return <MovieCarouselClient movies={movies.results} />;
};

export default Index;
