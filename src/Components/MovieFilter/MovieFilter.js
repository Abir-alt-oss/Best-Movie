import React from "react";
import MovieList from "../MovieList/MovieList";

const MovieFilter = ({ search, movies }) => {
  const filteredMovies = movies.filter((movie) =>
    movie.moviename.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default MovieFilter;
