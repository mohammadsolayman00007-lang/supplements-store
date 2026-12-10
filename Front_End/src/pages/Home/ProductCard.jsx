import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addToCart } from "../../redux/features/cart/cartSlice.jsx";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="product__card">
      <div className="product__image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="productcardcontent">
        <h4>{product.name}</h4>
        <p>
          ${product.price} {product.oldPrice && <s>${product.oldPrice}</s>}
        </p>
        <div className="product__rating">⭐ {product.rating}</div>
        <button className="btn" onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;