import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products, onAdd, onView }) {
  if (!products) return <p>Loading products…</p>;
  if (!products.length) return <p>No products match. Try another word.</p>;
  return (
    <section className="grid">
      {products.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />)}
    </section>
  );
}