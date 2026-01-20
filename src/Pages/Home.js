import React from "react";
import Header from "../Header/Header";
import MovieFilter from "../Components/MovieFilter/MovieFilter";
import AddMovie from "../Components/AddMovie/AddMovie";

const Home = ({ search, setSearch, movies, setMovies }) => {
  return (
    <div>
      <Header setSearch={setSearch} />
      <MovieFilter search={search} movies={movies} />
      <AddMovie movies={movies} setMovies={setMovies} />
    </div>
  );
};

export default Home;
