import { src, money } from "../api.js";

export default function ProductCard({ product, onAdd, onView }) {
  return (
    <article className="card">
      <button className="photo" onClick={() => onView(product.id)}
        aria-label={`View ${product.title}`}>
        <img src={src(product.thumbnail)} alt="" loading="lazy" />
      </button>
      <h3>{product.title}</h3>
      <p className="price">{money(product.price)}</p>
      <button disabled={!product.stock} onClick={() => onAdd(product.id)}>
        {product.stock ? "Add to cart" : "Out of stock"}
      </button>
    </article>
  );
}
