import React, { useState } from "react";
import { songsData } from "./songdata";

const Search = ({ playSong, currentSong }) => {
  const [query, setQuery] = useState("");

  const filteredSongs =
    query.trim() === ""
      ? songsData
      : songsData.filter(song =>
          song.file.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "white", marginBottom: "20px" }}>Search Songs</h1>

      <input
        type="text"
        placeholder="Search any song..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "10px",
          border: "none",
          marginBottom: "20px"
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {filteredSongs.map((song, index) => (
          <div
            key={index}
            onClick={() => playSong(song)}
            style={{
              display: "flex",
              alignItems: "center",
              background: "#111",
              padding: "10px",
              borderRadius: "10px",
              cursor: "pointer"
            }}
          >
            <img
              src={song.image}
              alt=""
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "8px",
                marginRight: "10px"
              }}
            />

            <div>
              <p style={{ color: "white", fontSize: "18px" }}>{song.file}</p>
              <p style={{ color: "gray", fontSize: "14px" }}>
                {song.artist || "Unknown Artist"}
              </p>
            </div>

            {currentSong && currentSong.file === song.file && (
              <span style={{ marginLeft: "auto", color: "skyblue" }}>Playing</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
