import { Link } from "react-router-dom";
import cr1 from "/cr-1.jpg";
import whey2 from "/whey-2.jpg";
import pre1 from "/pre-1.jpg";
import now1 from "/now-1.jpg";
import iso1 from "/iso-1.jpg";
import cr2 from "/cr-2.jpg";

const Footer = () => {
  const gallery = [cr1, whey2, pre1, now1, iso1, cr2];

  return (
    <>
      <footer className="section__container footer__container">
        <div className="footer__col">
          <h4>CONTACT INFO</h4>
          <p>
            <span><i className="ri-map-pin-2-fill"></i></span>
            Syria , Damascuse
          </p>
          <p>
            <span><i className="ri-mail-fill"></i></span>
            mohammad.solayman00007@gmail.com
          </p>
          <p>
            <span><i className="ri-phone-fill"></i></span>
            +000 000 0000
          </p>
        </div>

        <div className="footer__col">
          <h4>COMPANY</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h4>CATEGORIES</h4>
          <Link to="/shop">Creatine</Link>
          <Link to="/shop">Protein</Link>
          <Link to="/shop">Pre-Workout</Link>
          <Link to="/shop">Vitamins</Link>
        </div>

        <div className="footer__col">
          <h4>FOLLOW US</h4>
          <div className="instagram__grid">
            {gallery.map((src, index) => (
              <img key={index} src={src} alt={`gallery ${index + 1}`} />
            ))}
          </div>
        </div>
      </footer>

      <div className="footer__bar">
        Copyright © 2026 Your Store. All rights reserved.
      </div>
    </>
  );
};

export default Footer;