import React, { useState } from "react";
import "../components/Library.css";

const Library = ({ librarySongs, removeFromLibrary, playSong }) => {
  const [query, setQuery] = useState("");

  const filteredSongs = librarySongs.filter(song =>
    song.file.toLowerCase().includes(query.toLowerCase())
  );
 console.log("Library component received songs:", librarySongs);
  console.log("Number of songs received:", librarySongs?.length || 0);
  return (
    <>
    
    <div className="library-container">
      <h1>Your Library</h1>

      <div className="library-controls">
        <button>All</button>

        <input
          type="text"
          className="inp"
          placeholder="Search in library..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="library-items">
        {filteredSongs.length === 0 ? (
          <p>No songs found.</p>
        ) : (
          filteredSongs.map((song, index) => (
            <div className="lib-card" key={index}>
              <img src={song.image} className="lib-img" alt={song.file} />
 <p className="lib-title">{song.file}</p>
              <div className="lib-info">
               
                
                <div className="lib-actions">
                  <button className="lib-play" onClick={() => playSong(song)}>
                    ▶
                  </button>

                  <button
                    className="lib-remove"
                    onClick={() => removeFromLibrary(song.file)}
                  >
                    ❌
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    <br /><br /><br /><br />
    <div className="br">
      <br /><br /><br /><br /><br /><br /><br /><br />
    </div>
    </>
  );
};

export default Library;
