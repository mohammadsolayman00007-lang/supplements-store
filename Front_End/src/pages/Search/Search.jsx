import { useEffect, useState } from "react";
import ProductCard from "../Home/ProductCard.jsx";

const API_URL = import.meta.env.VITE_API_URL + "/api/products";

const Search = () => {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (res.ok) setProducts(data);
    };
    fetchProducts();
  }, []);

  const results = products.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="section__container">
      <h2 className="section__header">Search</h2>
      <p className="section__subheader">Find your supplement by name.</p>

      <form
        className="contact__form"
        onSubmit={(e) => e.preventDefault()}
        style={{ marginTop: "2rem" }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      {query && results.length === 0 && (
        <p className="section__subheader" style={{ marginTop: "2rem" }}>
          No products found.
        </p>
      )}

      <div className="product__grid">
        {results.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Search;