// components/Navigation.jsx
export default function Navigation() {
  return (
    <nav className="main-nav">
      <div className="nav-container">
        <img src="/logo.png" alt="U.P. Seal" className="nav-logo" />
        <div className="nav-title-container">
          <h1 className="nav-title">U.P. Skill Development Mission</h1>
          <p className="nav-subtitle">उत्तर प्रदेश कौशल विकास मिशन</p>
        </div>
        <div className="nav-slogan">
          <p><span className="green-text">सबको हुनर, सबको काम</span><br />
          <span className="green-text small">उत्तर प्रदेश कौशल विकास मिशन</span></p>
        </div>
      </div>
      <ul className="nav-menu">
        {["About Us","Schemes","Report","Partners with Us","Success Story","Downloads","Contact Us","Candidate","Login"].map(link => (
          <li key={link}><a href="#">{link}</a></li>
        ))}
      </ul>
    </nav>
  );
}