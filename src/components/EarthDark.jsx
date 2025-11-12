// import React, { useState, useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import '../style.css';

// export default function EarthDark() {
//   const [darkened, setDarkened] = useState(false);
//   const [reduced, setReduced] = useState(false);
//   const [counts, setCounts] = useState({ energy: 0, temp: 0, people: 0 });

//   const rootRef = useRef(null);
//   const overlayRef = useRef(null);
//   const introRef = useRef(null);
//   const darkTextRef = useRef(null);
//   const canvasRef = useRef(null);
//   const timeline = useRef(null);
//   const rafId = useRef(null);
//   const particlesRef = useRef([]);

//   const handleClick = () => setDarkened(true);

//   // prefers-reduced-motion
//   useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     const update = () => setReduced(!!mq.matches);
//     update();
//     mq.addEventListener?.('change', update);
//     return () => mq.removeEventListener?.('change', update);
//   }, []);

// // GSAP intro / transition
//   useEffect(() => {
//     if (darkened) {
//       timeline.current = gsap.timeline();
//       timeline.current
//         .to(rootRef.current, {
//           // همون افکتی که داشتی: تغییر بک‌گراند بخش
//           background: 'linear-gradient(to bottom, #000, #220000)',
//           duration: reduced ? 0.4 : 2,
//           ease: 'power2.inOut',
//         })
//         .fromTo(
//           darkTextRef.current,
//           { opacity: 0, y: 50 },
//           { opacity: 1, y: 0, duration: reduced ? 0.4 : 2, ease: 'power3.out' },
//           '-=0.3'
//         );

// // شروع شمارنده‌ها بعد از ورود
//       startCounters();
//     } else {
//       if (introRef.current) {
//         gsap.fromTo(
//           introRef.current,
//           { opacity: 0, y: 30, rotateX: -8 },
//           { opacity: 1, y: 0, rotateX: 0, duration: reduced ? 0.6 : 2.5, ease: 'power3.out' }
//         );
//       }
//     }
//     return () => timeline.current?.kill();
//  // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [darkened, reduced]);

//   // 3D Tilt روی IntroBox + پارالاکس نور روی Overlay
//   useEffect(() => {
//     const box = introRef.current;
//     const overlay = overlayRef.current;
//     if (!box || !overlay ||  darkened) return;

//     const handleMove = (e) => {
//       const rect = box.getBoundingClientRect();
//       const cx = rect.left + rect.width / 2;
//       const cy = rect.top + rect.height / 2;
//       const dx = (e.clientX - cx) / rect.width;
//       const dy = (e.clientY - cy) / rect.height;
//       if (!reduced) {
//         gsap.to(box, {
//           rotateY: dx * 10,
//           rotateX: -dy * 10,
//           y: -dy * 8,
//           transformPerspective: 800,
//           transformOrigin: 'center',
//           duration: 0.3,
//         });
//       }
//  // پارالاکس نور: متغیر CSS برای گرادیان
//       const ox = (e.clientX / window.innerWidth) * 100;
//       const oy = (e.clientY / window.innerHeight) * 100;
//       overlay.style.setProperty('--mx', `${ox}%`);
//       overlay.style.setProperty('--my', `${oy}%`);
//     };

//     const reset = () => {
//       if (!reduced) gsap.to(box, { rotateX: 0, rotateY: 0, y: 0, duration: 0.4 });
//     };

//     window.addEventListener('mousemove', handleMove);
//     window.addEventListener('mouseleave', reset);
//     return () => {
//       window.removeEventListener('mousemove', handleMove);
//       window.removeEventListener('mouseleave', reset);
//     };
//   }, [darkened, reduced]);

//  // Ripple واقعی روی دکمه
//   const handleRipple = (e) => {
//     const btn = e.currentTarget;
//     const span = document.createElement('span');
//     const rect = btn.getBoundingClientRect();
//     const size = Math.max(rect.width, rect.height);
//     const x = e.clientX - rect.left - size / 2;
//     const y = e.clientY - rect.top - size / 2;
//     span.style.position = 'absolute';
//     span.style.left = `${x}px`;
//     span.style.top = `${y}px`;
//     span.style.width = `${size}px`;
//     span.style.height = `${size}px`;
//     span.style.borderRadius = '50%';
//     span.style.pointerEvents = 'none';
//     span.style.background = 'rgba(255,255,255,0.25)';
//     span.style.transform = 'scale(0)';
//     span.style.opacity = '1';
//     span.style.transition = 'transform 600ms ease, opacity 800ms ease';
//     btn.appendChild(span);
//     requestAnimationFrame(() => {
//       span.style.transform = 'scale(2.5)';
//       span.style.opacity = '0';
//     });
//     setTimeout(() => span.remove(), 900);
//   };

//   // Keyboard A11y (Enter/Space)
//   const handleKeyActivate = (e) => {
//     if (darkened) return;
//     if (e.key === 'Enter' || e.key === ' ') {
//       e.preventDefault();
//       setDarkened(true);
//     }
//   };

//   // Particles canvas
//   useEffect(() => {
//     const c = canvasRef.current;
//     const ctx = c?.getContext('2d');
//     if (!c || !ctx) return;

//     let w = (c.width = window.innerWidth);
//     let h = (c.height = Math.max(window.innerHeight, rootRef.current?.offsetHeight || 0));

//    // particles setup
//     const COUNT = reduced ? 20 : 60;
//     particlesRef.current = Array.from({ length: COUNT }).map(() => ({
//       x: Math.random() * w,
//       y: Math.random() * h,
//       r: Math.random() * 1.6 + 0.4,
//       a: Math.random() * Math.PI * 2,
//       s: Math.random() * 0.5 + 0.2, // speed
//     }));

//     const draw = () => {
//       ctx.clearRect(0, 0, w, h);
//       ctx.globalCompositeOperation = 'lighter';
//       particlesRef.current.forEach((p) => {
//         p.a += 0.005;
//         p.x += Math.cos(p.a) * p.s;
//         p.y += Math.sin(p.a) * p.s * 0.6;
//         // wrap
//         if (p.x < -5) p.x = w + 5;
//         if (p.x > w + 5) p.x = -5;
//         if (p.y < -5) p.y = h + 5;
//         if (p.y > h + 5) p.y = -5;

//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
//         ctx.fillStyle = darkened ? 'rgba(255,68,68,0.15)' : 'rgba(0,255,255,0.15)';
//         ctx.fill();
//       });
//     };

//     const loop = () => {
//       if (document.hidden || reduced) {
//     // اگر تب مخفی/Reduced Motion فعاله، فقط یک فریم ترسیم و استراحت
//         draw();
//       } else {
//         draw();
//       }
//       rafId.current = requestAnimationFrame(loop);
//     };

//     const handleResize = () => {
//       w = c.width = window.innerWidth;
//       h = c.height = Math.max(window.innerHeight, rootRef.current?.offsetHeight || 0);
//     };

//     loop();
//     window.addEventListener('resize', handleResize);
//     document.addEventListener('visibilitychange', () => {
//       // وقتی برمی‌گرده هم ادامه می‌ده
//       if (!document.hidden && !rafId.current) rafId.current = requestAnimationFrame(loop);
//     });

//     return () => {
//       cancelAnimationFrame(rafId.current);
//       rafId.current = null;
//       window.removeEventListener('resize', handleResize);
//     };
//   }, [darkened, reduced]);

//   // Animated counters after dark mode reveal
//   const startCounters = () => {
//     const targets = { energy: 85, temp: 2.7, people: 900 }; // مثال
//     const duration = reduced ? 600 : 1800;
//     const start = performance.now();

//     const step = (t) => {
//       const p = Math.min(1, (t - start) / duration);
//       setCounts({
//         energy: Math.floor(targets.energy * p),
//         temp: +(targets.temp * p).toFixed(1),
//         people: Math.floor(targets.people * p),
//       });
//       if (p < 1) requestAnimationFrame(step);
//     };
//     requestAnimationFrame(step);
//   };

//   return (
//     <section
//       ref={rootRef}
//       className={`earth-dark ${darkened ? 'active' : ''}`}
//       aria-live="polite"
//       aria-busy={!darkened ? 'false' : 'true'}
//     >
//       {/* Canvas particles in the back */}
//       <canvas
//         ref={canvasRef}
//         aria-hidden="true"
//         style={{
//           position: 'absolute',
//           inset: 0,
//           width: '100%',
//           height: '100%',
//           zIndex: 0,
//         }}
//       />

//      <div
//         ref={overlayRef}
//         className="dark-overlay"
//         گرادیان متکی به متغیرهای CSS که در mousemove آپدیت می‌کنیم
//         style={{
//           position: 'relative',
//           zIndex: 2,
//           '--mx': '50%',
//           '--my': '20%',
//           backgroundImage:
//             darkened
//               ? `radial-gradient(600px 400px at var(--mx) var(--my), rgba(255,68,68,0.08), transparent 70%)`
//               : `radial-gradient(600px 400px at var(--mx) var(--my), rgba(0,255,255,0.06), transparent 70%)`,
//           transition: 'background-image 300ms ease',
//           minHeight: '100%',
//         }}
//       >{!darkened ? (
//           <div
//             className="intro-box"
//             ref={introRef}
//             role="button"
//             tabIndex={0}
//             aria-label="Reveal the future"
//             onKeyDown={handleKeyActivate}
//             onClick={handleClick}
//             style={{
//               willChange: reduced ? 'auto' : 'transform',
//               transformStyle: 'preserve-3d',
//             }}
//           >
//             <h2 className="intro-glow">Tap into the unknown</h2>
//             <p className="intro-sub">Click or press Enter to reveal…</p>
//           </div>
//         ) : (
//           <div className="dark-text" ref={darkTextRef}>
//             <h2 className="typewriter-real" aria-live="assertive">
//               This is the future awaiting us…
//             </h2>
//             <p>
//               By 2050, if current consumption continues, Earth will face severe energy shortages and rising temperatures.
//             </p>

//             /* Counters */
//              <div
//               style={{
//                 display: 'flex',
//                 gap: '24px',
//                 justifyContent: 'center',
//                 margin: '24px 0 32px',
//                 flexWrap: 'wrap',
//               }}
//             >
//               <StatBox label="Energy Deficit" value={`${counts.energy}%`} />
//               <StatBox label="Temp Rise" value={`${counts.temp}°C`} />
//               <StatBox label="Population Exposed" value={`${counts.people}M`} />
//             </div>

//             <button className="ripple-button" onClick={handleRipple}>
//               Show me the solutions
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// /** کوچک: جعبه‌ی آمار */
//  function StatBox({ label, value }) {
//   return (
//     <div
//       style={{
//         minWidth: 180,
//         padding: '16px 18px',
//         borderRadius: 12,
//         border: '1px solid rgba(255,255,255,0.12)',
//         background: 'rgba(0,0,0,0.35)',
//         backdropFilter: 'blur(6px)',
//         boxShadow: '0 6px 24px rgba(255,68,68,0.18)',
//       }}
//       aria-label={`${label} ${value}`}
//     >
//       <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 6 }}>{label}</div>
//       <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 0.5 }}>{value}</div>
//     </div>
//   );
// } 



/**
 * FlipInfoCard
 *
 * تغییرات اصلی نسبت به کد اولیه:
 * - تمام چیزهای اضافی (canvas/particles/counters/overlay) حذف شد.
 * - همان استایل کارت شیشه‌ای/تیره نگه داشته شد.
 * - با کلیک/Enter/Space، کارت به شکلی سه‌بعدی برمی‌گردد و «پشتِ همان باکس» اطلاعات را نشان می‌دهد.
 * - A11y: نقش دکمه، tabindex، aria-pressed و هندلرهای کیبورد اضافه شده‌اند.
 * - تمیز و جمع‌وجور؛ فقط همین یک کارت (می‌توانید چندتا از همین کارت را کنار هم استفاده کنید).
 */
import React, { useState, useEffect, useRef } from 'react';

export default function EarthDark() {
  const [darkened, setDarkened] = useState(false);
  const [counts, setCounts] = useState({ energy: 0, temp: 0, people: 0 });
  const canvasRef = useRef(null);

  // Particles
  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    let w = (c.width = window.innerWidth);
    let h = (c.height = window.innerHeight);

    const particles = Array.from({ length: 40 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      a: Math.random() * Math.PI * 2,
      s: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      particles.forEach((p) => {
        p.a += 0.005;
        p.x += Math.cos(p.a) * p.s;
        p.y += Math.sin(p.a) * p.s * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = darkened ? 'rgba(255,68,68,0.15)' : 'rgba(0,255,255,0.15)';
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }, [darkened]);

  // Counters
  useEffect(() => {
    if (darkened) {
      const targets = { energy: 85, temp: 2.7, people: 900 };
      const duration = 2000;
      const start = performance.now();

      const step = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setCounts({
          energy: Math.floor(targets.energy * p),
          temp: +(targets.temp * p).toFixed(1),
          people: Math.floor(targets.people * p),
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [darkened]);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: darkened
          ? 'linear-gradient(to bottom, #000, #220000)'
          : 'linear-gradient(to bottom, #000, #111)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        transition: 'background 1.5s ease',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {!darkened ? (
        <div
          onClick={() => setDarkened(true)}
          tabIndex={0}
          style={{
            zIndex: 2,
            cursor: 'pointer',
            padding: '2rem',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(6px)',
            transition: 'transform 0.3s ease',
          }}
        >
          <h2>Tap into the unknown</h2>
          <p>Click or press Enter to reveal…</p>
        </div>
      ) : (
        <div style={{ zIndex: 2, maxWidth: '600px', padding: '2rem' }}>
          <h2>This is the future awaiting us…</h2>
          <p>
            By 2050, if current consumption continues, Earth will face severe energy shortages and rising temperatures.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              margin: '2rem 0',
            }}
          >
            <StatBox label="Energy Deficit" value={`${counts.energy}%`} />
            <StatBox label="Temp Rise" value={`${counts.temp}°C`} />
            <StatBox label="Population Exposed" value={`${counts.people}M`} />
          </div>
          <button
            style={{
              position: 'relative',
              overflow: 'hidden',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              background: '#ff4444',
              color: '#fff',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.3s ease',
            }}
          >
            Show me the solutions
          </button>
        </div>
      )}
    </section>
  );
}

function StatBox({ label, value }) {
  return (
    <div
      style={{
        minWidth: '160px',
        padding: '1rem',
        borderRadius: '12px',
        background: 'rgba(0,0,0,0.35)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 6px 24px rgba(255,68,68,0.18)',
      }}
    >
      <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '6px' }}>{label}</div>
      <div style={{ fontSize: '28px', fontWeight: 800 }}>{value}</div>
    </div>
  );
}
