import { useRef } from "react";
import Arrows from "./Arrows";
import "./Kids.css";

import kids_collection from "../assets/Group 47719.png";
import Ethnic from "../assets/42abb82e0bfcd2c8689ac69822f313c266f56814.png";
import froks from "../assets/f4d33354e8c09773722c114a1c24c434955c64ab.png";
import kurta from "../assets/d0c50c62b5515f5157104588197fddca008cce19.png";

function Kids() {
  const sliderRef = useRef(null);

  const categories = [
    { id: 1, name: "Ethnic Sets", image: Ethnic },
    { id: 2, name: "Frocks", image: froks, crop: { objectPosition: "50% 54%" } },
    { id: 3, name: "Kurta Sets", image: kurta },
    { id: 4, name: "Ethnic Sets", image: Ethnic },
    { id: 5, name: "Frocks", image: froks, crop: { objectPosition: "50% 54%" } },
    { id: 6, name: "Kurta Sets", image: kurta },
  ];

  return (
    <section className="kids">
      <div className="kids-intro">
        <img
          src={kids_collection}
          alt="Kids Collection"
          className="heading-img"
          style={{ "--w": 364 }}
        />
        <p>Traditional Charm, Playful Style</p>
        <button className="explore-btn">Explore Now →</button>
      </div>

      <div className="kids-slider">
        <div ref={sliderRef} className="slider kids-track">
          {categories.map((item) => (
            <figure key={item.id} className="kids-card">
              <img src={item.image} alt={item.name} style={item.crop} />
              <figcaption>{item.name}</figcaption>
            </figure>
          ))}
        </div>
        <Arrows sliderRef={sliderRef} className="kids-arrows" />
      </div>
    </section>
  );
}

export default Kids;
