import { useRef } from "react";
import Arrows from "./Arrows";
import "./Category.css";

import category from "../assets/Group 47696.png";
import suits from "../assets/Group 47712.png";
import kurtas from "../assets/Group 47713.png";
import sarees from "../assets/Group 47714.png";

function Category() {
  const sliderRef = useRef(null);

  const categories = [
    { id: 1, name: "Suits", image: suits },
    { id: 2, name: "Kurtas", image: kurtas },
    { id: 3, name: "Sarees", image: sarees },
    { id: 4, name: "suits", image: suits },
    { id: 5, name: "kurtas", image: kurtas },
    { id: 6, name: "sarees", image: sarees },
  ];

  return (
    <section className="category">
      <div className="category-head">
        <img
          src={category}
          alt="Shop By Category"
          className="heading-img"
          style={{ "--w": 588 }}
        />
        <Arrows sliderRef={sliderRef} />
      </div>

      <div ref={sliderRef} className="slider category-slider">
        {categories.map((item) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.name}
            className="category-card"
          />
        ))}
      </div>
    </section>
  );
}

export default Category;
