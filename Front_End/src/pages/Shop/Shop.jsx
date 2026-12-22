import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../Home/ProductCard.jsx";

const API_URL = import.meta.env.VITE_API_URL + "/api/products";
const INITIAL_COUNT = 8;

const filters = [
  { label: "All", value: "all" },
  { label: "Creatine", value: "creatine" },
  { label: "Protein", value: "protein" },
  { label: "Pre-Workout", value: "pre-workout" },
  { label: "Vitamins", value: "vitamins" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const url =
          category === "all" ? API_URL : `${API_URL}?category=${category}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  const visibleProducts = products.slice(0, visibleCount);
  const allShown = visibleCount >= products.length;

  const handleFilter = (value) => {
    setVisibleCount(INITIAL_COUNT);
    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  const handleToggle = () => {
    setVisibleCount(allShown ? INITIAL_COUNT : products.length);
  };

  return (
    <section className="section__container">
      <h2 className="section__header">Shop</h2>
      <p className="section__subheader">
        Browse our full range of supplements.
      </p>

      <div className="shop__filters">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className={`filter__btn ${category === filter.value ? "active" : ""}`}
            onClick={() => handleFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {loading && <p className="section__subheader">Loading products...</p>}
      {error && <p className="section__subheader">{error}</p>}

      {!loading && !error && (
        <>
          <div className="product__grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {products.length > INITIAL_COUNT && (
            <div className="product__btn">
              <button className="btn" onClick={handleToggle}>
                {allShown ? "Show Less" : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Shop;