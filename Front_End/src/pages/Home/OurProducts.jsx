import card1 from "../../assets/card-1.jpg";
import card2 from "../../assets/card-2.jpg";
import card3 from "../../assets/card-3.jpg";

const featured = [
  {
    id: 1,
    image: card1,
    title: "Whey Protein",
    text: "Fast-absorbing protein to support muscle building and post-workout recovery",
  },
  {
    id: 2,
    image: card3,
    title: "Creatine",
    text: "Pure creatine to increase strength and performance in heavy workouts.",
  },
  {
    id: 3,
    image: card2,
    title: "Vitamins",
    text: "Daily vitamins and minerals to support your health and vitality.",
  },
];

const OurProducts = () => {
  return (
    <section className="section__container">
      <h2 className="section__header">Our Products</h2>
      <div className="featured__list">
        {featured.map((item) => (
          <div key={item.id} className="featured__card">
            <img src={item.image} alt={item.title} />
            <div className="featured__content">
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProducts;