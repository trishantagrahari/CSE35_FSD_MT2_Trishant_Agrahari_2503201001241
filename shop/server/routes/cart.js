import { Router } from "express";
import { cart, findProduct } from "../store.js";

const router = Router();
const round = (n) => Math.round(n * 100) / 100;

const items = () => [...cart].map(([id, quantity]) => {
  const { title, price, thumbnail, stock, discountPercentage } = findProduct(id);
  return { id, title, price, thumbnail, stock, discountPercentage, quantity,
           lineTotal: round(price * quantity) };
});

function validate(res, product, quantity) {
  if (!product) res.status(404).json({ message: "Product not found" });
  else if (!Number.isInteger(quantity) || quantity < 1)
    res.status(400).json({ message: "Quantity must be a whole number, 1 or more" });
  else if (quantity > product.stock)
    res.status(400).json({ message: `Only ${product.stock} in stock` });
  else return true;
  return false;
}

router.get("/summary", (req, res) => {
  const list = items();
  const subtotal = round(list.reduce((s, i) => s + i.lineTotal, 0));
  const discount = round(list.reduce((s, i) => s + i.lineTotal * i.discountPercentage / 100, 0));
  res.json({
    uniqueItems: list.length,
    totalQuantity: list.reduce((s, i) => s + i.quantity, 0),
    subtotal, discount, total: round(subtotal - discount),
  });
});

router.get("/", (req, res) => res.json(items()));

router.post("/", (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  const product = findProduct(productId);
  const next = (cart.get(product?.id) || 0) + quantity;
  if (!validate(res, product, quantity) || !validate(res, product, next)) return;
  cart.set(product.id, next);
  res.status(201).json(items());
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { quantity } = req.body || {};
  if (!cart.has(id)) return res.status(404).json({ message: "Item not in cart" });
  if (!validate(res, findProduct(id), quantity)) return;
  cart.set(id, quantity);
  res.json(items());
});

router.delete("/:id", (req, res) => {
  if (!cart.delete(Number(req.params.id)))
    return res.status(404).json({ message: "Item not in cart" });
  res.json(items());
});

router.delete("/", (req, res) => { cart.clear(); res.json([]); });

export default router;