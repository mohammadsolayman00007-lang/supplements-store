import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL + "/api/products";

const emptyForm = {
  name: "",
  category: "creatine",
  description: "",
  price: "",
  oldPrice: "",
  image: "",
  color: "",
  rating: "",
};

const Admin = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [orders, setOrders] = useState([]);
  const fetchProducts = async () => {
   
    const res = await fetch(API_URL);
    const data = await res.json();
    setProducts(data);
  };
   const fetchOrders = async () => {
       const res = await fetch(import.meta.env.VITE_API_URL + "/api/orders", {
         headers: { Authorization: `Bearer ${token}` },
       });
       const data = await res.json();
       if (res.ok) setOrders(data);
     };
  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = {
        ...form,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
        rating: form.rating ? Number(form.rating) : 0,
      };
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");
      toast.success(editingId ? "Product updated" : "Product added");
      setForm(emptyForm);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      category: product.category,
      description: product.description || "",
      price: product.price,
      oldPrice: product.oldPrice || "",
      image: product.image,
      color: product.color || "",
      rating: product.rating || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete");
      toast.success("Product deleted");
      fetchProducts();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className="section__container">
      <h2 className="section__header">Admin Products</h2>
      <p className="section__subheader">Add, edit or remove store products.</p>

      <form className="contact__form admin__form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="creatine">Creatine</option>
          <option value="protein">Protein</option>
          <option value="pre-workout">Pre-Workout</option>
          <option value="vitamins">Vitamins</option>
        </select>
        <textarea
          name="description"
          rows="3"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        ></textarea>
        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          step="0.01"
          name="oldPrice"
          placeholder="Old price (optional)"
          value={form.oldPrice}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Image path, e.g. /cr-1.jpg"
          value={form.image}
          onChange={handleChange}
          required
        />
        <input
          name="color"
          placeholder="Color"
          value={form.color}
          onChange={handleChange}
        />
        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating (0-5)"
          value={form.rating}
          onChange={handleChange}
        />
        <button type="submit" className="btn">
          {editingId ? "Update Product" : "Add Product"}
        </button>
        {editingId && (
          <button type="button" className="admin__cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <div className="admin__table">
        <h3 className="admin__title">All Products ({products.length})</h3>
        {products.map((product) => (
          <div key={product._id} className="admin__row">
            <img src={product.image} alt={product.name} />
            <div className="admin__info">
              <h4>{product.name}</h4>
              <p>
                {product.category} · ${product.price}
              </p>
            </div>
            <button
              className="admin__edit"
              onClick={() => handleEdit(product)}
            >
              Edit
            </button>
            <button
              className="admin__delete"
              onClick={() => handleDelete(product._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <h3 className="section__header" style={{ marginTop: "3rem" }}>
  Orders
</h3>
<div className="admin__table">
  {orders.length === 0 && (
    <p className="section__subheader">No orders yet.</p>
  )}
  {orders.map((order) => (
    <div key={order._id} className="admin__row">
      <div className="admin__info">
        <h4>{order.user?.username || "Unknown user"}</h4>
        <p>
          {order.items.length} items · ${order.totalPrice.toFixed(2)} ·{" "}
          {order.status}
        </p>
      </div>
    </div>
  ))}
</div>
    </section>
  );
};

export default Admin;