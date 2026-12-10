import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    image: { type: String, required: true },
    color: { type: String },
    rating: { type: Number, default: 0 },
    author: { type: String, default: "admin" },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;