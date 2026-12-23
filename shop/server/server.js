import express from "express";
import products from "./routes/products.js";
import cart from "./routes/cart.js";
import { loadProducts, imageProxy } from "./store.js";

const app = express();
app.use(express.json());
app.use("/products", products);
app.use("/cart", cart);
app.get("/img", imageProxy);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

await loadProducts(); // the "database" is loaded once at startup
app.listen(5000, () => console.log("API on http://localhost:5000"));