import { src, money } from "../api.js";

export default function CartItem({ item, onUpdate, onRemove }) {
  const { id, title, quantity, stock, lineTotal, thumbnail } = item;
  return (
    <div className="item">
      <img src={src(thumbnail)} alt="" />
      <div>
        <strong>{title}</strong>
        <div className="qty">
          <button aria-label="Decrease quantity" disabled={quantity <= 1}
            onClick={() => onUpdate(id, quantity - 1)}>−</button>
          <span>{quantity}</span>
          <button aria-label="Increase quantity" disabled={quantity >= stock}
            onClick={() => onUpdate(id, quantity + 1)}>+</button>
          <button className="plain" onClick={() => onRemove(id)}>Remove</button>
        </div>
      </div>
      <span>{money(lineTotal)}</span>
    </div>
  );
}