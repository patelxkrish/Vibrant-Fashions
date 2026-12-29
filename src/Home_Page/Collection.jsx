import collection from "../assets/Group 47690.png";
import men from "../assets/a1a7a587e7079df64a8e6518960a3baa214eb1df.png";
import women from "../assets/86df2fc1314cd5481bd825fc8c5a5fdca36645b8.png";
import kids from "../assets/7ac8296a54c82e390f30fc66ac85afa05e218515.png";
import "./Collection.css";

function Collection() {
  const collections = [
    {
      image: men,
      crop: { objectPosition: "50% 14%" },
      title: "Men’s Collection",
      description:
        "Men's clothing combines style, comfort, and functionality for every occasion.",
    },
    {
      image: women,
      crop: { objectPosition: "50% 59%" },
      title: "Women's Collection",
      description:
        "Women's clothing offers a perfect blend of style, elegance, and comfort for every occasion.",
    },
    {
      image: kids,
      crop: {
        objectPosition: "0 32%",
        transform: "scale(1.075)",
        transformOrigin: "0 32%",
      },
      title: "Kids Collection",
      description:
        "Kids' clothing is designed to combine comfort, durability, and fun styles for every adventure.",
    },
  ];

  return (
    <section className="collections">
      <img
        src={collection}
        alt="Our Collections"
        className="heading-img"
        style={{ "--w": 550 }}
      />

      <div className="collection-grid">
        {collections.map((item) => (
          <div className="collection-card" key={item.title}>
            <img
              src={item.image}
              alt={item.title}
              className="collection-image"
              style={item.crop}
            />

            <div className="collection-content">
              <h5>{item.title}</h5>
              <p>{item.description}</p>
              <button className="shop-btn">SHOP NOW</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collection;
