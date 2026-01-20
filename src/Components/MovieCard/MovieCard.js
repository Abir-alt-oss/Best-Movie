import React from "react";
import { Button } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import { NavLink, useNavigate } from "react-router-dom";
import ReactStars from "react-stars";
const MovieCard = ({
  moviename,
  moviedescription,
  movietime,
  movieimage,
  movietype,
  movierate,
  movietrailer,
  id,
}) => {
  const navigate = useNavigate();

  const goToAboutPage = () => {
    navigate("/about");
  };

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={movieimage} />
      <Card.Body>
        <Card.Title>{moviename}</Card.Title>
        <Card.Text>{moviedescription}</Card.Text>
        <ReactStars
          count={5}
          value={movierate / 2}
          size={24}
          edit={false}
          color2={"#ffd700"}
        />
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item>{movietype}</ListGroup.Item>
        <ListGroup.Item>{movietime}</ListGroup.Item>
        <ListGroup.Item>{movierate}</ListGroup.Item>
        <ListGroup.Item>{movietrailer}</ListGroup.Item>
      </ListGroup>
      <NavLink to={`/about/${id}`}>More Details </NavLink>
    </Card>
  );
  {
    /*  <Button variant="success" onClick={goToAboutPage}>
        Go Somewhere
      </Button>*/
  }
};

export default MovieCard;
