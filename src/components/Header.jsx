import React from "react";
import { CalendarDays, Clock, Home } from "lucide-react";
import '../App.css'; // external CSS
import siteBanner from '../assets/siteBanner.jpg'
import skillLogo from '../assets/skillLogo.jpg'
import {HeaderClock, HeaderDate} from './HeaderClock.jsx'





const Header = () => {
  return (
    <header className="header">
      {/* ---------- Top Bar ---------- */}
      <div className="top-bar">
        <div className="top-left">
          <CalendarDays size={14} />
          <span><HeaderDate/></span>
          <span>|</span>
          {/* <Clock size={14} /> */}
          <span><HeaderClock/></span>
        </div>

        <div className="top-right">
          <i className="fa-solid fa-volume-high"></i>
          <span className="font-control">A-</span>
          <span className="font-control">A</span>
          <span className="font-control">A+</span>
          <button className="btn-orange">T</button>
          <button className="btn-black">T</button>
          <span>Language</span>
        </div>
      </div>

      {/* ---------- Middle Section ---------- */}
      <div className="main-header">
        <div className="logo-left">
          <img src={skillLogo} alt="UP Govt Logo" />
          <div className="title">
            <h1>U.P. Skill Development Mission </h1>
            <p>उत्तर प्रदेश कौशल विकास मिशन</p>
          </div>
        </div>

        <div className="logo-right">
          <img src={siteBanner} alt="Mission Logo" />
        </div>
      </div>

      {/* ---------- Navigation Bar ---------- */}
      <nav className="nav-bar">
        <a href="#"><Home size={14} /> About Us</a>
        <span>|</span>
        <a href="#">Schemes</a>
        <span>|</span>
        <a href="#">Report</a>
        <span>|</span>
        <a href="#">Partners with Us</a>
        <span>|</span>
        <a href="#">Success Story</a>
        <span>|</span>
        <a href="#">Downloads</a>
        <span>|</span>
        <a href="#">Contact Us</a>
        <span>|</span>
        <a href="#">Candidate</a>
        <span>|</span>
        <a href="#">Login</a>
      </nav>
    </header>
  );
};

export default Header;