import React from "react";

const moods = ["Happy", "Sad", "Focus", "Relax", "Angry"];

function MoodSelector({ setMood }) {
  return (
    <div>
      {moods.map((mood) => (
        <button
          key={mood}
          className="mood-btn"
          onClick={() => setMood(mood)}
        >
          {mood}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
