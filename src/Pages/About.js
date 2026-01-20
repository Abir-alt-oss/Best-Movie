import React from "react";
import Header from "../Header/Header";
import { Link, useParams } from "react-router-dom";

const About = ({ movies }) => {
  const { movieParams } = useParams();
  const findmovie = movies.find((movie) => movie.id == movieParams);

  return (
    <div>
      <Header />
      <h3>Hi! Here you will find the best movies </h3>
      <h1> {findmovie.moviename} </h1>
      <img src={findmovie.movieimage} alt="" />
      <h3> {findmovie.moviedescription} </h3>
      <h4>Trailer:</h4>
      <iframe
        width="560"
        height="315"
        src={findmovie.movietrailer}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default About;
