import React from "react";

const ScrollSection = React.memo(({ title, list, playSong }) => (
  <div>
    <h1 style={{ color: "white" }}>{title}</h1>
    <div className="scroll-container">
      {list.map((item, i) => (
        <div className="item" key={i}>
          <img src={item.image} alt="" className="img" />
          <button className="playBtn" onClick={() => playSong(item)}>▶</button>
        </div>
      ))}
    </div>
  </div>
));

export default ScrollSection;
