import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL + "/api/orders/my";

const MyOrders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    const fetchOrders = async () => {
      try {
        const res = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setOrders(data);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="section__container">
      <h2 className="section__header">My Orders</h2>
      <p className="section__subheader">Your previous purchases.</p>

      {loading && <p className="section__subheader">Loading...</p>}
      {!loading && orders.length === 0 && (
        <p className="section__subheader">You have no orders yet.</p>
      )}

      <div className="admin__table" style={{ marginTop: "2rem" }}>
        {orders.map((order) => (
          <div key={order._id} className="admin__row">
            <div className="admin__info">
              <h4>
                Order · {new Date(order.createdAt).toLocaleDateString()}
              </h4>
              <p>
                {order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
              </p>
              <p>
                ${order.totalPrice.toFixed(2)} · {order.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyOrders;