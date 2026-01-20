import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const AddMovie = ({ movies, setMovies }) => {
  const [movie, setMovie] = useState({
    moviename: "",
    movieimage: "",
    moviedescription: "",
    movietype: "",
    movietime: "",
    movierate: "",
    movietrailer: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMovies([...movies, { ...movie, id: movies.length + 1 }]);
    setMovie({
      moviename: "",
      movieimage: "",
      moviedescription: "",
      movietype: "",
      movietime: "",
      movierate: "",
      movietrailer: "",
    });
  };

  return (
    <div
      style={{
        maxWidth: "260px",
        padding: "8px",
        margin: "10px auto",
        border: "1px solid #ddd",
        borderRadius: "6px",
        fontSize: "12px",
      }}
    >
      <Form onSubmit={handleSubmit}>
        <Form.Control
          size="sm"
          className="mb-1"
          name="moviename"
          value={movie.moviename}
          onChange={handleChange}
          placeholder="Name"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          name="movieimage"
          value={movie.movieimage}
          onChange={handleChange}
          placeholder="Image URL"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          as="textarea"
          rows={1}
          name="moviedescription"
          value={movie.moviedescription}
          onChange={handleChange}
          placeholder="Description"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          name="movietype"
          value={movie.movietype}
          onChange={handleChange}
          placeholder="Type"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          type="number"
          name="movietime"
          value={movie.movietime}
          onChange={handleChange}
          placeholder="Time"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          type="number"
          name="movierate"
          value={movie.movierate}
          onChange={handleChange}
          placeholder="Rate"
        />
        <Form.Control
          size="sm"
          className="mb-1"
          type="text"
          name="movietrailer"
          value={movie.movietrailer}
          onChange={handleChange}
          placeholder="trailer"
        />

        <Button
          variant="secondary"
          size="sm"
          type="submit"
          style={{ width: "100%" }}
        >
          Add Movie
        </Button>
      </Form>
    </div>
  );
};

export default AddMovie;
