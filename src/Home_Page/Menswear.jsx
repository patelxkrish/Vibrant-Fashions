import menswear from "../assets/Group 47697.png";
import timeless from "../assets/Group 47703.png";
import festivel from "../assets/Group 47706.png";
import "./Menswear.css";

function Menswear() {
  const collections = [
    {
      image: timeless,
      title: "Timeless Menswear Styles",
    },
    {
      image: festivel,
      title: "Festive Fits at Great Prices",
    },
  ];

  return (
    <section className="menswear">
      <img
        src={menswear}
        alt="Menswear"
        className="heading-img menswear-heading"
        style={{ "--w": 345 }}
      />

      <div className="menswear-grid">
        {collections.map((item) => (
          <div className="menswear-card" key={item.title}>
            <img src={item.image} alt={item.title} />
            <h5>{item.title}</h5>
            <button className="deals-btn">Shop Deals</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menswear;
