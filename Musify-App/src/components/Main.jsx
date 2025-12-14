import React, { useRef, useState, useEffect } from "react";
import "../components/Main.css";
import CarouselBox from "./Carousel.jsx";
import ScrollContainer from "./scrollcontainer.jsx";
import { songsData } from "./songdata.jsx";

const Main = ({ playSong, currentSong, audioRef, isPlaying, togglePlay,librarySongs }) => {
const [songs, setSongs] = useState(() => {
  const saved = localStorage.getItem("songs");
  return saved ? JSON.parse(saved) : songsData; 
});

useEffect(() => {
  localStorage.setItem("songs", JSON.stringify(songs));
}, [songs]);

const addSong = (song) => {
  setSongs(prev => [...prev, song]);
};


  const playRandomNext = () => {
    const randomIndex = Math.floor(Math.random() * songsData.length);
    playSong(songsData[randomIndex]);
  };

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const handleEnded = () => playRandomNext();

    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [currentSong]);

  const row1 = songsData.slice(0, 6);
  const row2 = songsData.slice(6, 12);
  const row3 = songsData.slice(12, 18);


const chunked = [];
for (let i = 0; i < songsData.length; i += 3) {
  chunked.push(songsData.slice(i, i + 3));
}

  return (
    <>
      <div className="page">
        <button className="All">All</button>

<div className="playlist-container">
  <div className="playlist-grid">
    {librarySongs.length === 0 ? (
      <p style={{ color: "white" }}>No songs in your library</p>
    ) : (
      librarySongs.map((song, index) => (
        <div className="playlist-card" key={index} onClick={() => playSong(song)}>
          <img src={song.image} className="playlist-img" alt={song.file} />
          <h5 className="playlist-title">{song.file}</h5>
        </div>
      ))
    )}
  </div>
</div>


        <ScrollContainer title="Made for You" list={row1}    playSong={playSong}/>
        <ScrollContainer title="Trending Albums" list={row2} playSong={playSong}/>
        <ScrollContainer title="Recent" list={row3}          playSong={playSong}/>
        <ScrollContainer title="Jump Back In" list={row1}    playSong={playSong}/>
        <ScrollContainer title="Recommended" list={row2}     playSong={playSong}/>
        <ScrollContainer title="Popular Album & Singles" list={row3} playSong={playSong}/>
        <ScrollContainer title="New Releases" list={row1} playSong={playSong}/>
        <ScrollContainer title="Artist" list={row2}       playSong={playSong}/>
        <ScrollContainer title="Liked" list={row3}        playSong={playSong}/>
<div className="end">
  {chunked.map((group, i) => (
    <div key={i}>
      <CarouselBox group={group} playSong={playSong} />
      <br />
    </div>
  ))}
</div>

      </div>

      <footer className="spotify-footer">
        <div className="footer-top">
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Jobs</li>
              <li>For the Record</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Communities</h4>
            <ul>
              <li>For Artists</li>
              <li>Developers</li>
              <li>Advertising</li>
              <li>Investors</li>
              <li>Vendors</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Useful links</h4>
            <ul>
              <li>Support</li>
              <li>Free Mobile App</li>
              <li>Popular by Country</li>
              <li>Import your music</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Spotify Plans</h4>
            <ul>
              <li>Premium Individual</li>
              <li>Premium Duo</li>
              <li>Premium Family</li>
              <li>Premium Student</li>
              <li>Spotify Free</li>
            </ul>
          </div>
          <div className="footer-socials">
            <img src="image.png" alt="Instagram" />
            <img src="images.png" alt="Twitter" />
            <img src="images.png" alt="Facebook" />
          </div>
        </div>

        <div className="footer-bottom">
          <ul>
            <li>Legal</li>
            <li>Safety & Privacy Center</li>
            <li>Privacy Policy</li>
            <li>Cookies</li>
            <li>About Ads</li>
            <li>Accessibility</li>
          </ul>
          <p>© 2025 Spotify AB</p>
        </div>
      </footer>
    </>
  );
};

export default Main;
