import { useState } from "react";

function Quote() {
  const [quote, setQuote] = useState("");

  const fetchQuote = async () => {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    setQuote(data.content);
  };

  return (
    <div>
      <h2>Quote of the Moment</h2>
      <button onClick={fetchQuote}>Get Quote</button>
      {quote && <p>"{quote}"</p>}
    </div>
  );
}

export default Quote;
