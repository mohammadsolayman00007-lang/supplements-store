import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard.jsx";

const API_URL = import.meta.env.VITE_API_URL + "/api/products";

const TrendingProducts = () => {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setTrending(data.slice(0, 4));
      } catch (err) {
        console.error(err.message);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="section__container">
      <h2 className="section__header">Trending Products</h2>
      <p className="section__subheader">
        Discover the supplements our customers love the most.
      </p>
      <div className="product__grid">
        {trending.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      <div className="product__btn">
        <button className="btn">
          <Link to="/shop">VIEW ALL</Link>
        </button>
      </div>
    </section>
  );
};

export default TrendingProducts;