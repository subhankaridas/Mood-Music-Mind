import React, { useState } from "react";
import MoodSelector from "../components/MoodSelector";
import QuoteCard from "../components/QuoteCard";
import MusicCard from "../components/MusicCard";
import musicData from "../data/musicData";
import MoodGame from "../components/MoodGame";


function Dashboard() {

  const [mood, setMood] = useState("");
  const [quote, setQuote] = useState("");

  const quotes = {
    Happy: "Happiness is a choice.",
    Sad: "Tough times never last.",
    Focus: "Stay focused and never give up.",
    Relax: "Relax. Recharge. Restart.",
    Angry: "Control your emotions."
  };

  const handleMood = (selectedMood) => {

    setMood(selectedMood);
    setQuote(quotes[selectedMood]);

    const newRecord = {
      mood: selectedMood,
      time: new Date().toLocaleString()
    };

    const oldHistory =
      JSON.parse(localStorage.getItem("history")) || [];

    const updatedHistory = [newRecord, ...oldHistory];

    localStorage.setItem(
      "history",
      JSON.stringify(updatedHistory)
    );
  };

  return (
    <div>

      <MoodSelector setMood={handleMood} />

      {mood && (
        <>
          <QuoteCard quote={quote} />
          <MusicCard songs={musicData[mood]} />
        </>
      )}
      <MoodGame />


    </div>
  );
}

export default Dashboard;
