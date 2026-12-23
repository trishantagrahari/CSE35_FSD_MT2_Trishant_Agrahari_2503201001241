import { src, money } from "../api.js";

export default function ProductModal({ product, onClose, onAdd }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.title}
        onClick={(e) => e.stopPropagation()}>
        <img src={src(product.thumbnail)} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p className="price">{money(product.price)}, {product.stock} in stock</p>
        <button disabled={!product.stock} onClick={() => onAdd(product.id)}>Add to cart</button>{" "}
        <button className="plain" onClick={onClose} autoFocus>Close</button>
      </div>
    </div>
  );
}