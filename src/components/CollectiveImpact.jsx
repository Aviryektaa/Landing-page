import React, { useEffect, useState } from 'react';
import '../style.css';

export default function CollectiveImpact() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < 23458) {
        i += 123;
        setCount(i);
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="impact">
      <div className="impact-bg" />
      <div className="impact-content">
        <h2 className="impact-count">{count.toLocaleString()} people have pledged to reduce energy use</h2>
        <p className="impact-message">
          This is more than a campaign — it's a movement. Every pledge is a step toward saving our planet.
        </p>
        <button className="impact-btn">I want to join this movement</button>
      </div>
    </section>
  );
}
