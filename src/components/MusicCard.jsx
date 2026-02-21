import React from "react";

function MusicCard({ songs }) {
  return (
    <div>
      <h3 style={{ marginTop: "20px" }}>Music Suggestions</h3>

      {songs.map((song, index) => (
        <a
          key={index}
          href={song.link}
          target="_blank"
          rel="noreferrer"
          className="music-link"
        >
          🎵 {song.title}
        </a>
      ))}
    </div>
  );
}

export default MusicCard;
