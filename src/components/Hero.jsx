import React, { useEffect, useState, useRef } from 'react';
import '../style.css';

const phrases = [
  'Save the Earth.',
  'Save Ourselves.',
  'Start with Awareness.',
  'Act with Purpose.'
];

export default function Hero() {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const subtitleRef = useRef();
  const buttonRef = useRef();

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1000);
      return;
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
      setText(phrases[index].substring(0, subIndex));
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">
          {text}
          <span className="cursor">|</span>
        </h1>
        <p className="hero-subtitle" ref={subtitleRef}>
          A brighter future starts with a single spark of awareness.
        </p>
        <button
          className="hero-btn"
          ref={buttonRef}
          onClick={() => {
            document.getElementById('next-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Join the Movement
        </button>
        <div className="scroll-indicator">↓</div>
      </div>
    </section>
  );
}
