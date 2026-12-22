import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/features/cart/cartSlice.jsx";

const CartModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, selectedItems, totalPrice } = useSelector(
    (state) => state.cart
  );

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      onClose();
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(import.meta.env.VITE_API_URL + "/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: products.map((item) => ({
            product: item._id,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Checkout failed");

      dispatch(clearCart());
      onClose();
      toast.success("Order placed successfully");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div
      className={`cart__overlay ${isOpen ? "open" : ""}`}
      onClick={onClose}
    >
      <div className="cart__modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart__header">
          <h3>Your Cart ({selectedItems})</h3>
          <button className="cart__close" onClick={onClose}>
            <i className="ri-close-line"></i>
          </button>
        </div>

        {products.length === 0 ? (
          <p className="cart__empty">Your cart is empty.</p>
        ) : (
          <div className="cart__items">
            {products.map((item) => (
              <div key={item._id} className="cart__item">
                <img src={item.image} alt={item.name} />
                <div className="cart__info">
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                  <div className="cart__qty">
                    <button onClick={() => dispatch(decreaseQuantity(item._id))}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQuantity(item._id))}>
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="cart__remove"
                  onClick={() => dispatch(removeFromCart(item._id))}
                >
                  <i className="ri-delete-bin-line"></i>
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="cart__footer">
          <p>Total: ${totalPrice.toFixed(2)}</p>
          <button
            className="btn"
            onClick={handleCheckout}
            disabled={products.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;