import React from "react";
import MovieCard from "../MovieCard/MovieCard";
import "./style.css";

const MovieList = ({ movies }) => {
  return (
    <div className="movie">
      {movies.map((movie) => (
        <MovieCard key={movie.id} {...movie} />
      ))}
    </div>
  );
};

export default MovieList;
