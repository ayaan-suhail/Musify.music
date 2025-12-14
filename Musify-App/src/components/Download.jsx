import { useState, useEffect } from "react";
import "./Download.css";
import imageD from "./songs/Screenshot 2025-12-14 231855.png";

const Download = ({ playSong }) => {
  const [songs, setSongs] = useState([]);
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");

  const fetchSongs = async () => {
    const res = await fetch("http://localhost:5000/songs");
    const data = await res.json();
    setSongs(data);
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const uploadSong = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("song", file);

    await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    setFile(null);
    fetchSongs();
  };

  const deleteSong = async (name) => {
    await fetch(`http://localhost:5000/songs/${name}`, {
      method: "DELETE",
    });
    fetchSongs();
  };

  const filteredSongs = songs.filter((song) =>
    song.file.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="download-container">
      <input
        className="download-search"
        type="text"
        placeholder="Search uploaded songs..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="upload-box">
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button className="upload-btn" onClick={uploadSong}>
          Upload
        </button>
      </div>

      <div className="uploaded-list">
        {filteredSongs.map((song, index) => (
          <div
            key={index}
            className="uploaded-song"
           onClick={() =>
  playSong(
    {
      file: song.file,
      song: song.song,
      image: imageD,
    },
    filteredSongs.map((s) => ({
      file: s.file,
      song: s.song,
      image: imageD,
    })),
    index
  )
}

          >
            <img src={imageD} alt="cover" className="song-thumb" />

            <span className="song-name">{song.file}</span>

            <button
              className="play-btn"
             onClick={(e) => {
  e.stopPropagation();
  playSong(
    {
      file: song.file,
      song: song.song,
      image: imageD,
    },
    filteredSongs.map((s) => ({
      file: s.file,
      song: s.song,
      image: imageD,
    })),
    index
  );
}}

            >
              ▶
            </button>

            <span
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                deleteSong(song.file);
              }}
            >
              ✕
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Download;
