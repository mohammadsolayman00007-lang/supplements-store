import { Link } from "react-router-dom";
import cr1 from "../../assets/cr-1.jpg";
import whey1 from "../../assets/whey-1.jpg";
import pre1 from "../../assets/pre-1.jpg";
import now1 from "../../assets/now-1.jpg";

const categories = [
  { id: 1, name: "Creatine", image: cr1, path: "creatine" },
  { id: 2, name: "Protein", image: whey1, path: "protein" },
  { id: 3, name: "Pre-Workout", image: pre1, path: "pre-workout" },
  { id: 4, name: "Vitamins", image: now1, path: "vitamins" },
];

const Categories = () => {
  return (
    <section className="section__container">
      <h2 className="section__header">Shop by Category</h2>
      <p className="section__subheader">
        Find the right supplement for your training goals.
      </p>
      <div className="categories__grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/shop?category=${category.path}`}
            className="categories__card"
          >
            <img src={category.image} alt={category.name} />
            <h4>{category.name}</h4>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;