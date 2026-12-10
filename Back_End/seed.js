import dotenv from "dotenv";
import mongoose from "mongoose";
import { readFileSync } from "fs";
import Product from "./models/Product.js";

dotenv.config();

const products = JSON.parse(
  readFileSync(new URL("./data/products.json", import.meta.url))
);

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");

    await Product.deleteMany();

    const data = products.map(({ id, ...rest }) => rest);
    await Product.insertMany(data);

    console.log(`${data.length} products added`);
  } catch (err) {
    console.error("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();