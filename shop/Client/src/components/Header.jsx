export default function Header({ query, onSearch, count, onCart }) {
  return (
    <header>
      <h1>Corner Shop</h1>
      <input type="search" value={query} placeholder="Search products, e.g. phone"
        aria-label="Search products" onChange={(e) => onSearch(e.target.value)} />
      <button className="cart-toggle" onClick={onCart}>Cart ({count})</button>
    </header>
  );
}