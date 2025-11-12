import React from "react";
import { gsap } from 'gsap';
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import FinalCTA from "./components/FinalCTA";
import EarthNormal from "./components/EarthNormal";
import EarthDark from "./components/EarthDark";
import CollectiveImpact from "./components/CollectiveImpact";



function App() {

  return(
    <div>
       <Hero />
       <EarthNormal />
       <EarthDark />
       <Solutions />
       <CollectiveImpact />
       <FinalCTA />
    </div>
     
  )
}
export default App;