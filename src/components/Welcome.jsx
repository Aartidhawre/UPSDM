import React from "react";
import "../App.css";

const leaders = [
  {
    name: "Shri Kapil Dev Aggarwal",
    title: "Hon’ble State Minister",
    image: "https://tse4.mm.bing.net/th/id/OIP.2FYTjLmXReoDSGF0ACZ19QAAAA?pid=Api&P=0&h=180", // replace with actual image URL
  },
  {
    name: "Dr. Hari Om, IAS",
    title: "Principal Secretary",
    image: "https://tse2.mm.bing.net/th/id/OIP.teXcPTVJTgx8eChr3baKnAAAAA?pid=Api&P=0&h=180", // replace with actual image URL
  },
  {
    name: "Shri. Pulkit Khare, IAS",
    title: "Mission Director",
    image: "https://tse3.mm.bing.net/th/id/OIP.KSV-K-MDZPIF5honJ4ePmQAAAA?pid=Api&P=0&h=180", // replace with actual image URL
  },
  {
    name: "Miss. Priya Singh, PCS",
    title: "Add. Mission Director",
    image: "https://tse4.mm.bing.net/th/id/OIP.0adof7m3VdPNYCAyG7ydfAHaHm?pid=Api&P=0&h=180", // replace with actual image URL
  },
];

export default function WelcomeSection() {
  return (
    <div className="welcome-container">
      <div className="welcome-text">
        <h1>
          Welcome <br /> To <br />
          <span>U.P. Skill Development Mission</span>
        </h1>
        <div className="orange-bar"></div>
        <p>
          To train all eligible youth in 14-35 age group in the trades of their
          preference, provide facilities for acquisition and upgradation of
          skills of the unskilled and semi-skilled workforce, enabling provision
          for the vulnerable section e.g. women, pwd and minorities. 30% targets
          are earmarked for women; 20% for minorities, provide trainings in NSQF
          (National Skills Qualifications Framework) compliant courses only.
        </p>
      </div>

      <div className="leaders-section">
        {leaders.map((leader, index) => (
          <div key={index} className="leader-card">
            <img src={leader.image} alt={leader.name} />
            <div className="leader-info">
              <h3>{leader.name}</h3>
              <p>{leader.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
