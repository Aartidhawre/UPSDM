// import React from "react";
import ImageSlider from "./ImageSlider";
// import CircularButtons from "./CircularButtons";

// function HeroSection() {
//   return (
//     <section  className="HeroSection">
     
//     <ImageSlider/>
//     <CircularButtons/>

//     </section>
//   )
// }

// export default  HeroSection;


import React from "react";
import "../App.css";

const buttons = [
  { title: "Candidate Registration", color: "red", icon: "📝" },
  { title: "Industrial Training Partner", color: "blue", icon: "🏢" },
  { title: "Skill Mitra Portal", color: "green", icon: "📈" },
  { title: "Knowledge Partner", color: "yellow", icon: "💾" },
  { title: "UPSDM Awards", color: "purple", icon: "🏆" },
];

const HeroSection = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
           <ImageSlider/>
      </div>

      {/* Circular Buttons overlapping hero */}
<div className="circular-buttons">
  {buttons.map((btn, i) => (
    <div key={i} className={`circular-button ${btn.color}`}>
      <div className="icon">{btn.icon}</div>
      <p className="title">{btn.title}</p>
    </div>
  ))}
</div>

    </div>
  );
};

export default HeroSection;