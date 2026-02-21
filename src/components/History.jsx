import React from "react";

function History({ history }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Previous Moods</h3>

      {history.length === 0 && <p>No History Yet</p>}

      {history.map((item, index) => (
        <div key={index}>
          {item.mood} — {item.time}
        </div>
      ))}
    </div>
  );
}

export default History;
