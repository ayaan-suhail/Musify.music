import React, { useState } from "react";
import "./Corousel.css";

const CarouselBox = ({ group, playSong }) => {
  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent(prev => (prev + 1) % group.length);
  };

  const prevImage = () => {
    setCurrent(prev => (prev - 1 + group.length) % group.length);
  };

  return (
    <div
      className="carousel-box"
      style={{ backgroundImage: `url(${group[current].image})` }}
    >
      <button className="arrow left" onClick={prevImage}>‹</button>
      <button className="arrow right" onClick={nextImage}>›</button>

      <button 
        className="hover-btn"
        onClick={() => playSong(group[current])}
      >
        ▶ Play
      </button>
    </div>
  );
};

export default CarouselBox;
