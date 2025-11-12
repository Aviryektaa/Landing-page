import React from 'react';
import '../style.css';
export default function Solutions() {
   return (
     <section id="solution" className="solutions">
     <h2 className="solutions-title">You can start today</h2>
     <div className="solution-cards"> 
      <div className="card"> 
      <div className="card-icon">💡</div>
      <h3>Save at Home</h3>
      <p>Turning off extra lights saves 200 kWh per year — a small habit, a big impact.</p>
     </div>
     <div className="card">
      <div className="card-icon">☀️</div> <h3>Use Clean Energy</h3> 
      <p>Home solar panels can supply up to 70% of your electricity and reduce your carbon footprint.</p> </div>
       <div className="card"> <div className="card-icon">🧠</div> <h3>Smart Choices</h3> 
       <p>Low-consumption appliances cut electricity bills by 50% — efficient and economical.</p> 
       </div> 
       </div> 
       </section> ); 
       }