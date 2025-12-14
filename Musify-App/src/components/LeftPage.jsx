import React from "react";
import "./LeftPage.css";

const LeftPage = ({ currentSong }) => {
  return (
    <>
      <h1 style={{ color: "white", marginBottom: "20px" }}>Now Playing</h1>

      {!currentSong ? (
        <p style={{ color: "gray" }}>No song selected</p>
      ) : (
        <>
          <div className="left-song-card">
            <img
              src={currentSong.image}
              alt="cover"
              className="left-song-img"
            />

            <div className="left-song-info">
              <h2 className="left-song-title">{currentSong.file}</h2>
              <p className="left-song-artist">
                {currentSong.artist || "Unknown Artist"}
              </p>
            </div>
          </div>

          <div className="songsss" style={{ marginTop: "20px", color: "white" }}>
            <h3>Details</h3>
            <p>{currentSong.details || "No details available"}</p>
          </div><br /><br /><br /><br />
        </>
      )}
    </>
  );
};

export default LeftPage;
