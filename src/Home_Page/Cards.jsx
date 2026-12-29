import "./Strips.css";
import cards from "../assets/Group 47687.png";

const features = [
  {
    title: "Fast Delivery",
    text: "We provide fast delivery to our customers",
    x: 232,
  },
  { title: "Easy Return", text: "We provide easy return policy.", x: 716 },
  { title: "Online Support", text: "We give 24/7 online support", x: 1200 },
  {
    title: "Best Offers",
    text: "We give best offers to our customers",
    x: 1684,
  },
];

function Cards() {
  return (
    <div className="features">
      <img src={cards} alt="" className="features-wide" />

      <ul className="features-grid">
        {features.map((item) => (
          <li key={item.title}>
            <span
              className="feature-icon"
              style={{
                backgroundImage: `url("${cards}")`,
                backgroundPosition: `${32 - item.x}px -93px`,
              }}
            />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cards;
