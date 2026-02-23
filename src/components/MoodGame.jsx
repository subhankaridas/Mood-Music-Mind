import React, { useState, useEffect } from "react";

const moods = ["Happy", "Sad", "Focus", "Relax", "Angry"];

function MoodGame() {




  
  const [userGuess, setUserGuess] = useState("");
  const [result, setResult] = useState("");
  const [actualMood, setActualMood] = useState("");

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  // SOUND OBJECTS
  const clickSound = new Audio("/click.mp3");
  const winSound = new Audio("/win.mp3");
  const loseSound = new Audio("/lose.mp3");

  // Load score
  useEffect(() => {
    const savedWins = localStorage.getItem("gameWins");
    const savedLosses = localStorage.getItem("gameLosses");

    if (savedWins) setWins(Number(savedWins));
    if (savedLosses) setLosses(Number(savedLosses));
  }, []);

  // Save score
  useEffect(() => {
    localStorage.setItem("gameWins", wins);
    localStorage.setItem("gameLosses", losses);
  }, [wins, losses]);

  const playGame = () => {

    clickSound.play();

    if (!userGuess) {
      setResult("Please select a mood first");
      return;
    }

    const randomMood =
      moods[Math.floor(Math.random() * moods.length)];

    setActualMood(randomMood);

    if (userGuess === randomMood) {
      setResult("🎉 Correct Prediction!");
      setWins(wins + 1);
      winSound.play();
    } else {
      setResult("❌ Wrong Prediction!");
      setLosses(losses + 1);
      loseSound.play();
    }
  };

  const resetScore = () => {
    setWins(0);
    setLosses(0);
    localStorage.removeItem("gameWins");
    localStorage.removeItem("gameLosses");
  };

  return (
    <div style={{ marginTop: "30px" }}>

      <h3>Mood Prediction Game 🎮</h3>

      {/* SCORE */}
      <div style={{ marginBottom: "15px" }}>
        <b>Wins:</b> {wins} | <b>Losses:</b> {losses}
      </div>

      {/* SELECT */}
      <select
        value={userGuess}
        onChange={(e) => setUserGuess(e.target.value)}
        style={{ padding: "10px", borderRadius: "10px" }}
      >
        <option value="">Select Mood</option>

        {moods.map((mood) => (
          <option key={mood} value={mood}>
            {mood}
          </option>
        ))}
      </select>

      <br /><br />

      <button className="mood-btn" onClick={playGame}>
        Predict Mood
      </button>

      <br /><br />

      <button
        className="mood-btn"
        onClick={resetScore}
        style={{ background: "#ffdddd" }}
      >
        Reset Score
      </button>

      {/* RESULT WITH ANIMATION */}
      {actualMood && (
        <p className="result-animate">
          Actual Mood: <b>{actualMood}</b>
        </p>
      )}

      {result && (
        <p className="result-animate">{result}</p>
      )}

    </div>
  );
}

export default MoodGame;
