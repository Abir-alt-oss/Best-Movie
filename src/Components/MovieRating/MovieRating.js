import React from "react";
import ReactStars from "react-stars";

const StarRating = () => {
  const ratingChanged = (newRating) => {
    console.log(newRating);
  };

  return (
    <ReactStars
      count={5}
      onChange={ratingChanged}
      size={24}
      color2={"#ffd700"}
    />
  );
};

export default StarRating;
