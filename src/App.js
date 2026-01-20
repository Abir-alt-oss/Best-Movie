import React, { useState } from "react";
import download from "./download.png";
import "./App.css";
import Header from "./Header/Header";
import MovieList from "./Components/MovieList/MovieList";
import MovieFilter from "./Components/MovieFilter/MovieFilter";
import AddMovie from "./Components/AddMovie/AddMovie";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import ReactStars from "react-stars";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([
    {
      id: 1,
      moviename: "The Shawshank Redemption",
      moviedescription:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      movietime: "142 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
      movietype: "Drama",
      movierate: 9.3,
      movietrailer: "https://www.youtube.com/embed/6hB3S9bIaco",
    },
    {
      id: 2,
      moviename: "Inception",
      moviedescription:
        "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
      movietime: "148 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
      movietype: "Sci-Fi",
      movierate: 8.8,
      movietrailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 3,
      moviename: "The Dark Knight",
      moviedescription:
        "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.",
      movietime: "152 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      movietype: "Action",
      movierate: 9.0,
      movietrailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
    },
    {
      id: 4,
      moviename: "Pulp Fiction",
      moviedescription:
        "The lives of criminals intertwine in four tales of violence and redemption.",
      movietime: "154 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KmuWnNsPp1.jpg",
      movietype: "Crime",
      movierate: 8.9,
      movietrailer: "https://www.youtube.com/embed/s7EdQ4FqbhY",
    },
    {
      id: 5,
      moviename: "Interstellar",
      moviedescription: "Explorers travel through a wormhole to save humanity.",
      movietime: "169 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      movietype: "Sci-Fi",
      movierate: 8.7,
      movietrailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      id: 6,
      moviename: "The Matrix",
      moviedescription: "A hacker discovers the true nature of reality.",
      movietime: "136 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      movietype: "Sci-Fi",
      movierate: 8.7,
      movietrailer: "https://www.youtube.com/embed/vKQi3bBA1y8",
    },
    {
      id: 7,
      moviename: "Parasite",
      moviedescription: "A poor family infiltrates a wealthy household.",
      movietime: "132 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      movietype: "Thriller",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/5xH0HfJHsaY",
    },
    {
      id: 8,
      moviename: "Gladiator",
      moviedescription:
        "A Roman general seeks revenge against a corrupt emperor.",
      movietime: "155 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/ehGpN04mLJIrSnxcZBMvHeG0eDc.jpg",
      movietype: "Action",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/owK1qxDselE",
    },
    {
      id: 9,
      moviename: "The Lion King",
      moviedescription: "A lion cub embraces his destiny as king.",
      movietime: "88 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
      movietype: "Animation",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/4sj1MT05lAA",
    },
    {
      id: 10,
      moviename: "Fight Club",
      moviedescription:
        "An underground fight club evolves into something dangerous.",
      movietime: "139 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
      movietype: "Drama",
      movierate: 8.8,
      movietrailer: "https://www.youtube.com/embed/qtRKdVHc-cE",
    },
    {
      id: 11,
      moviename: "Forrest Gump",
      moviedescription: "The life journey of a simple man with a big heart.",
      movietime: "142 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
      movietype: "Drama",
      movierate: 8.8,
      movietrailer: "https://www.youtube.com/embed/bLvqoHBptjg",
    },
    {
      id: 12,
      moviename: "The Godfather",
      moviedescription:
        "The aging patriarch transfers control of his crime empire.",
      movietime: "175 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
      movietype: "Crime",
      movierate: 9.2,
      movietrailer: "https://www.youtube.com/embed/sY1S34973zA",
    },
    {
      id: 13,
      moviename: "Whiplash",
      moviedescription: "A young drummer faces a ruthless instructor.",
      movietime: "106 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/oPxnRhyAIzJKGUEdSiwTJQBa6cm.jpg",
      movietype: "Drama",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/7d_jQycdQGo",
    },
    {
      id: 14,
      moviename: "Joker",
      moviedescription: "A troubled man descends into madness.",
      movietime: "122 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
      movietype: "Drama",
      movierate: 8.4,
      movietrailer: "https://www.youtube.com/embed/zAGVQLHvwOY",
    },
    {
      id: 15,
      moviename: "Avengers: Endgame",
      moviedescription: "The Avengers assemble for a final stand.",
      movietime: "181 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
      movietype: "Action",
      movierate: 8.4,
      movietrailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
    },
    {
      id: 16,
      moviename: "Titanic",
      moviedescription: "A love story aboard a doomed ship.",
      movietime: "195 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      movietype: "Romance",
      movierate: 7.9,
      movietrailer: "https://www.youtube.com/embed/kVrqfYjkTdQ",
    },
    {
      id: 17,
      moviename: "The Prestige",
      moviedescription: "Two magicians engage in a deadly rivalry.",
      movietime: "130 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/5MXyQfz8xUP3dIFPTubhTsbFY6N.jpg",
      movietype: "Mystery",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/o4gHCmTQDVI",
    },
    {
      id: 18,
      moviename: "Django Unchained",
      moviedescription: "A freed slave seeks to rescue his wife.",
      movietime: "165 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg",
      movietype: "Western",
      movierate: 8.5,
      movietrailer: "https://www.youtube.com/embed/eUdM9vrCbow",
    },
    {
      id: 19,
      moviename: "The Wolf of Wall Street",
      moviedescription: "The rise and fall of a stockbroker.",
      movietime: "180 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
      movietype: "Biography",
      movierate: 8.2,
      movietrailer: "https://www.youtube.com/embed/iszwuX1AK6A",
    },
    {
      id: 20,
      moviename: "Oppenheimer",
      moviedescription: "The story of the father of the atomic bomb.",
      movietime: "180 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
      movietype: "History",
      movierate: 8.4,
      movietrailer: "https://www.youtube.com/embed/uYPbbksJxIg",
    },
    {
      id: 21,
      moviename: "Blade Runner 2049",
      moviedescription:
        "A young blade runner uncovers a secret that leads him to former blade runner Rick Deckard.",
      movietime: "164 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
      movietype: "Sci-Fi",
      movierate: 8.0,
      movietrailer: "https://www.youtube.com/embed/gCcx85zbxz4",
    },
    {
      id: 22,
      moviename: "Mad Max: Fury Road",
      moviedescription:
        "In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrant.",
      movietime: "120 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
      movietype: "Action",
      movierate: 8.1,
      movietrailer: "https://www.youtube.com/embed/hEJnMQG9ev8",
    },
    {
      id: 23,
      moviename: "Arrival",
      moviedescription:
        "A linguist works with the military to communicate with alien visitors.",
      movietime: "116 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
      movietype: "Sci-Fi",
      movierate: 7.9,
      movietrailer: "https://www.youtube.com/embed/tFMo3UJ4B4g",
    },
    {
      id: 24,
      moviename: "The Grand Budapest Hotel",
      moviedescription:
        "A legendary concierge and his protégé become involved in a priceless painting theft.",
      movietime: "99 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
      movietype: "Comedy",
      movierate: 8.1,
      movietrailer: "https://www.youtube.com/embed/1Fg5iWmQjwk",
    },
    {
      id: 25,
      moviename: "Coco",
      moviedescription:
        "A young boy journeys to the Land of the Dead to discover his family's history.",
      movietime: "105 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
      movietype: "Animation",
      movierate: 8.4,
      movietrailer: "https://www.youtube.com/embed/Rvr68u6k5sI",
    },
    {
      id: 26,
      moviename: "The Silence of the Lambs",
      moviedescription:
        "A young FBI cadet seeks help from a cannibalistic killer to catch another murderer.",
      movietime: "118 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg",
      movietype: "Thriller",
      movierate: 8.6,
      movietrailer: "https://www.youtube.com/embed/W6Mm8Sbe__o",
    },
    {
      id: 27,
      moviename: "The Truman Show",
      moviedescription:
        "A man discovers his entire life is actually a television show.",
      movietime: "103 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/loRmRzQXZeqG78TqZuyvSlEQfZb.jpg",
      movietype: "Drama",
      movierate: 8.2,
      movietrailer: "https://www.youtube.com/embed/dlnmQbPGuls",
    },
    {
      id: 28,
      moviename: "Her",
      moviedescription:
        "A lonely writer develops a relationship with an AI operating system.",
      movietime: "126 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/fsoTLnUXEUTNuVCBxAJMY0Hppd.jpg",
      movietype: "Romance",
      movierate: 8.0,
      movietrailer: "https://www.youtube.com/embed/WzV6mXIOVl4",
    },
    {
      id: 29,
      moviename: "A Quiet Place",
      moviedescription:
        "A family struggles to survive in a world inhabited by creatures that hunt by sound.",
      movietime: "90 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
      movietype: "Horror",
      movierate: 7.5,
      movietrailer: "https://www.youtube.com/embed/WR7cc5t7tv8",
    },
    {
      id: 30,
      moviename: "Knives Out",
      moviedescription:
        "A detective investigates the death of a wealthy novelist after a family gathering.",
      movietime: "130 min",
      movieimage:
        "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
      movietype: "Mystery",
      movierate: 7.9,
      movietrailer: "https://www.youtube.com/embed/qGqiHJTsRkQ",
    },
  ]);

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <Home
              search={search}
              setSearch={setSearch}
              movies={movies}
              setMovies={setMovies}
            />
          }
        />
        <Route path="/about/:movieParams" element={<About movies={movies} />} />
        <Route path="*" element={<h1>404 NOT FOUND</h1>} />
      </Routes>
    </div>
  );
}

export default App;
