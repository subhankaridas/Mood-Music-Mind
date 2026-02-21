import React from "react";

function QuoteCard({ quote }) {
  return (
    <div className="quote-box">
      <h3>Quote</h3>
      <p>{quote}</p>
    </div>
  );
}

export default QuoteCard;
