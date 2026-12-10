import { Link } from "react-router-dom";
import card from "../../assets/card.jpg";

const Banner = () => {
  return (
    <section className="section__container header__container">
      <div className="header__content">
        <h4>UP TO 20% DISCOUNT ON</h4>
        <h1>Premium Supplements</h1>
        <p>Fuel your training with top-quality supplements.</p>
        <button className="btn">
          <Link to="/shop">SHOP NOW</Link>
        </button>
      </div>
      <div className="header__image">
        <img src={card} alt="Supplements" />
      </div>
    </section>
  );
};

export default Banner;