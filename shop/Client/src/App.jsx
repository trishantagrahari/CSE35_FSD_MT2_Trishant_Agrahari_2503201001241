import { useEffect, useState } from "react";
import { api } from "./api.js";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";
import ProductModal from "./components/ProductModal.jsx";
import Cart from "./components/Cart.jsx";

export default function App() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState(null);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [error, setError] = useState("");

  const loadCart = async () => {
    const [list, totals] = await Promise.all([api.cart(), api.summary()]);
    setItems(list);
    setSummary(totals);
  };

  // Run any API action and show its error, if there is one
  const run = async (action) => {
    setError("");
    try { await action(); } catch (e) { setError(e.message); }
  };
  const change = (action) => run(async () => { await action(); await loadCart(); });

  useEffect(() => { run(loadCart); }, []);

  // Wait for typing to pause, and ignore out-of-date responses
  useEffect(() => {
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const data = await (query.trim() ? api.search(query.trim()) : api.products());
        if (!stale) setProducts(data);
      } catch (e) {
        if (!stale) setError(e.message);
      }
    }, 300);
    return () => { stale = true; clearTimeout(timer); };
  }, [query]);

  return (
    <>
      <Header query={query} onSearch={setQuery}
        count={summary?.totalQuantity || 0} onCart={() => setCartOpen(!cartOpen)} />
      {error && <p className="error" role="alert">{error}</p>}
      <main className="layout">
        <ProductList products={products}
          onAdd={(id) => change(() => api.add(id))}
          onView={(id) => run(async () => setSelected(await api.product(id)))} />
        <Cart open={cartOpen} items={items} summary={summary}
          onUpdate={(id, q) => change(() => api.update(id, q))}
          onRemove={(id) => change(() => api.remove(id))}
          onClear={() => change(api.clear)} />
      </main>
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)}
          onAdd={(id) => { setSelected(null); change(() => api.add(id)); }} />
      )}
    </>
  );
}