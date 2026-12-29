import Navbar from "./Navbar";
import "./Header.css";
import image from "../assets/d92dc51e6f4c7f0b4447971300d1f01d4cf24f8a.png";

function Header() {
  return (
    <>
      <Navbar />

      <img src={image} alt="Header_img" className="hero" />
    </>
  );
}

export default Header;
