import React, { useEffect, useState } from "react";

function HistoryPage() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("history")) || [];
    setHistory(savedHistory);
  }, []);

  return (
    <div>

      <h2>Previous Mood History</h2>

      {history.length === 0 && <p>No History Found</p>}

      {history.map((item, index) => (
        <div key={index}>
          {item.mood} — {item.time}
        </div>
      ))}

    </div>
  );
}

export default HistoryPage;
