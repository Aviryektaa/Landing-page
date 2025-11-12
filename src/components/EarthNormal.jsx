import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import earthImage from '../assets/12345.png'; // مطمئن شو مسیر درست باشه
import '../style.css';

export default function EarthNormal() {
  const imageRef = useRef();
  const titleRef = useRef();
  const textRef = useRef();
  const iconsRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(imageRef.current, {
      scale: 0.8,
      opacity: 1,
      duration: 2.5
    })
      .from(titleRef.current, {
        y: -60,
        opacity: 0,
        duration: 1.6
      }, '-=1.2')
      .from(textRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.4
      }, '-=1.0')
      .from([...iconsRef.current.children], {
        opacity: 0,
        y: 30,
        duration: 1.2,
        stagger: {
          each: 0.5,
          from: 'center'
        }
      }, '-=0.8');

    // چرخش تصویر
    gsap.to(imageRef.current, {
      rotation: 360,
      duration: 80,
      repeat: -1,
      ease: 'linear',
      transformOrigin: '50% 50%'
    });

    // خاموش شدن تدریجی تصویر
    gsap.to(imageRef.current, {
      opacity: 0,
      duration: 5,
      delay: 6,
      ease: 'power2.inOut'
    });
  }, []);

  return (
    <section className="earth-normal">
      <div className="earth-visual">
        <img
          src={earthImage}
          alt="Earth"
          className="earth-image"
          ref={imageRef}
        />
      </div>
      <div className="earth-message">
        <h2 ref={titleRef}>Every light tells a story</h2>
        <p className="earth-description" ref={textRef}>
          This is the Earth we know — vibrant, alive, and full of light.
        </p>
        <div className="earth-icons" ref={iconsRef}>
          <div className="icon-block">
            <span>🌆</span>
            <p>Each light represents a life in motion</p>
          </div>
          <div className="icon-block">
            <span>⚡</span>
            <p>Clean energy powers a brighter tomorrow</p>
          </div>
          <div className="icon-block">
            <span>♻️</span>
            <p>Saving energy means saving our planet</p>
          </div>
        </div>
      </div>
    </section>
  );
}


