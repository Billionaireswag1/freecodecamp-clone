import "./Navbar.css";
import logo from "../Assets/Freecodecamplogo.jpeg";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* LEFT: Search */}
        <div className="navbar-left">
           <div className="search-wrapper">
            <span role="img" aria-label="search">🔍</span>
            <input
              type="text"
              className="navbar-search"
              placeholder="Search 12,100+ news articles"
            />
          </div>
        </div>

        {/* CENTER: Logo */}
        <div className="navbar-center">
          <img src={logo} alt="freeCodeCamp logo" className="navbar-logo-img" />
        </div>

        {/* RIGHT: Buttons */}
        <div className="navbar-right">
          <button className="nav-btn">🌍</button>
          <button className="nav-btn">Menu</button>
          <button className="nav-btn">👤</button>
        </div>

      </div>
    </nav>
  );
}
