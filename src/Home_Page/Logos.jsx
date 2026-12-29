import "./Strips.css";
import logos from "../assets/Group 47760.png";

function Logos() {
  return (
    <div className="brands">
      <div className="brands-track">
        <img src={logos} alt="Brand logos" />
        <img src={logos} alt="" className="brands-copy" />
      </div>
    </div>
  );
}

export default Logos;
