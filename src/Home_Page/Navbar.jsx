import { useState } from "react";
import image from "../assets/f8afb3b0888c8307d1e1088ac1d1a4bfc93b74dc.png";
import women from "../assets/Group 47759.png";
import men from "../assets/Group 47757.png";
import kids from "../assets/Group 47758.png";
import group from "../assets/Group 5.png";
import "./Navbar.css";
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav">
      <img src={image} alt="Vibrant Fashions" className="nav-logo" />

      <button
        type="button"
        className="nav-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="main-menu"
      >
        {open ? "✕" : "☰"}
      </button>

      <ul id="main-menu" className={open ? "nav-menu open" : "nav-menu"}>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About us</a>
        </li>
        <li>
          <a href="#">
            <img src={women} alt="Women" />
          </a>
        </li>
        <li>
          <a href="#">
            <img src={men} alt="Men" />
          </a>
        </li>
        <li>
          <a href="#">
            <img src={kids} alt="Kids" />
          </a>
        </li>
        <li>
          <a href="#">Contact Us</a>
        </li>
      </ul>

      <img src={group} alt="Search Wishlist Cart Profile" className="nav-icons" />
    </nav>
  );
}

export default Navbar;
