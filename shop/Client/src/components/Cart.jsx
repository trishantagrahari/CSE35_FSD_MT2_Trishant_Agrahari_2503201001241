import CartItem from "./CartItem.jsx";
import CartSummary from "./CartSummary.jsx";

export default function Cart({ open, items, summary, onUpdate, onRemove, onClear }) {
  return (
    <aside className={open ? "cart open" : "cart"}>
      <h2>Your cart</h2>
      {!items.length ? <p>Your cart is empty. Add a product to start.</p> : (
        <>
          {items.map((i) => <CartItem key={i.id} item={i} onUpdate={onUpdate} onRemove={onRemove} />)}
          {summary && <CartSummary summary={summary} />}
          <button className="plain" onClick={onClear}>Empty cart</button>
        </>
      )}
    </aside>
  );
}