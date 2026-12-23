import { Router } from "express";
import { products, findProduct } from "../store.js";

const router = Router();

router.get("/", (req, res) => res.json(products));

// Must come before /:id, or "search" is treated as an id
router.get("/search", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  res.json(products.filter((p) =>
    [p.title, p.description, p.category, p.brand].join(" ").toLowerCase().includes(q)
  ));
});

router.get("/:id", (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

export default router;