import { useState, useRef, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { songsData } from "./components/songdata.jsx";
import Main from "./components/Main.jsx";
import LeftPage from "./components/LeftPage.jsx";
import Search from "./components/Search.jsx";
import Download from "./components/Download.jsx";
import Library from "./components/Library.jsx";

import "./App.css";
import imageA from "./components/songs/Bold Black and Red Shadow Logo.png";

function App() {
  const [downloadPlaylist, setDownloadPlaylist] = useState([]);
const [downloadIndex, setDownloadIndex] = useState(null);
  const [librarySongs, setLibrarySongs] = useState(() => {
    try {
      const saved = localStorage.getItem("librarySongs");
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (err) {
      console.error("Error loading initial library:", err);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem("librarySongs", JSON.stringify(librarySongs));
    } catch (err) {
      console.error("Error saving librarySongs:", err);
    }
  }, [librarySongs]);

  const saveToLibrary = () => {
    if (!currentSong) return;

    const cleanSong = {
      file: currentSong.file || "Unknown Song",
      image: currentSong.image || imageA,
      song: currentSong.song || ""
    };

    const exists = librarySongs.find(s => s.file === cleanSong.file);

    if (!exists) {
      const updatedSongs = [...librarySongs, cleanSong];
      setLibrarySongs(updatedSongs);
    }
  };

  const removeFromLibrary = (songFile) => {
    setLibrarySongs(prev => {
      const newSongs = prev.filter(song => song.file !== songFile);
      return newSongs;
    });
  };

  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSong = (songObj, playlist = null, index = null) => {
  setCurrentSong(songObj);
  audioRef.current.src = songObj.song;
  audioRef.current.play();
  setIsPlaying(true);

  if (playlist && index !== null) {
    setDownloadPlaylist(playlist);
    setDownloadIndex(index);
  } else {
    setDownloadPlaylist([]);
    setDownloadIndex(null);
  }
};

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };
const handleSongEnd = () => {
  if (downloadPlaylist.length === 0 || downloadIndex === null) return;

  const nextIndex =
    downloadIndex + 1 < downloadPlaylist.length ? downloadIndex + 1 : 0;

  const nextSong = downloadPlaylist[nextIndex];

  setDownloadIndex(nextIndex);
  setCurrentSong(nextSong);
  audioRef.current.src = nextSong.song;
  audioRef.current.play();
};

  return (
    <>
      <div className="Lap">
        <nav className="navbar">
          <div className="first">
            <i className="fa-brands fa-spotify" style={{ color: "white", fontSize: "40px" }}></i>
            <Link to="/" style={{ textDecoration: "none" }}>
              <p className="circl">
                <i className="fa-solid fa-house" style={{ color: "white", fontSize: "30px" }}></i>
              </p>
            </Link>
          </div>

          <div>
            <Link to="/search" style={{ textDecoration: "none" }}>
              <p>
                <i className="fa-solid fa-search" style={{ color: "white", fontSize: "20px" }}></i>
                <input type="text" placeholder="What do you want to play ?" className="input" />
              </p>
            </Link>
          </div>

          <Link to="/download" style={{ textDecoration: "none" }}>
            <div className="first">
              <i className="fa-solid fa-circle-arrow-down" style={{ backgroundColor: "white" }}></i>
              <span style={{ color: "white" }}>Upload any song</span>
            </div>
          </Link>
        </nav>

        <div className="spotify-layout">
          <aside className="left-page">
            <Library librarySongs={librarySongs} removeFromLibrary={removeFromLibrary} playSong={playSong} />
          </aside>

          <main className="main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <Main
                    playSong={playSong}
                    currentSong={currentSong}
                    audioRef={audioRef}
                    isPlaying={isPlaying}
                    togglePlay={togglePlay}
                      librarySongs={librarySongs}
                  />
                }
              />
              <Route
                path="/search"
                element={
                  <Search
                    songsData={songsData}
                    playSong={playSong}
                    currentSong={currentSong}
                    audioRef={audioRef}
                    isPlaying={isPlaying}
                    togglePlay={togglePlay}
                  />
                }
              />
              <Route path="/download"  element={<Download playSong={playSong} />}/>
              <Route
                path="/library"
                element={
                  <Library
                    librarySongs={librarySongs}
                    removeFromLibrary={removeFromLibrary}
                    playSong={playSong}
                  />
                }
              />
            </Routes>
          </main>

          <aside className="right-page">
            <LeftPage currentSong={currentSong} />
          </aside>
        </div>

        <div className="last">
          <div className="lap-player">
            <div className="lap-left">
              <img
                src={currentSong ? currentSong.image : imageA}
                alt="Album"
                className="lap-cover"
              />

              <div className="lap-info">
                <span className="lap-title">
                  {currentSong ? currentSong.file : "No Song Playing"}
                </span>
                <span className="lap-artist">Unknown</span>
              </div>
            </div>

            <div className="lap-center">
              <span className="lap-icon">⏮</span>
              <span className="lap-icon play" onClick={togglePlay}>
                {isPlaying ? "⏸" : "▶"}
              </span>
              <span className="lap-icon">⏭</span>

              <span className="lap-icon" style={{ marginLeft: "8px" }} onClick={saveToLibrary}>
                💾
              </span>
            </div>

            <div className="lap-right">
              <span className="time">
                {Math.floor(currentTime / 60)}:
                {Math.floor(currentTime % 60).toString().padStart(2, "0")}
              </span>

              <input
                type="range"
                className="lap-range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={(e) => {
                  audioRef.current.currentTime = e.target.value;
                  setCurrentTime(e.target.value);
                }}
              />

              <span className="time">
                {duration
                  ? `${Math.floor(duration / 60)}:${Math.floor(duration % 60)
                      .toString()
                      .padStart(2, "0")}`
                  : "0:00"}
              </span>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          onEnded={handleSongEnd}
          onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
        />
      </div>

      <div className="phone">
        <Routes>
          <Route
            path="/"
            element={
              <Main
                playSong={playSong}
                currentSong={currentSong}
                audioRef={audioRef}
                isPlaying={isPlaying}
                togglePlay={togglePlay}
                  librarySongs={librarySongs}
              />
            }
          />

          <Route
            path="/search"
            element={
              <Search
                songsData={songsData}
                playSong={playSong}
                currentSong={currentSong}
                audioRef={audioRef}
                isPlaying={isPlaying}
                togglePlay={togglePlay}
              />
            }
          />

          <Route
            path="/library"
            element={
              <Library
                librarySongs={librarySongs}
                removeFromLibrary={removeFromLibrary}
                playSong={playSong}
              />
            }
          />

          <Route path="/download" element={<Download playSong={playSong} />}/>
        </Routes>

        <div className="phone-music-player" style={{zIndex:'1001'}}>
          <div className="phone-music-top">
            <img
              src={currentSong ? currentSong.image : imageA}
              className="phone-cover"
              alt=""
            />

            <div className="phone-track-info">
              <p className="phone-title">
                {currentSong ? currentSong.file : "No Song Playing"}
              </p>
              <p className="phone-artist">Unknown</p>
            </div>

            <span
              className="phone-icon clipboard-btn"
              onClick={saveToLibrary}
              title="Save to Library"
            >
              💾
            </span>
          </div>

          <div className="phone-time-row">
            <span className="phone-time-text">
              {Math.floor(currentTime / 60)}:
              {Math.floor(currentTime % 60)
                .toString()
                .padStart(2, "0")}
            </span>

            <span className="phone-time-text">
              {duration
                ? `${Math.floor(duration / 60)}:${Math.floor(duration % 60)
                    .toString()
                    .padStart(2, "0")}`
                : "0:00"}
            </span>
          </div>

          <div className="phone-top-controls">
            <span className="phone-icon">⏮</span>

            <span className="phone-icon play-toggle" onClick={togglePlay}>
              {isPlaying ? "⏸" : "▶"}
            </span>

            <span className="phone-icon">⏭</span>
          </div>

          <div>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={(e) => {
                audioRef.current.currentTime = e.target.value;
                setCurrentTime(e.target.value);
              }}
              className="phone-range"
            />
          </div>
        </div>

        <div className="bottom-nav">
          <Link to="/" className="nav-item" style={{ textDecoration: "none" }}>
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </Link>

          <Link to="/library" className="nav-item" style={{ textDecoration: "none" }}>
            <i className="fa-solid fa-book"></i>
            <span>Library</span>
          </Link>

          <Link to="/search" className="nav-item" style={{ textDecoration: "none", color: "white" }}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <span>Search</span>
          </Link>

          <Link to="/download" className="nav-item" style={{ textDecoration: "none", color: "white" }}>
            <i className="fa-solid fa-download"></i>
            <span>Download</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default App;
